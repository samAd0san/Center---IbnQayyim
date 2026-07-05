/**
 * Single source of truth for all site content.
 * Facts sourced from README.md + the admissions poster. Anything marked
 * TODO(content) is a placeholder awaiting confirmation from the institute.
 */

export const site = {
  name: "Markaz Imam Ibn e Qayyim Al Jawziyyah",
  shortName: "Markaz Ibn e Qayyim",
  nameArabic: "مركز الإمام ابن قيم الجوزية",
  tagline: "Authentic knowledge upon the Quran, the Sunnah and the Manhaj of the Salaf",
  established: "July 2025",
  admissionsSession: "2026–27",
  sessionStart: "10th June 2026",
  logo: "/logo.png",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Scholars", href: "#scholars" },
  { label: "Contact", href: "#contact" },
];

export const contact = {
  phones: ["+91 98248 79097", "+91 63530 13543", "+91 63025 17422"],
  whatsapp: "919824879097",
  email: "info@markazibnqayyim.com", // TODO(content): confirm official email
  social: {
    handle: "Imamibneqayyimcentre",
    instagram: "https://instagram.com/Imamibneqayyimcentre",
    facebook: "https://facebook.com/Imamibneqayyimcentre",
    whatsapp: "https://wa.me/919824879097",
  },
  address: {
    line1: "Opp. Hassan Dairy, Samatha Colony",
    line2: "Tolichowki, Hyderabad",
    line3: "Telangana 500008, India",
    full: "Opp. Hassan Dairy, Samatha Colony, Tolichowki, Hyderabad, Telangana 500008",
  },
  // Geocoded via Geoapify from the postal address.
  coords: { lat: 17.3989449, lng: 78.4154157 },
  directionsUrl: "https://share.google/mKu1P7IY4eRvmlrxn",
};

export const hero = {
  eyebrow: `Admissions Open · ${site.admissionsSession}`,
  title: "Securing a brighter future through authentic Islamic education",
  intro:
    "Markaz Imam Ibn e Qayyim Al Jawziyyah is a deeni dars gaah established to spread the teachings of the Quran, the Sunnah and the methodology of the Salaf — nurturing learners of every age under qualified male and female scholars.",
  primaryCta: { label: "Explore Courses", href: "#courses" },
  secondaryCta: { label: "Contact Us", href: "#contact" },
  badge: `New classes begin ${site.sessionStart}`,
};

export const about = {
  eyebrow: "Introduction · Markaz Ka Ta'rauff",
  title: "A firm foundation of knowledge, for this life and the Hereafter",
  body: [
    "Markaz Imam Ibn e Qayyim Al Jawziyyah is a deeni dars gaah founded in July 2025 for the propagation of pure Quran & Sunnah and the teachings of the Manhaj of the Salaf.",
    "Our aim is to convey the deen correctly — from children to youth to elders — under the guidance of expert male and female teachers, so that people benefit from authentic sacred knowledge.",
  ],
  badge: {
    title: "Established July 2025",
    subtitle: "Upon the Manhaj of the Salaf as-Salih",
  },
  highlights: [
    "Nazirah & Hifz of the Quran with Tajweed",
    "Aalimiyat (Mutawassitah & Saanwiyah) for girls",
    "Weekly Duroos in Aqeedah, Fiqh, Arabic & Tafseer",
    "Dedicated female instructors for female students",
  ],
};

export const purpose = {
  eyebrow: "Our Purpose · Qiyaam Ka Maqsad",
  title: "Why the Markaz was established",
  cards: [
    {
      key: "vision",
      icon: "eye",
      title: "Our Vision",
      body: "To make the pure teachings of the Quran, Sunnah and the Manhaj of the Salaf accessible to every seeker of knowledge, without the barrier of age.",
    },
    {
      key: "mission",
      icon: "target",
      title: "Our Mission",
      body: "To convey sacred knowledge correctly — from children to elders — under expert male and female teachers, and to let people benefit from that knowledge.",
      highlighted: true,
    },
    {
      key: "manhaj",
      icon: "book-open",
      title: "Our Manhaj",
      body: "Pure Quran & Sunnah in the light of the understanding of the Salaf as-Salih, taught by graduates of well-known Salafi institutions.",
    },
  ],
};

