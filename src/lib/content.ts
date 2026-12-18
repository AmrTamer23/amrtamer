import type { ImageMetadata } from "astro";
import cloudypedia from "@/assets/logos/cloudypedia.png";
import learnu from "@/assets/logos/learnu.png";
import pericare from "@/assets/logos/pericare.png";
import hydex from "@/assets/logos/hydex.png";
import kingBellFireCover from "@/assets/projects/king-bell-fire.png";
import hydexCover from "@/assets/projects/hydex.webp";

export const links = {
  email: "mailto:inquiries@amrtamer.dev",
  emailLabel: "inquiries@amrtamer.dev",
  resume: "https://links.amrtamer.dev/cv",
  github: "https://github.com/amrtamer23",
  linkedin: "https://www.linkedin.com/in/amrtamer23/",
} as const;

export type Role = {
  company: string;
  role: string;
  dates: string;
  meta: string;
  summary: string;
  logo: ImageMetadata;
  current?: boolean;
};

export const roles: Role[] = [
  {
    company: "Cloudypedia",
    role: "Frontend Software Engineer",
    dates: "11/2025 — Now",
    meta: "Remote · Canada",
    summary: "Frontend for internal dashboards that bring multiple data sources together.",
    logo: cloudypedia,
    current: true,
  },
  {
    company: "LearnU",
    role: "Full-Stack Software Engineer",
    dates: "08/2025 — 10/2025",
    meta: "Contract",
    summary: "Led the platform rebuild; 4,000+ learners and tutors onboarded in week one.",
    logo: learnu,
  },
  {
    company: "Pericare",
    role: "Full-Stack Software Engineer",
    dates: "05/2025 — 08/2025",
    meta: "Contract",
    summary: "Healthcare platform on NestJS, Prisma, and React with headless Shopify.",
    logo: pericare,
  },
  {
    company: "Hydex",
    role: "Frontend Engineer",
    dates: "10/2024 — 05/2025",
    meta: "Contract",
    summary: "Shipped the Next.js marketing site in two weeks; 100+ vendor sign-ups before launch.",
    logo: hydex,
  },
];

const UFS = "https://j1i4xv0jcr.ufs.sh/f/d4e8EKT5K8CY";

export type Project = {
  slug: string;
  name: string;
  category: string;
  stack: string;
  /** A remote URL on the image CDN, or a local asset Astro optimizes. */
  image: string | ImageMetadata;
  alt: string;
  summary: string;
};

export const projects: Project[] = [
  {
    slug: "king-bell-fire",
    name: "King Bell Fire",
    category: "Sales & operations",
    stack: "Next.js, NestJS, PostgreSQL",
    image: kingBellFireCover,
    alt: "King Bell Fire CRM showing an approved quotation with line items, VAT and grand total, and actions to send it to the client or download the PDF",
    summary:
      "The CRM King Bell Fire runs its sales on: quoting with tiered approvals, warehouse-confirmed orders, and field attendance, in production.",
  },
  {
    slug: "learnu",
    name: "LearnU",
    category: "Education platform",
    stack: "Next.js, NestJS, PostgreSQL",
    image: `${UFS}lo86xf9SQEf0o3taNuBzwMZOWmv4srYJyd8b`,
    alt: "LearnU landing page: “Learn industry-ready skills & get certified” with course cards and partner logos",
    summary:
      "Course discovery, video learning, progress, and payments for students, tutors, and business teams.",
  },
  {
    slug: "pericare",
    name: "Pericare",
    category: "Healthcare",
    stack: "NestJS, Prisma, React",
    image: `${UFS}fPytMzN3TGFgXBywKz1NjQEuSPiCDUld5oVn`,
    alt: "Pericare admin dashboard showing a nursing space detail page with a location map",
    summary:
      "Maternal and child health: a mobile API and an admin dashboard with headless commerce.",
  },
  {
    slug: "hydex",
    name: "Hydex",
    category: "Marketing site",
    stack: "Next.js, Tailwind CSS",
    image: hydexCover,
    alt: "Hydex homepage hero: “Your monthly pass to the city’s culture” over a looping video, with the navigation and a Download App button",
    summary:
      "The marketing site for a membership app for venues and experiences, shipped in two weeks; 100+ vendors signed up before launch.",
  },
  {
    slug: "anha-labs",
    name: "Anha Labs",
    category: "Lab operations",
    stack: "React, TanStack",
    image: `${UFS}E9j2xTQKoAwUbzteXOFQRyP6pBhJg21NYqVM`,
    alt: "Anha Labs toxicology entry table and PCR history dashboard",
    summary:
      "PCR and toxicology workflows with batch processing, QC visibility, and faster data entry.",
  },
];
