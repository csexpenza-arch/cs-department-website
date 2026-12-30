
import type { FacultyMember } from "@/components/inner/FacultyGrid";

export type FacultyProfile = FacultyMember & {
    bio: string;
    expertise: string[];
    experience: string;
    achievements: string[];
    profilePdf?: string;
};

export const faculty: FacultyProfile[] = [
    {
        id: "01",
        slug: "venishia-leena-mary",
        name: "Mrs. R. Venishia Leena Mary",
        role: "Head of the Department",
        qualification: "B.Sc., M.Sc., M.Phil., M.Tech., SET",
        image:
            "https://stjohnscollege.edu.in/files_list/stjohns/fm/Staffphoto/Venishia-Leena-Mary.jpg",
        isHod: true,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
        profilePdf:
            "https://stjohnscollege.edu.in/files_list/stjohns/fm/StaffProfile/venishialeenamary.pdf",
    },
    {
        id: "02",
        slug: "nancy-annajothi",
        name: "Mrs. J. Nancy Annajothi",
        role: "Assistant Professor",
        qualification: "B.Sc., MCA, M.Phil.",
        image:
            "https://stjohnscollege.edu.in/files_list/stjohns/fm/Staffphoto/Nancy-Annajothi-scaled.jpg",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
        profilePdf:
            "https://stjohnscollege.edu.in/files_list/stjohns/fm/StaffProfile/nancyannajothi.pdf",
    },
    {
        id: "03",
        slug: "pravin-sironmani",
        name: "Mr. B. Pravin Sironmani",
        role: "Assistant Professor",
        qualification: "B.Sc., MCA, M.Phil., SET, NET",
        image:
            "https://stjohnscollege.edu.in/files_list/stjohns/fm/Staffphoto/Parvin-SironMani-scaled.jpg",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
        profilePdf:
            "https://stjohnscollege.edu.in/files_list/stjohns/fm/StaffProfile/parvinsironmani.pdf",
    },
    {
        id: "04",
        slug: "yogasini",
        name: "Yogasini",
        role: "Assistant Professor",
        qualification: "To be updated",
        image: "/images/faculty/yogasini.png",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
    },
    {
        id: "05",
        slug: "faculty-05",
        name: "Faculty Member 05",
        role: "Assistant Professor",
        qualification: "To be updated",
        image: "/images/faculty/faculty-05.png",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
    },
    {
        id: "06",
        slug: "faculty-06",
        name: "Faculty Member 06",
        role: "Assistant Professor",
        qualification: "To be updated",
        image: "/images/faculty/faculty-06.png",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
    },
    {
        id: "07",
        slug: "faculty-07",
        name: "Faculty Member 07",
        role: "Assistant Professor",
        qualification: "To be updated",
        image: "/images/faculty/faculty-07.png",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
    },
    {
        id: "08",
        slug: "faculty-08",
        name: "Faculty Member 08",
        role: "Assistant Professor",
        qualification: "To be updated",
        image: "/images/faculty/faculty-08.png",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
    },
    {
        id: "09",
        slug: "faculty-09",
        name: "Faculty Member 09",
        role: "Assistant Professor",
        qualification: "To be updated",
        image: "/images/faculty/faculty-09.png",
        isHod: false,
        bio: "",
        expertise: [],
        experience: "",
        achievements: [],
    },
];
