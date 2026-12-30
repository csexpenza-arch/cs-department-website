export interface NavItem {
  readonly index: string;
  readonly label: string;
  readonly href: string;
  readonly subtitle: string;
}

export const SITE_CONFIG = {
  department: "Department of Computer Science",
  shortDepartment: "Computer Science",
  college: "St. John's College",
  location: "Palayamkottai",
  fullTitle: "Department of Computer Science — St. John's College, Palayamkottai",
  logoPlaceholderLabel: "Department of Computer Science Official Logo",
  designSystemName: "Monolith & Signal",
  contactPlaceholders: {
    address: "Palayamkottai, Tirunelveli, Tamil Nadu - 627002 (College-wide)",
    email: "admin@stjohnscollege.edu.in (College-wide)",
    phone: "0462-2572218 (College-wide)",
    officeHours: "Office hours — to be provided",
  },
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  {
    index: "01",
    label: "Home",
    href: "/",
    subtitle: "Department overview & entry point",
  },
  {
    index: "02",
    label: "About",
    href: "/about",
    subtitle: "Institutional background & vision",
  },
  {
    index: "03",
    label: "Academics",
    href: "/academics",
    subtitle: "Programmes, curriculum & learning framework",
  },
  {
    index: "04",
    label: "Faculty",
    href: "/faculty",
    subtitle: "Academic staff directory",
  },
  {
    index: "05",
    label: "Activities",
    href: "/activities",
    subtitle: "Departmental events, seminars & initiatives",
  },
  {
    index: "06",
    label: "Achievements",
    href: "/achievements",
    subtitle: "Academic & student recognitions",
  },
  {
    index: "07",
    label: "Gallery",
    href: "/gallery",
    subtitle: "Visual archive & campus documentation",
  },
  {
    index: "08",
    label: "Contact",
    href: "/contact",
    subtitle: "Department enquiries & correspondence",
  },
] as const;

/** Primary horizontal header links (Contact renders as the right-aligned CTA). */
export const HEADER_PRIMARY_LINKS = NAV_ITEMS.filter(
  (item) => item.href !== "/contact",
);

export const CONTACT_NAV_ITEM = NAV_ITEMS.find(
  (item) => item.href === "/contact",
)!;