export type Course = {
  key: string;
  title: string;
  arabic?: string;
  audience: string;
  age: string;
  schedule: string;
  mode: string;
  illustration: string; // key into the Illustration registry
  description: string;
  features: string[];
};

export const courses: Course[] = [
  {
    key: "nazira",
    title: "Nazirah Qur'an",
    arabic: "الناظرة",
    audience: "Boys & Girls",
    age: "Age 7+",
    schedule: "Morning & Evening · 6 days/week",
    mode: "Offline",
    illustration: "nazira",
    description:
      "Learning to read the Qur'an correctly with Tajweed — the essential first step, taught patiently by certified teachers.",
    features: ["Correct pronunciation & Tajweed", "Morning & evening batches", "Certified Salafi teachers"],
  },
  {
    key: "hifz",
    title: "Hifz-ul-Qur'an",
    arabic: "الحفظ",
    audience: "Boys & Girls",
    age: "Age 7+",
    schedule: "Morning & Evening · 6 days/week",
    mode: "Offline",
    illustration: "hifz",
    description:
      "An integrated program to memorise the Qur'an with Tajweed alongside the essentials of Islamiyat, for both boys and girls.",
    features: ["Hifz with Tajweed", "Integrated Islamiyat", "Separate girls' batches"],
  },
  {
    key: "alimiyat",
    title: "Aalimiyat for Girls",
    arabic: "العالمية",
    audience: "Girls only",
    age: "Age 13+",
    schedule: "Morning · 6 days/week",
    mode: "Offline",
    illustration: "alimiyat",
    description:
      "The Mutawassitah & Saanwiyah (Aalimiyat) track — a structured scholarly program for sisters, taught entirely by qualified female instructors.",
    features: ["Female instructors only", "Structured scholarly syllabus", "E-Certification"],
  },
  {
    key: "deeniyat",
    title: "Sunday Deeniyat",
    arabic: "الدروس",
    audience: "Teens 15+",
    age: "Age 15+",
    schedule: "Weekly · Sundays",
    mode: "Offline & Online",
    illustration: "deeniyat",
    description:
      "Weekend circles for teenagers and youth covering Aqeedah, Fiqh, Arabic language and Tafseer — building a strong foundation in the deen.",
    features: ["Aqeedah · Fiqh · Arabic · Tafseer", "Designed for youth 15+", "Offline & online"],
  },
];

export type Feature = { icon: string; title: string; body: string };

export const features: Feature[] = [
  { icon: "book-quran", title: "Pure Quran & Sunnah", body: "Education grounded in the Quran and Sunnah upon the Manhaj of the Salaf as-Salih." },
  { icon: "graduation", title: "Certified Scholars", body: "Teachers who are graduates of renowned Salafi universities and institutions." },
  { icon: "mosque", title: "Tajweed-based Learning", body: "Nazirah and Hifz taught with correct Tajweed from the very first lesson." },
  { icon: "female-teacher", title: "Female Instructors", body: "Dedicated, qualified female teachers exclusively for female students." },
  { icon: "hourglass", title: "No Age Restriction", body: "Knowledge is for everyone — from young children to elders, all are welcome." },
  { icon: "certificate", title: "E-Certification", body: "Recognised e-certification upon completion of the scholarly programs." },
];

export const stats = [
  { value: 4, suffix: "", label: "Departments" },
  { value: 6, suffix: " Days", label: "Weekly Classes" },
  { value: 7, suffix: "+", label: "Age to Begin" },
  { value: 100, suffix: "%", label: "Quran & Sunnah" },
];

export type Scholar = {
  key: string;
  name: string;
  role: string;
  gender: "male" | "female";
  bio?: string;
  credentials?: string[];
  featured?: boolean;
};

