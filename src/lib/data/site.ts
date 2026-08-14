export const site = {
  name: "SOLOTECH Information Technology Solutions",
  shortName: "SITS",
  tagline: "Technology that moves your business forward.",
  description:
    "SOLOTECH Information Technology Solutions (SITS) is a full-stack IT company delivering web development, custom software, managed IT support, networking, cloud and cybersecurity solutions.",
  email: "info@solotech-its.com",
  phone: "+63 (02) 8123 4567",
  mobile: "+63 917 123 4567",
  address: {
    line1: "Unit 501, Solotech Tower",
    line2: "88 Tech Avenue, Business District",
    city: "Manila, Philippines 1200",
  },
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "9:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed — emergency support 24/7" },
  ],
  socials: [
    { name: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { name: "X / Twitter", href: "https://x.com", icon: "twitter" },
    { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
    { name: "GitHub", href: "https://github.com", icon: "github" },
  ],
  inventoryBaseUrl: "https://stock-flow-fipq.vercel.app/",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 12, suffix: "+", label: "Years in business" },
  { value: 250, suffix: "+", label: "Clients served" },
  { value: 500, suffix: "+", label: "Projects delivered" },
  { value: 99.9, suffix: "%", label: "Uptime guarantee", decimals: 1 },
];
