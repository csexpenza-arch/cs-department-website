/**
 * Verified official data extracted from:
 * - https://stjohnscollege.edu.in/department/11/computer-science
 * - https://stjohnscollege.edu.in/contact-us
 * - https://stjohnscollege.edu.in/syllabus
 *
 * NOTE: Personal mobile numbers exposed in the upstream API are intentionally
 * excluded for privacy because the official webpage does not display them.
 */

export const OFFICIAL_SOURCES = {
  departmentPage: "https://stjohnscollege.edu.in/department/11/computer-science",
  contactPage: "https://stjohnscollege.edu.in/contact-us",
  syllabusPage: "https://stjohnscollege.edu.in/syllabus",
} as const;

export const DEPARTMENT_PROFILE = {
  name: "Department of Computer Science",
  college: "St. John's College",
  location: "Palayamkottai",
  affiliation: "Manonmaniam Sundaranar University, Tirunelveli",
  stream: "Self-Finance (Unaided)",
  establishedUg: 1991,
  establishedPg: 2018,
  motto:
    "Empowering Young Minds through Knowledge, Technology, Innovation and Excellence.",
  overviewParagraphs: [
    "The Department of Computer Science at St. John's College, Palayamkottai, is committed to providing quality higher education in the field of Computer Science and Information Technology. The department strives to impart sound theoretical knowledge, practical skills and professional competencies to students, enabling them to meet the challenges of the rapidly evolving technological world.",
    "The department offers B.Sc. Computer Science (UG) and M.Sc. Computer Science (PG) programmes. The B.Sc. Computer Science programme was established in 1991, followed by the introduction of the M.Sc. Computer Science programme in 2018. Both programmes aim to develop students' analytical thinking, logical reasoning, programming skills and problem-solving abilities.",
    "The department has a team of dedicated and qualified faculty members who are committed to academic excellence, student development and innovative teaching practices. The curriculum is supplemented with practical sessions, projects, seminars, workshops, conferences, symposiums and Value-Added Courses to provide students with exposure to current technological developments.",
    "The department encourages students to participate in technical competitions, paper presentations, coding activities, inter-collegiate events and extension programmes. Special attention is given to slow learners through remedial coaching, while advanced learners are encouraged through additional learning opportunities and technical enrichment activities.",
    "The department also promotes career guidance, placement training, higher education opportunities and preparation for competitive examinations. Through its Mentor–Mentee system, students receive continuous academic guidance, personal support and motivation.",
    "With a focus on discipline, innovation, skill development, ethical values and social responsibility, the Department of Computer Science endeavours to nurture competent graduates and postgraduates who can contribute meaningfully to society and the IT industry.",
  ],
  vision:
    "To emerge as a centre of excellence in Computer Science education by nurturing technically competent, innovative and socially responsible professionals.",
  mission: [
    "To provide quality education in Computer Science through effective teaching and learning practices.",
    "To develop programming skills, logical thinking, analytical abilities and problem-solving competencies.",
    "To encourage innovation, creativity, research aptitude and lifelong learning.",
    "To organise seminars, conferences, workshops and Value-Added Courses for professional development.",
    "To promote ethical values, discipline, teamwork and social responsibility among students.",
    "To prepare students for higher education, competitive examinations and employment opportunities.",
  ],
} as const;

export interface AcademicProgramme {
  readonly code: string;
  readonly degree: string;
  readonly name: string;
  readonly shortName: string;
  readonly level: string;
  readonly established: number;
  readonly stream: string;
  readonly medium: string;
  readonly hoursPerDay: number;
  readonly eligibilityGender: string;
  readonly summary: string;
  readonly admissionPrefix: string;
}

export const ACADEMIC_PROGRAMMES: readonly AcademicProgramme[] = [
  {
    code: "PRG-01",
    degree: "B.Sc.",
    name: "Computer Science",
    shortName: "B.SC. CS",
    level: "Undergraduate (UG)",
    established: 1991,
    stream: "Self-Finance (Unaided)",
    medium: "English",
    hoursPerDay: 5,
    eligibilityGender: "Co-educational (Both)",
    summary:
      "Established in 1991, the undergraduate B.Sc. Computer Science programme focuses on sound theoretical knowledge, practical sessions, analytical thinking, logical reasoning, programming skills, and problem-solving abilities.",
    admissionPrefix: "26USCS",
  },
  {
    code: "PRG-02",
    degree: "M.Sc.",
    name: "Computer Science",
    shortName: "M.SC-CS",
    level: "Postgraduate (PG)",
    established: 2018,
    stream: "Self-Finance (Unaided)",
    medium: "English",
    hoursPerDay: 5,
    eligibilityGender: "Co-educational (Both)",
    summary:
      "Introduced in 2018, the postgraduate M.Sc. Computer Science programme builds deeper analytical, programming, project, and research aptitude complemented by seminars, workshops, conferences, symposiums, and Value-Added Courses.",
    admissionPrefix: "26SPCS",
  },
] as const;