export const scholars: Scholar[] = [
  {
    key: "tayeb",
    name: "Shaykh Tayeb Hilal Sanabili",
    role: "Mudeer (Director)",
    gender: "male",
    featured: true,
    bio: "Founder and director of the Markaz. A Hafiz of the Qur'an, he completed his Aalimiyat wa Fazeelat from Jamia Islamia Sanabil (2007–2015) and Hifz from Jamiatul Qiraat, Mahad Usman Bin Affan. After graduation he served in various masajid and madaris, and in 2025 was honoured to lay the foundation of Markaz Imam Ibn e Qayyim Al Jawziyyah.",
    credentials: [
      "Hifz — Jamiatul Qiraat, Mahad Usman Bin Affan",
      "Aalimiyat wa Fazeelat — Jamia Islamia Sanabil (2007–2015)",
    ],
  },
  {
    key: "ummemaryam",
    name: "Umme Maryam Mohammadi",
    role: "Supervisor — Sisters' Wing",
    gender: "female",
    bio: "Supervises the sisters' departments, overseeing the Aalimiyat and girls' programs with qualified female instructors.",
  },
];

// Shaykh Tayeb is confirmed; the rest are realistic stubs to adjust later.
export type Tutor = { name: string; role: string; gender: "male" | "female"; placeholder?: boolean };
export const tutors: Tutor[] = [
  { name: "Shaykh Tayeb Hilal Sanabili", role: "Hifz-ul-Qur'an & Courses", gender: "male" },
  { name: "Umme Maryam Mohammadi", role: "Aalimiyat — Sisters' Wing", gender: "female" },
  { name: "Shaykh Abdur Rahman Umari", role: "Nazirah & Tajweed", gender: "male", placeholder: true },
  { name: "Shaykh Bilal Ahmed Madani", role: "Aqeedah & Fiqh", gender: "male", placeholder: true },
  { name: "Ustadha Ayesha Siddiqa", role: "Girls' Hifz & Tajweed", gender: "female", placeholder: true },
  { name: "Ustadha Khadija Noor", role: "Arabic & Tafseer (Sisters)", gender: "female", placeholder: true },
  { name: "Shaykh Yusuf Nadwi", role: "Arabic Language", gender: "male", placeholder: true },
  { name: "Ustadha Fatima Zahra", role: "Islamiyat — Girls", gender: "female", placeholder: true },
];

export const testimonials = [
  {
    quote:
      "I express gratitude to Allah for the opportunity to gain Islamic knowledge at this reputable institute. Thanks to the patient staff and teachers. I recommend it to those seeking religious knowledge. Ameen.",
    name: "Sana Tahreem",
    role: "Student",
    gender: "female" as const,
  },
  {
    quote:
      "The Markaz teaches the deen exactly as it should be — pure Quran and Sunnah upon the manhaj of the Salaf, with teachers who truly care about their students.",
    name: "Abdullah Rahman",
    role: "Parent",
    gender: "male" as const,
  },
];

export const faqs = [
  { q: "Is there an age limit to enrol?", a: "No. Knowledge of the deen is for everyone — from young children (age 7+ for Nazirah & Hifz) to youth and elders. There is no upper age restriction." },
  { q: "Are there separate arrangements for girls?", a: "Yes. Female students are taught exclusively by qualified female instructors, with dedicated batches for the Aalimiyat and Hifz programs." },
  { q: "Are classes online or offline?", a: "The core departments (Nazirah, Hifz, Aalimiyat) are offline, 6 days a week. The weekly Duroos and Sunday Deeniyat sessions are available both offline and online." },
  { q: "When do the new classes begin?", a: `New-year classes for the ${site.admissionsSession} session begin on ${site.sessionStart}. Seats are limited, so early enrolment is encouraged.` },
  { q: "What subjects do the Duroos cover?", a: "The weekly Duroos cover Aqeedah, Fiqh, Arabic language and Tafseer, taught upon the understanding of the Salaf." },
];
