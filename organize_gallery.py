
import pymupdf
from pathlib import Path

SOURCE = Path("gallery-source")
OUTPUT = Path("public/images/gallery")

EVENTS = {
    "2023-24": {
        "Photos - 2023-24 (1).pdf": [
            ("droids-association", "Droids Association Inauguration", 1, 1),
            ("world-wide-web", "World Wide Web Day", 2, 2),
            ("youth-skills", "World Youth Skills Day", 3, 3),
            ("photography-day", "World Photography Day", 4, 5),
            ("python-workshop", "Three-Day Python Workshop", 6, 8),
            ("teachers-day", "Teachers' Day", 9, 9),
            ("physical-therapy-day", "World Physical Therapy Day", 10, 10),
            ("alumni-session", "Alumnus Interactive Session", 11, 11),
            ("trivandrum-visit", "Industrial Visit - Trivandrum", 12, 12),
            ("mysore-visit", "Industrial Visit - Mysore", 13, 13),
            ("pta", "Parents Teachers Association", 14, 16),
        ],
    },
    "2024-25": {
        "Photos - 2024-25.pdf": [
            ("droids-association", "Droids Association Inauguration", 3, 4),
            ("google-day", "Google's Day", 5, 6),
            ("youth-day", "International Youth Day and Youth Skills Day", 7, 7),
            ("alumni-interaction", "Alumni Interaction Session", 8, 8),
            ("world-wide-web", "World Wide Web Day", 9, 9),
            ("photography-day", "World Photography Day", 10, 11),
            ("world-computer-day", "World Computer Day", 12, 12),
            ("womens-day", "Women's Day", 13, 14),
            ("village-adoption", "Village Adoption", 15, 15),
            ("teachers-day", "Teachers' Day", 16, 16),
            ("safer-internet-day", "Safer Internet Day", 17, 17),
            ("workshop", "Workshop - III B.Sc. and I M.Sc.", 18, 20),
            ("industrial-visit-ii", "Industrial Visit - II B.Sc.", 21, 22),
            ("industrial-visit-iii", "Industrial Visit - III B.Sc.", 23, 26),
        ],
    },
}


def extract_event(doc, year, event):
    slug, title, first_page, last_page = event

    folder = OUTPUT / year / "events" / slug
    folder.mkdir(parents=True, exist_ok=True)

    saved = set()
    count = 0

    for page_number in range(first_page - 1, last_page):
        page = doc[page_number]

        for image_info in page.get_images(full=True):
            xref = image_info[0]

            if xref in saved:
                continue

            saved.add(xref)

            try:
                pix = pymupdf.Pixmap(doc, xref)

                if pix.n - pix.alpha > 3:
                    pix = pymupdf.Pixmap(pymupdf.csRGB, pix)

                count += 1
                output_file = folder / f"photo-{count:03}.png"
                pix.save(output_file)
                pix = None

            except Exception as error:
                print("Skipped image:", xref, error)

    print(f"{year} | {title} | {count} images")


def main():
    for year, pdf_data in EVENTS.items():
        for filename, event_list in pdf_data.items():
            pdf_path = SOURCE / filename

            if not pdf_path.exists():
                print("PDF NOT FOUND:", pdf_path)
                continue

            print("\nProcessing:", filename)

            with pymupdf.open(pdf_path) as document:
                for event in event_list:
                    extract_event(document, year, event)

    print("\nEVENT-WISE EXTRACTION COMPLETED!")


if __name__ == "__main__":
    main()
