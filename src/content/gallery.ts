
export type GalleryItem = {
    id: string;
    title: string;
    date?: string;
    images: string[];
    category: string;
};

export type GalleryYear = {
    year: string;
    items: GalleryItem[];
};

const eventPhotos = (
    year: string,
    event: string,
    count: number
): string[] =>
    Array.from(
        { length: count },
        (_, index) =>
            `/images/gallery/${year}/events/${event}/photo-${String(index + 1).padStart(3, "0")}.png`
    );

export const galleryYears: GalleryYear[] = [
    {
        year: "2024–2025",
        items: [
            {
                id: "droids-2024",
                title: "Droids Association Inauguration",
                date: "13 August 2024",
                images: eventPhotos("2024-25", "droids-association", 10),
                category: "Association",
            },
            {
                id: "google-day-2024",
                title: "Google's Day",
                date: "30 September 2024",
                images: eventPhotos("2024-25", "google-day", 8),
                category: "Celebration",
            },
            {
                id: "youth-day-2024",
                title: "International Youth Day & World Youth Skills Day",
                date: "12 August 2024",
                images: eventPhotos("2024-25", "youth-day", 8),
                category: "Celebration",
            },
            {
                id: "alumni-2024",
                title: "Alumni Interaction Session",
                date: "14 August 2024",
                images: eventPhotos("2024-25", "alumni-interaction", 6),
                category: "Interaction",
            },
            {
                id: "web-day-2024",
                title: "World Wide Web Day",
                date: "1 August 2024",
                images: eventPhotos("2024-25", "world-wide-web", 6),
                category: "Celebration",
            },
            {
                id: "photography-2024",
                title: "World Photography Day",
                date: "21 August 2024",
                images: eventPhotos("2024-25", "photography-day", 10),
                category: "Celebration",
            },
            {
                id: "computer-day-2024",
                title: "World Computer Day",
                images: eventPhotos("2024-25", "world-computer-day", 6),
                category: "Celebration",
            },
            {
                id: "womens-day-2024",
                title: "Women's Day",
                images: eventPhotos("2024-25", "womens-day", 12),
                category: "Celebration",
            },
            {
                id: "village-adoption-2024",
                title: "Village Adoption",
                images: eventPhotos("2024-25", "village-adoption", 6),
                category: "Social Activity",
            },
            {
                id: "teachers-day-2024",
                title: "Teachers' Day",
                date: "5 September 2024",
                images: eventPhotos("2024-25", "teachers-day", 6),
                category: "Celebration",
            },
            {
                id: "safer-internet-2024",
                title: "Safer Internet Day",
                images: eventPhotos("2024-25", "safer-internet-day", 6),
                category: "Awareness",
            },
            {
                id: "workshop-2025",
                title: "Workshop – III B.Sc. & I M.Sc.",
                date: "12–14 February 2025",
                images: eventPhotos("2024-25", "workshop", 18),
                category: "Workshop",
            },
            {
                id: "industrial-visit-ii-2025",
                title: "Industrial Visit – II B.Sc.",
                images: eventPhotos("2024-25", "industrial-visit-ii", 12),
                category: "Industrial Visit",
            },
            {
                id: "industrial-visit-iii-2025",
                title: "Industrial Visit – III B.Sc.",
                images: eventPhotos("2024-25", "industrial-visit-iii", 24),
                category: "Industrial Visit",
            },
        ],
    },
    {
        year: "2023–2024",
        items: [
            {
                id: "droids-2023",
                title: "Droids Association Inauguration",
                date: "4 August 2023",
                images: eventPhotos("2023-24", "droids-association", 6),
                category: "Association",
            },
            {
                id: "web-day-2023",
                title: "World Wide Web Day",
                date: "1 August 2023",
                images: eventPhotos("2023-24", "world-wide-web", 6),
                category: "Celebration",
            },
            {
                id: "youth-skills-2023",
                title: "World Youth Skills Day",
                date: "28 July 2023",
                images: eventPhotos("2023-24", "youth-skills", 6),
                category: "Celebration",
            },
            {
                id: "photography-2023",
                title: "World Photography Day",
                date: "15 September 2023",
                images: eventPhotos("2023-24", "photography-day", 2),
                category: "Celebration",
            },
            {
                id: "python-workshop-2023",
                title: "Three-Day Workshop on Python Programming",
                date: "29–31 August 2023",
                images: eventPhotos("2023-24", "python-workshop", 14),
                category: "Workshop",
            },
            {
                id: "teachers-day-2023",
                title: "Teachers' Day",
                date: "5 September 2023",
                images: eventPhotos("2023-24", "teachers-day", 6),
                category: "Celebration",
            },
            {
                id: "physical-therapy-2023",
                title: "World Physical Therapy Day",
                date: "13 September 2023",
                images: eventPhotos("2023-24", "physical-therapy-day", 6),
                category: "Awareness",
            },
            {
                id: "alumni-2023",
                title: "Alumnus Interactive Session",
                date: "27 December 2023",
                images: eventPhotos("2023-24", "alumni-session", 6),
                category: "Interaction",
            },
            {
                id: "trivandrum-visit-2024",
                title: "Industrial Visit – Trivandrum",
                date: "4–6 March 2024",
                images: eventPhotos("2023-24", "trivandrum-visit", 6),
                category: "Industrial Visit",
            },
            {
                id: "mysore-visit-2024",
                title: "Industrial Visit – Mysore",
                date: "23–27 March 2024",
                images: eventPhotos("2023-24", "mysore-visit", 6),
                category: "Industrial Visit",
            },
            {
                id: "pta-2024",
                title: "Parents Teachers Association",
                images: eventPhotos("2023-24", "pta", 12),
                category: "Meeting",
            },
        ],

    },
    {
        year: "2025–2026",
        items: [],
    },
    {
        year: "2026–2027",
        items: [],
    },
];
