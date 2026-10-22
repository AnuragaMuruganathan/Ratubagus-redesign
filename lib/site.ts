export const SITE = {
  name: "Ratu Bagus",
  tagline: "Energy Meditation",
  url: "https://ratubagus.com",
  description:
    "Shaking meditation from the Ratu Bagus Ashram in Bali — freeing and strengthening our natural life energy.",
  email: { ashram: "ratuashram@yahoo.com", website: "website@ratubagus.com", foundation: "yayasan@ratubagus.com" },
  address: ["Ratu Bagus Ashram", "Dsn. Muncan, Ds. Muncan Kec. Selat", "Karangasem, Bali 80862", "Indonesia"],
  contacts: [
    { name: "Ketut", role: "Bookings", phone: "+62 (0)8133-729 5947", wa: "6281337295947", photo: "/media/2025/06/Ketut.jpg" },
    { name: "Sukri", role: "Bookings", phone: "+62 (0)8133-752 8919", wa: "6281337528919", photo: "/media/2025/06/Sukri.jpg" },
  ],
};

export const NAV = [
  { href: "/shaking-practice", label: "Shaking Practice" },
  { href: "/the-ashram", label: "The Ashram" },
  { href: "/shaking-near-you", label: "Near You" },
  { href: "/retreats", label: "Retreats" },
  { href: "/ratu-bagus", label: "Ratu Bagus" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export const LEGAL = [
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/privacy-policy", label: "Privacy" },
];

/** Presentation for each category route: short title, one-line intro, hero image. */
export const CATEGORY_META: Record<string, { title: string; accent: string; lede: string; image: string }> = {
  "shaking-practice": {
    title: "Our Practice",
    accent: "Bio Energy Meditation",
    lede: "Shaking that frees our natural life energy and connects us with our soul and with nature.",
    image: "/media/2025/04/Ratu-Bagus-header-3.jpg",
  },
  "the-ashram": {
    title: "The Ashram",
    accent: "Muncan, Bali",
    lede: "Among the rice paddies at the foot of Mount Agung — everything you need for your stay.",
    image: "/media/2025/11/Ashram-gate.jpg",
  },
  "shaking-near-you": {
    title: "Near You",
    accent: "A worldwide family",
    lede: "Local groups, contacts and Zoom shakes — there is always a warm welcome.",
    image: "/media/2025/07/Ratu-welcoming.jpg",
  },
  "shake-days": {
    title: "Shake Days",
    accent: "United Kingdom",
    lede: "Regular practice days hosted by the UK shaking community.",
    image: "/media/2025/06/Smiling-group.jpg",
  },
  retreats: {
    title: "Retreats & Agenda",
    accent: "Shake together",
    lede: "Retreats organised by Ratu’s students in the West — building a strong, loving energy field together.",
    image: "/media/2025/11/Mount-Agung.jpg",
  },
  "ratu-bagus": {
    title: "Ratu & His Work",
    accent: "1949 — 2021",
    lede: "The life, vision and social work of Energy Master Ratu Bagus.",
    image: "/media/2025/11/Ratu-smile.jpg",
  },
  news: {
    title: "News & Stories",
    accent: "From the ashram",
    lede: "News from the ashram and the worldwide shakers community.",
    image: "/media/2025/11/Barong-2.jpg",
  },
};

export const SLIDES = [
  {
    image: "/media/2025/11/Ratu-smile.jpg",
    accent: "Om Swastiastu Ratu Bagus",
    label: "The soul",
    title: "Shaking comes from the soul, from our feelings",
    position: "50% 30%",
  },
  {
    image: "/media/2025/04/Ratu-Bagus-header-2.jpg",
    accent: "Happy",
    label: "Laughter",
    title: "Laughter is medicine",
    position: "60% 40%",
  },
  {
    image: "/media/2025/11/Mount-Agung.jpg",
    accent: "Ratu is nature",
    label: "Nature",
    title: "Our true teacher is nature",
    position: "50% 50%",
  },
  {
    image: "/media/2025/11/Ratu-in-front-cocos-tree.jpg",
    accent: "Active · Positive · Creative",
    label: "Creativity",
    title: "Let us be active, positive and creative!",
    position: "50% 35%",
  },
  {
    image: "/media/2025/10/Ratu-on-couch.jpg",
    accent: "A message from Ratu",
    label: "Ratu’s messages",
    title: "Laughter is happiness",
    position: "50% 40%",
    href: "/a-message-from-ratu",
  },
];

export const whatsapp = (wa: string, text = "Om Swastiastu! I would like to book a stay at the Ratu Bagus Ashram.") =>
  `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