export interface VerifiedFacultyMember {
  readonly id: string;
  readonly prefix: string;
  readonly name: string;
  readonly role: string;
  readonly designation: string;
  readonly qualifications: string;
  readonly photoPath: string;
  readonly profilePdfUrl: string;
  readonly isHod?: boolean;
}

export const VERIFIED_FACULTY: readonly VerifiedFacultyMember[] = [
  {
    id: "SJC135",
    prefix: "Mrs.",
    name: "R Venishia Leena Mary",
    role: "Head of Department (HOD)",
    designation: "Self-Finance Assistant Professor",
    qualifications: "B.Sc., M.Sc., M.Phil., M.Tech., SET",
    photoPath: "/images/faculty/venishia-leena-mary.jpg",
    profilePdfUrl:
      "https://stjohnscollege.edu.in/files_list/stjohns/fm/StaffProfile/venishialeenamary.pdf",
    isHod: true,
  },
  {
    id: "SJC137",
    prefix: "Mrs.",
    name: "J Nancy Annajothi",
    role: "Assistant Professor",
    designation: "Self-Finance Assistant Professor",
    qualifications: "B.Sc., MCA, M.Phil.",
    photoPath: "/images/faculty/nancy-annajothi.jpg",
    profilePdfUrl:
      "https://stjohnscollege.edu.in/files_list/stjohns/fm/StaffProfile/nancyannajothi.pdf",
  },
  {
    id: "SJC138",
    prefix: "Mr.",
    name: "B Pravin Sironmani",
    role: "Assistant Professor",
    designation: "Self-Finance Assistant Professor",
    qualifications: "B.Sc., MCA, M.Phil., SET, NET",
    photoPath: "/images/faculty/pravin-sironmani.jpg",
    profilePdfUrl:
      "https://stjohnscollege.edu.in/files_list/stjohns/fm/StaffProfile/parvinsironmani.pdf",
  },
  {
    id: "SJC119",
    prefix: "Miss",
    name: "V Aruleena Kiruba",
    role: "Assistant Professor",
    designation: "Self-Finance Assistant Professor",
    qualifications: "B.E., M.E.",
    photoPath: "/images/faculty/aruleena-kiruba.jpg",
    profilePdfUrl:
      "https://stjohnscollege.edu.in/files_list/stjohns/fm/StaffProfile/aruleenakiruba.pdf",
  },
] as const;

export interface PendingFacultyRecord {
  readonly refCode: string;
  readonly prefix: string;
  readonly name: string;
  readonly statusNote: string;
}

/**
 * Listed on the official department API without qualifications, photographs,
 * or profile PDFs, and with an Aided/Unaided stream mismatch requiring
 * confirmation from St. John's College before publishing full designations.
 */
export const PENDING_FACULTY_RECORDS: readonly PendingFacultyRecord[] = [
  {
    refCode: "REC-469",
    prefix: "Mrs.",
    name: "Shanthi Deepa Aruljothi V",
    statusNote: "Qualifications, portrait, and stream designation pending confirmation.",
  },
  {
    refCode: "REC-471",
    prefix: "Dr. (Mrs.)",
    name: "Yogasini M",
    statusNote: "Qualifications, portrait, and stream designation pending confirmation.",
  },
  {
    refCode: "REC-472",
    prefix: "Mrs.",
    name: "Priyadharshini S R",
    statusNote: "Qualifications, portrait, and stream designation pending confirmation.",
  },
  {
    refCode: "REC-475",
    prefix: "Mrs.",
    name: "Sri Devi S",
    statusNote: "Qualifications, portrait, and stream designation pending confirmation.",
  },
  {
    refCode: "REC-510",
    prefix: "Mrs.",
    name: "Thangapriya S",
    statusNote: "Qualifications, portrait, and record details pending confirmation.",
  },
] as const;

export const OFFICIAL_COLLEGE_CONTACT = {
  scopeLabel: "College-Wide Main Office Contact",
  address: "St. John's College, Palayamkottai, Tirunelveli, Tamil Nadu - 627002",
  phoneDisplay: "0462-2572218",
  phoneHref: "tel:04622572218",
  email: "admin@stjohnscollege.edu.in",
  emailHref: "mailto:admin@stjohnscollege.edu.in",
  officeHours: "Not published on the official website — pending confirmation",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12887.382573735975!2d77.73503170955544!3d8.718917049447915!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0412011d342e3b%3A0x733158ec5275c2b6!2zU1QuSk9ITidTIENPTExFR0Ug4K6k4K-C4K6vIOCur-Cvi-CuteCuvuCuqeCvjSDgrpXgrrLgr43grrLgr4LgrrDgrr8!5e0!3m2!1sen!2sin!4v1541839827824",
  coordinatesLabel: "8.7189° N, 77.7350° E",
} as const;
