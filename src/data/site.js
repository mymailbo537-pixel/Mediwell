// Central site configuration: brand, contact, navigation, locations, socials.
export const site = {
  name: "Mediwell Preventive Clinic",
  shortName: "Mediwell Clinic",
  tagline: "Healing Together, Thriving Always",
  email: "contact@mediwellclinic.in",
  phones: ["0479 232 3911", "85475 66585", "85899 96585"],
  address: "Ennakkad – Ulunthy Rd, Ennakkad, Kerala 689624",
  copyright: "© 2026 Mediwell Clinic. All rights reserved.",
  poweredBy: { label: "vcpility.com", href: "https://vcpility.com" },
  socials: [
    { label: "Facebook", href: "https://facebook.com/mediwellcliniconline", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com/mediwellcliniconline/", icon: "instagram" },
    { label: "YouTube", href: "https://youtube.com/@thepreventivedoc", icon: "youtube" },
  ],
};

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about-us",
    children: [{ label: "About Dr. Arun", href: "/about-dr-arun" }],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Family Medicine OPD", href: "/family-medicine-in-ennakkad" },
      { label: "Diabetes & Lifestyle Diseases", href: "/diabetes-management-in-ennakkad" },
      { label: "Home Care Services", href: "/chengannur-homecare-services" },
      { label: "Online Doctor Consultations", href: "/online-doctor-consultations-in-alappuzha" },
      { label: "Psychiatric Treatment", href: "/psychiatric-treatment-alappuzha" },
      { label: "Sexual Dysfunction Treatment", href: "/sexual-dysfunction-treatment-alappuzha" },
    ],
  },
  { label: "Franchise Model", href: "/mediwell-franchise" },
  { label: "Product", href: "/products" },
  {
    label: "Blogs",
    href: "/blog",
    children: [
      { label: "Prevention of Breast Cancer", href: "/early-detection-and-prevention-of-breast-cancer" },
      { label: "How to Prevent Diabetes", href: "/how-to-prevent-diabetes" },
      { label: "HIV & AIDS Symptoms", href: "/hiv-and-aids-symptoms" },
      { label: "Lifestyle Medicine", href: "/lifestyle-medicine-in-chengannur" },
      { label: "Preventive Oncology", href: "/preventive-oncology-chengannur-alappuzha" },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];

export const ctaNav = { label: "Book Now", href: "/book-now" };

export const locations = [
  {
    name: "Mediwell Clinic, Ennakkad",
    address: "Ennakkad – Ulunthy Rd, Ennakkad, Chengannur, Kerala 689624",
    hours: "Monday – Friday · 9:00 AM – 2:30 PM",
    map: "https://maps.google.com/?q=Ennakkad+Chengannur+Kerala",
    primary: true,
  },
  {
    name: "Usha Hospital, Angadical",
    address: "Angadical, Puthencavu, Chengannur, Kerala 689123",
    hours: "Monday – Friday · 4:00 PM – 7:00 PM",
    map: "https://maps.google.com/?q=Angadical+Puthencavu+Chengannur",
  },
  {
    name: "St George Medical Mission Hospital",
    address: "X925+P8C, Karingachira, Thrippunithura, Kochi, Ernakulam",
    hours: "Saturday – Sunday · 9:00 AM – 1:00 PM",
    map: "https://maps.google.com/?q=St+George+Medical+Mission+Hospital+Karingachira",
  },
];

// Footer "Featured Services" quick links.
export const footerServices = [
  { label: "Family Medicine OPD", href: "/family-medicine-in-ennakkad" },
  { label: "Home Care Services", href: "/chengannur-homecare-services" },
  { label: "Counseling Services", href: "/services#counseling" },
  { label: "Tobacco Cessation Clinic", href: "/services#tobacco" },
  { label: "Child & Adolescent Care", href: "/services#child" },
];
