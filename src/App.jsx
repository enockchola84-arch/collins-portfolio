import React, { useState, useEffect, useMemo, useRef } from "react";

/* ============================================================================
1. OPTIONAL: IMPORT LOCAL IMAGE FILES FOR EACH FOLDER HERE
   Example:
   import g1000Main from "../assets/folders/1000-gospel/MAIN LOGO.png";
   Then pass `image: g1000Main` into the matching entry inside PROJECT_FOLDERS.
   ============================================================================ */
const FOLDER_IMAGE_OVERRIDES = {
  // "1000-gospel:main-logo": g1000Main,
};
const BACKGROUND_IMAGE = "/background1.JPEG";
const PORTRAIT_IMAGE = "/favicon.JPEG";
const COLLINS_EMAIL = "collinsmwansamuju2@gmail.com";
const COLLINS_PRIMARY_WHATSAPP = "260978042957";
const COLLINS_SECONDARY_WHATSAPP = "260760570097";

const COLLINS_CONTACTS = [
  {
    label: "PRIMARY LINE / WHATSAPP",
    display: "+260-978-042-957",
    waNumber: "260978042957",
  },
  {
    label: "SECONDARY LINE / WHATSAPP",
    display: "+260-760-570-097",
    waNumber: "260760570097",
  },
];

const TYPING_WORDS = [
  "web layouts",
  "graphic design",
  "brand identities",
  "posters & flyers",
  "album covers",
];

const RATE_CARD_ITEMS = [
  { id: "poster", label: "Poster", price: "K250", amount: 250 },
  { id: "album-artwork", label: "Album/Single artwork", price: "K450", amount: 450 },
  { id: "mockup", label: "Mock-up", price: "K200", amount: 200 },
  { id: "business-card", label: "Business card (Design)", price: "K300", amount: 300 },
  { id: "lyrical-video", label: "Lyrical video & Visualizer", price: "K400", amount: 400 },
  { id: "animation-poster", label: "Animation poster Graphics", price: "K500", amount: 500 },
  { id: "logo-design", label: "Logo Design", price: "K1000", amount: 1000 },
  {
    id: "campaign-1m",
    label: "Concert/Album launch Campaign (1 MONTH)",
    price: "K2500",
    amount: 2500,
  },
  {
    id: "campaign-3m",
    label: "Concert/Album launch Campaign (3 MONTH)",
    price: "K7000",
    amount: 7000,
  },
];

const SERVICE_OPTIONS = RATE_CARD_ITEMS.map(
  (item) => `${item.label} — ${item.price}`
);

const ASCII_MATRIX_TEXT = Array.from({ length: 50 })
  .map(
    () =>
      "! % & / . + * \\ | : ; ~ ^ # @ ? = - _ < > [ ] { } 0 1 / \\ + % & ! . * : ; ~ # @ "
  )
  .join(" ");

export const CAPABILITIES = [
  {
    id: "01",
    title: "Adobe Photoshop",
    description:
      "Photo editing, posters, flyers, album covers and digital campaign graphics.",
    badge: "Ps",
    image: "/ps.jpg",
  },
  {
    id: "02",
    title: "Adobe Illustrator",
    description:
      "Logos, brand marks, vector layouts and consistent visual assets.",
    badge: "Ai",
    image: "/ai.jpg",
  },
  {
    id: "03",
    title: "Graphic & Web Design",
    description:
      "Banners, event flyers, promotional graphics and responsive web layouts.",
    badge: "UI / GFX",
    image: "/design.jpg",
  },
  {
    id: "04",
    title: "Video & Media",
    description:
      "Promotional video editing and social content for media and events.",
    badge: "VIDEO",
    image: "/video.jpg",
  },
  {
    id: "05",
    title: "Microsoft Office",
    description:
      "Clean document formatting and presentations in Word and PowerPoint.",
    badge: "OFFICE",
    image: "/office.jpg",
  },
];

const TIMELINE = [
  {
    period: "2026 - PRESENT",
    role: "Information Communication Technology",
    org: "Eden University",
  },
  {
    period: "2015 - 2020",
    role: "Grade 12 Certificate",
    org: "Moomba Secondary School",
  },
];

const PILLARS = [
  { num: "01", text: "Logos, posters, flyers & digital content" },
  { num: "02", text: "Social media visuals for brand visibility" },
  { num: "03", text: "Reliable, detail-oriented delivery" },
  { num: "04", text: "Multi-project execution on schedule" },
];

const PROCESS_STEPS = [
  {
    step: "/ 01",
    title: "Discover",
    copy: "Understand the brief, audience, and message goals before designing.",
  },
  {
    step: "/ 02",
    title: "Define",
    copy: "Plan visual direction, typography, and layout hierarchy with the client.",
  },
  {
    step: "/ 03",
    title: "Develop",
    copy: "Craft crisp designs in Photoshop and Illustrator and refine across formats.",
  },
  {
    step: "/ 04",
    title: "Deliver",
    copy: "Export print- and web-ready assets on time across multiple projects.",
  },
];

/* ============================================================================
2. PORTFOLIO FOLDERS & IMAGES
   ============================================================================ */
const buildFolderPath = (folderName, fileName) =>
  `/folders/${encodeURIComponent(folderName)}/${encodeURIComponent(fileName)}`;

const PROJECT_FOLDERS = [
  {
    id: "zuwa",
    folderName: "ZUWA",
    archiveName: "ZUWA.zip",
    category: "Posters",
    summary: "2 Black Friday promo visuals",
    files: [
      { id: "zuwa:black-friday-promo-1", name: "BLACK FRIDAY PROMO_.png", sizeKB: 5027 },
      { id: "zuwa:black-friday-promo-2", name: "BLACK FRIDAY PROM.png", sizeKB: 2260 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("ZUWA", f.name),
    })),
  },
  {
    id: "archive-2027-listen",
    folderName: "Archive",
    archiveName: "Archive.zip",
    category: "Covers & Posters",
    summary: "3 visuals (Horizon Elders 2027 + 2 Listen album covers)",
    files: [
      { id: "archive-2027-listen:horizon-elders-2027", name: "HORIZON ELDERS 2027.png", sizeKB: 5691 },
      { id: "archive-2027-listen:listen-album-cover", name: "LISTEN - Album Cover Design.png", sizeKB: 20738 },
      { id: "archive-2027-listen:listen-tracklist-cover", name: "LISTEN TRACKLIST - Album Cover Design.png", sizeKB: 18957 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("Archive", f.name),
    })),
  },
  {
    id: "gv",
    folderName: "GV",
    archiveName: "GV.zip",
    category: "Posters",
    summary: "6 Golden Vocals & Assurance event posters",
    files: [
      { id: "gv:golden-vocals-sold-out-2", name: "GOLDEN VOCALS MAIN POSTER SOLD OUT 2.png", sizeKB: 9976 },
      { id: "gv:golden-vocals-mc", name: "GOLDEN VOCALS MAIN POSTER MC.png", sizeKB: 9561 },
      { id: "gv:golden-vocals-promise", name: "GOLDEN VOCALS THE PROMISE.png", sizeKB: 7635 },
      { id: "gv:golden-vocals-zither-harmony", name: "GOLDEN VOCALS ZITHER HARMONY.png", sizeKB: 7525 },
      { id: "gv:main-poster", name: "MAIN POSTER.png", sizeKB: 8639 },
      { id: "gv:assurance-groups", name: "Assurance - GROUPS.png", sizeKB: 7897 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("GV", f.name),
    })),
  },
  {
    id: "mxd",
    folderName: "MXD",
    archiveName: "MXD.zip",
    category: "Logos",
    summary: "8 MXD & color variant marks (MXD 1–4, Orange, Pink, Purple, White)",
    files: [
      { id: "mxd:2", name: "MXD 2.png", sizeKB: 120 },
      { id: "mxd:3", name: "MXD 3.png", sizeKB: 121 },
      { id: "mxd:4", name: "MXD 4.png", sizeKB: 118 },
      { id: "mxd:main", name: "MXD.png", sizeKB: 123 },
      { id: "mxd:orange", name: "Orange.png", sizeKB: 121 },
      { id: "mxd:pink", name: "Pink.png", sizeKB: 124 },
      { id: "mxd:purple", name: "Purple.png", sizeKB: 137 },
      { id: "mxd:white", name: "White.png", sizeKB: 127 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("MXD", f.name),
    })),
  },
  {
    id: "timeless",
    folderName: "TIMELESS",
    archiveName: "TIMELESS.zip",
    category: "Covers & Posters",
    summary: "4 Timeless artwork variants (PNG & JPG copies)",
    files: [
      { id: "timeless:copy-2-jpg", name: "TIMELESS  copy 2.jpg", sizeKB: 10361 },
      { id: "timeless:underscore-jpg", name: "TIMELESS_.jpg", sizeKB: 3254 },
      { id: "timeless:underscore-png", name: "TIMELESS_.png", sizeKB: 6635 },
      { id: "timeless:copy-png", name: "TIMELESS  copy.png", sizeKB: 10361 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("TIMELESS", f.name),
    })),
  },
  {
    id: "tonka2",
    folderName: "Tonka2",
    archiveName: "Tonka2.zip",
    category: "Brand & Documents",
    summary: "3 deliverables (Tonka Logo 2 & 3 + Company Pro Review PDF)",
    files: [
      { id: "tonka2:logo-2", name: "TONKA LOGO 2.png", sizeKB: 261 },
      { id: "tonka2:logo-3", name: "TONKA LOGO 3.png", sizeKB: 246 },
      { id: "tonka2:company-pro-review", name: "TONKA TWEENDE - COMPANY PRO REVIEW.pdf", sizeKB: 90554 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("Tonka2", f.name),
    })),
  },
  {
    id: "a-team",
    folderName: "A TEAM",
    archiveName: "A TEAM.zip",
    category: "Covers & Posters",
    summary: "6 cover art & Footprint campaign visuals",
    files: [
      { id: "a-team:cover-art-assurance-2", name: "COVER ART - Assurance 2.png", sizeKB: 8986 },
      { id: "a-team:footprint-hot-fm", name: "FOOTPRINT - HOT FM.png", sizeKB: 11174 },
      { id: "a-team:footprint-final-red-carpet", name: "FOOTPRINT FINAL. RED CARPET.png", sizeKB: 6774 },
      { id: "a-team:footprint-final-co-host", name: "FOOTPRINT FINAL...CO-HOST.png", sizeKB: 12568 },
      { id: "a-team:footprint-final-80-days", name: "FOOTPRINT FINAL.80 DAYS.png", sizeKB: 9044 },
      { id: "a-team:footprint-kenya", name: "FOOTPRINT KENYA.png", sizeKB: 9711 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("A TEAM", f.name),
    })),
  },
  {
    id: "1000-gospel",
    folderName: "1000 GOSPEL",
    archiveName: "1000 GOSPEL.zip",
    category: "Logos",
    summary: "6 logo variants (Main, White/Blue, White, Logo 2, Blue, Black)",
    files: [
      { id: "1000-gospel:main-logo", name: "MAIN LOGO.png", sizeKB: 774 },
      { id: "1000-gospel:white-blue", name: "WHITE_BLUE.png", sizeKB: 215 },
      { id: "1000-gospel:white", name: "WHITE.png", sizeKB: 213 },
      { id: "1000-gospel:logo-2", name: "LOGO 2.png", sizeKB: 205 },
      { id: "1000-gospel:blue", name: "BLUE.png", sizeKB: 201 },
      { id: "1000-gospel:black", name: "BLACK.png", sizeKB: 214 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("1000 GOSPEL", f.name),
    })),
  },
  {
    id: "accesstore-logo",
    folderName: "AccesStore LOGO",
    archiveName: "AccesStore LOGO.zip",
    category: "Logos",
    summary: "5 brand mark versions (Main 1.0, 1.1, 2.1, 3.1, 4.1)",
    files: [
      { id: "accesstore-logo:main-1", name: "AccesStore MAIN 1.0.png", sizeKB: 223 },
      { id: "accesstore-logo:1", name: "AccesStore.1.png", sizeKB: 124 },
      { id: "accesstore-logo:2-1", name: "AccesStore 2.1.png", sizeKB: 115 },
      { id: "accesstore-logo:3-1", name: "AccesStore 3.1.png", sizeKB: 122 },
      { id: "accesstore-logo:4-1", name: "AccesStore 4.1.png", sizeKB: 116 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("AccesStore LOGO", f.name),
    })),
  },
  {
    id: "audio-plus",
    folderName: "AUDIO PLUS",
    archiveName: "AUDIO PLUS.zip",
    category: "Posters",
    summary: "5 assets (Green, Green2, White, Mock-up, Poster)",
    files: [
      { id: "audio-plus:green", name: "AUDIO PLUS - GREEN.png", sizeKB: 1282 },
      { id: "audio-plus:green2", name: "AUDIO PLUS - GREEN2.png", sizeKB: 230 },
      { id: "audio-plus:white", name: "AUDIO PLUS - WHITE.png", sizeKB: 111 },
      { id: "audio-plus:mockup", name: "AUDIO PLUS MOCK UP.png", sizeKB: 23369 },
      { id: "audio-plus:poster", name: "AUDIO PLUS POSTER.png", sizeKB: 19941 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("AUDIO PLUS", f.name),
    })),
  },
  {
    id: "c4c-logo",
    folderName: "C4C Logo",
    archiveName: "C4C Logo.png.zip",
    category: "Logos",
    summary: "1 primary logo deliverable",
    files: [
      { id: "c4c-logo:main", name: "C4C Logo.png", sizeKB: 183 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("C4C Logo.png", f.name),
    })),
  },
  {
    id: "chaamu",
    folderName: "CHAAMU",
    archiveName: "CHAAMU.zip",
    category: "Logos",
    summary: "16 deliverables (Farm 3, Logos 1–12, Black, White, Mockup 2)",
    files: [
      { id: "chaamu:farm-3", name: "CHAAMU FARM 3.png", sizeKB: 193 },
      { id: "chaamu:logo-1", name: "LOGO 1.png", sizeKB: 217 },
      { id: "chaamu:logo-2", name: "LOGO 2.png", sizeKB: 212 },
      { id: "chaamu:logo-3", name: "LOGO 3.png", sizeKB: 203 },
      { id: "chaamu:logo-4", name: "LOGO 4.png", sizeKB: 217 },
      { id: "chaamu:logo-5", name: "LOGO 5.png", sizeKB: 220 },
      { id: "chaamu:logo-6", name: "LOGO 6.png", sizeKB: 197 },
      { id: "chaamu:logo-7", name: "LOGO 7.png", sizeKB: 220 },
      { id: "chaamu:logo-8", name: "LOGO 8.png", sizeKB: 216 },
      { id: "chaamu:logo-9", name: "LOGO 9.png", sizeKB: 222 },
      { id: "chaamu:logo-10", name: "LOGO 10.png", sizeKB: 203 },
      { id: "chaamu:logo-11", name: "LOGO 11.png", sizeKB: 196 },
      { id: "chaamu:logo-12", name: "LOGO 12.png", sizeKB: 204 },
      { id: "chaamu:logo-black", name: "LOGO BLACK.png", sizeKB: 132 },
      { id: "chaamu:logo-white", name: "LOGO WHITE.png", sizeKB: 116 },
      { id: "chaamu:mockup-2", name: "LOGO MOCKUP 2.png", sizeKB: 11301 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("CHAAMU", f.name),
    })),
  },
  {
    id: "davis-mulaya",
    folderName: "DAVIS MULAYA",
    archiveName: "DAVIS MULAYA.zip",
    category: "Posters",
    summary: "4 campaign & poster visuals (Airwave 3 Campaign + Posters 1–3)",
    files: [
      { id: "davis-mulaya:airwave-3", name: "DMM - AIRWAVE 3 CAMPAIGN.png", sizeKB: 9545 },
      { id: "davis-mulaya:poster-1", name: "POSTER 1.png", sizeKB: 10875 },
      { id: "davis-mulaya:poster-2", name: "POSTER 2.png", sizeKB: 10870 },
      { id: "davis-mulaya:poster-3", name: "POSTER 3.png", sizeKB: 6607 },
    ].map((f) => ({
      ...f,
      image: FOLDER_IMAGE_OVERRIDES[f.id] || buildFolderPath("DAVIS MULAYA", f.name),
    })),
  },
];

const ALL_FOLDER_DESIGNS = PROJECT_FOLDERS.flatMap((folder) =>
  folder.files.map((file) => ({
    id: file.id,
    title: file.name.replace(/\.(png|jpg|jpeg|pdf)$/i, ""),
    fileName: file.name,
    folderName: folder.folderName,
    category: folder.category,
    year: folder.folderName,
    tools: "Photoshop / Illustrator",
    subtitle: `${folder.folderName} · ${file.name}`,
    details: `File "${file.name}" (${file.sizeKB} KB) from the ${folder.folderName} project folder.`,
    image: file.image,
  }))
);

const PORTFOLIO_PROJECTS = [
  {
    id: "logo-jomo-bucks",
    title: "Jomo Bucks",
    category: "Logos",
    year: "Brand Identity",
    tools: "Adobe Illustrator",
    subtitle: "Emblem & badge identity mark",
    details:
      "Custom circular crest logo with warm gold accents, banner ribbon typography, and clean vector scalability for print and digital branding.",
    image: "/J1.jpg",
  },
  {
    id: "logo-maita-ministries",
    title: "Maita Ministries",
    category: "Logos",
    year: "Ministry Identity",
    tools: "Adobe Illustrator",
    subtitle: "Minimalist geometric monogram",
    details:
      "Bold vertical pillar monogram built for clarity across event banners, church stationery, and social media profiles.",
    image: "/MAITA1.jpg",
  },
  {
    id: "logo-access-store",
    title: "AccessStore",
    category: "Logos",
    year: "Retail & Tech",
    tools: "Adobe Illustrator",
    subtitle: "Retail & mobile brand mark",
    details:
      "Sleek wordmark integrated with a smartphone silhouette tailored for consumer electronics and mobile retail.",
    image: "/acca1.png",
  },
  {
    id: "logo-c4c",
    title: "C4C — Campus For Christ",
    category: "Logos",
    year: "Organization Mark",
    tools: "Adobe Illustrator",
    subtitle: "Skyline & cross community emblem",
    details:
      "Vibrant badge combining city skyline silhouettes with clean geometric typography for youth outreach campaigns.",
    image: "public/c4c1.png",
  },
  {
    id: "logo-chaamu-farms",
    title: "CHAAMU FARMS",
    category: "Logos",
    year: "Corporate Logo & Branding",
    tools: "Adobe Photoshop & Illustrator",
    subtitle: "Agricultural brand identity",
    details:
      "Clean corporate mark created for agricultural branding, signage, and stationery.",
    image: "/CHAMU2.png",
  },
  {
    id: "poster-musical-crusade",
    title: "Musical Crusade — 4th Anniversary",
    category: "Posters",
    year: "May 2026",
    tools: "Adobe Photoshop",
    subtitle: "Maita Presents · 4th Anniversary & Thanksgiving",
    details:
      "High-contrast typographic event poster featuring clear banner callouts and date scheduling (20th–23rd May, 2026).",
    image: "/maita2.jpg",
  },
  {
    id: "poster-device-mulaya",
    title: "Device Mulaya",
    category: "Posters",
    year: "2026",
    tools: "Adobe Photoshop",
    subtitle: "Multi-platform music release mockup",
    details:
      "Promotional release poster crafted for digital streaming and social media campaigns.",
    image: "/MULAYA.png",
  },
  {
    id: "poster-sound-engineering",
    title: "Audio Sound Engineering",
    category: "Posters",
    year: "Service Flyer",
    tools: "Adobe Illustrator & Photoshop",
    subtitle: "Audio Plus sound engineering services",
    details:
      "Clean diagonal geometric framing incorporating service highlights and professional audio branding.",
    image: "/AUDIO%20PLUS%20POSTER.png",
  },
  {
    id: "poster-philip-mwaka",
    title: "Let's Celebrate Philip & Mwaka",
    category: "Posters",
    year: "21 Dec 2025",
    tools: "Adobe Photoshop",
    subtitle: "Wedding & celebration invitation card",
    details:
      "Warm bronze and floral-framed celebration invitation crafted with refined serif typography and soft portrait blending.",
    image: "/philip1.jpg",
  },
  {
    id: "poster-sabbath-worship",
    title: "Sabbath Worship — Br. Tariro Shiziba",
    category: "Posters",
    year: "10th Jan 2026",
    tools: "Adobe Photoshop",
    subtitle: "Seventh-Day Adventist Maranatha Church service",
    details:
      "Structured church service flyer presenting sermon title ('A Bitter Believer'), scripture reference, speaker portrait, and schedule.",
    image: "/tariro.jpg",
  },
  {
    id: "poster-love-one-another",
    title: "Love One Another Music Fest",
    category: "Posters",
    year: "19th Apr 2026",
    tools: "Adobe Photoshop",
    subtitle: "Mulungushi International Conference Center concert",
    details:
      "Atmospheric concert poster blending live crowd photography, custom brush lettering, and venue details.",
    image: "/love%20one%20another1.jpg",
  },
  {
    id: "album-my-story",
    title: "My Story — Dolce Music",
    category: "Album Covers",
    year: "Album Artwork",
    tools: "Adobe Photoshop",
    subtitle: "Warm golden-tone narrative album cover",
    details:
      "Layered portrait composite with warm amber grading and expressive gold title lettering.",
    image: "/my%20story1.jpg",
  },
  {
    id: "album-nena-kwa-yesu",
    title: "Nena Kwa Yesu (Reimagined)",
    category: "Album Covers",
    year: "Single Cover",
    tools: "Adobe Photoshop",
    subtitle: "Asante release artwork",
    details:
      "Tall condensed display typography layered over warm atmospheric lighting for digital streaming release.",
    image: "/nena1.jpeg",
  },
  {
    id: "album-timeless",
    title: "Timeless — Voixt",
    category: "Album Covers",
    year: "Album Artwork",
    tools: "Adobe Photoshop",
    subtitle: "Monochrome group portrait & script title",
    details:
      "Editorial black-and-white vocal group photography paired with clean white script lettering.",
    image: "/timeless1.jpg",
  },
  {
    id: "album-zayoni",
    title: "Zayoni — The Promise",
    category: "Album Covers",
    year: "Album Artwork",
    tools: "Adobe Photoshop",
    subtitle: "EF Music Production release cover",
    details:
      "Deep midnight-blue and gold visual framing featuring ensemble portraiture and crisp geometric title work.",
    image: "/zayoni1.jpg",
  },
  {
    id: "album-love-frequency",
    title: "The Love Frequency — Voixt",
    category: "Album Covers",
    year: "Album Artwork",
    tools: "Adobe Photoshop",
    subtitle: "Textured vocal group release",
    details:
      "Rich textured artwork blended with group portraiture and dynamic script typography.",
    image: "/love%20frequency1.jpg",
  },
];

const SELECTABLE_DESIGNS = [...PORTFOLIO_PROJECTS, ...ALL_FOLDER_DESIGNS];
const CATEGORIES = ["All", "Logos", "Posters", "Album Covers"];

function getRateItemForDesign(project) {
  if (!project) return RATE_CARD_ITEMS[0];

  const text = `${project.title || ""} ${project.fileName || ""} ${
    project.subtitle || ""
  }`.toLowerCase();

  if (text.includes("mock up") || text.includes("mockup")) {
    return RATE_CARD_ITEMS.find((item) => item.id === "mockup") || RATE_CARD_ITEMS[0];
  }
  if (project.category === "Logos") {
    return (
      RATE_CARD_ITEMS.find((item) => item.id === "logo-design") || RATE_CARD_ITEMS[0]
    );
  }
  if (project.category === "Posters") {
    return RATE_CARD_ITEMS.find((item) => item.id === "poster") || RATE_CARD_ITEMS[0];
  }
  if (
    project.category === "Album Covers" ||
    project.category === "Covers & Posters"
  ) {
    if (
      text.includes("poster") ||
      text.includes("campaign") ||
      text.includes("footprint") ||
      text.includes("horizon")
    ) {
      return RATE_CARD_ITEMS.find((item) => item.id === "poster") || RATE_CARD_ITEMS[0];
    }
    return (
      RATE_CARD_ITEMS.find((item) => item.id === "album-artwork") ||
      RATE_CARD_ITEMS[0]
    );
  }

  return RATE_CARD_ITEMS[0];
}

function HeroTypewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPING_WORDS[wordIndex];
    const speed = isDeleting ? 50 : 95;
    let pauseTimer;

    const timer = setTimeout(() => {
      if (!isDeleting && displayed.length < currentWord.length) {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      } else if (!isDeleting && displayed.length === currentWord.length) {
        pauseTimer = setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && displayed.length > 0) {
        setDisplayed(currentWord.slice(0, displayed.length - 1));
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % TYPING_WORDS.length);
      }
    }, speed);

    return () => {
      clearTimeout(timer);
      clearTimeout(pauseTimer);
    };
  }, [displayed, isDeleting, wordIndex]);

  return (
    <div className="mt-3 flex flex-wrap items-center text-3xl font-semibold tracking-wide text-white sm:text-5xl md:text-6xl">
      <span>Let&apos;s talk about&nbsp;</span>
      <span className="text-[#ff4d00]">{displayed}</span>
      <span className="ml-1.5 inline-block h-8 w-3.5 animate-pulse bg-[#ff4d00] sm:h-11 sm:w-4" />
    </div>
  );
}

function TypeRevealText({ text, className = "", speed = 16, showCursor = true }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started || count >= text.length) return;
    const timer = setTimeout(() => setCount((c) => c + 2), speed);
    return () => clearTimeout(timer);
  }, [started, count, text.length, speed]);

  return (
    <span ref={containerRef} className={className}>
      {text.slice(0, count)}
      {showCursor && (
        <span className="ml-1 inline-block h-[0.9em] w-2.5 animate-pulse bg-[#ff4d00] align-middle" />
      )}
    </span>
  );
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedWork, setSelectedWork] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [failedGallery, setFailedGallery] = useState({});

  const [activeFolderId, setActiveFolderId] = useState(PROJECT_FOLDERS[0].id);
  const [failedFolderFiles, setFailedFolderFiles] = useState({});

  const [formDesignCategory, setFormDesignCategory] = useState("All");
  const [designPickerOpen, setDesignPickerOpen] = useState(false);

  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    serviceType: SERVICE_OPTIONS[0],
    selectedDesignId: "",
    budget: RATE_CARD_ITEMS[0].price,
    deadline: "",
    projectDetails: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeFolder = useMemo(() => {
    return (
      PROJECT_FOLDERS.find((f) => f.id === activeFolderId) || PROJECT_FOLDERS[0]
    );
  }, [activeFolderId]);

  const totalFolderImages = useMemo(() => {
    return PROJECT_FOLDERS.reduce((acc, f) => acc + f.files.length, 0);
  }, []);

  const selectableFormDesigns = useMemo(() => {
    if (formDesignCategory === "All") return SELECTABLE_DESIGNS;
    return SELECTABLE_DESIGNS.filter(
      (item) => item.category === formDesignCategory
    );
  }, [formDesignCategory]);

  const chosenPortfolioDesign = useMemo(() => {
    return (
      SELECTABLE_DESIGNS.find((p) => p.id === formData.selectedDesignId) || null
    );
  }, [formData.selectedDesignId]);

  const activeRateItem = useMemo(() => {
    return (
      RATE_CARD_ITEMS.find(
        (item) => `${item.label} — ${item.price}` === formData.serviceType
      ) || RATE_CARD_ITEMS[0]
    );
  }, [formData.serviceType]);

  const categoryCounts = useMemo(() => {
    return {
      All: PORTFOLIO_PROJECTS.length,
      Logos: PORTFOLIO_PROJECTS.filter((p) => p.category === "Logos").length,
      Posters: PORTFOLIO_PROJECTS.filter((p) => p.category === "Posters").length,
      "Album Covers": PORTFOLIO_PROJECTS.filter(
        (p) => p.category === "Album Covers"
      ).length,
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COLLINS_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name === "serviceType") {
      const matchedRate = RATE_CARD_ITEMS.find(
        (item) => `${item.label} — ${item.price}` === value
      );
      setFormData((prev) => ({
        ...prev,
        serviceType: value,
        budget: matchedRate ? matchedRate.price : prev.budget,
      }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectRateItem = (item) => {
    setFormData((prev) => ({
      ...prev,
      serviceType: `${item.label} — ${item.price}`,
      budget: item.price,
    }));
  };

  const handleChooseDesignInForm = (project) => {
    if (!project) {
      setFormData((prev) => ({ ...prev, selectedDesignId: "" }));
      setDesignPickerOpen(false);
      return;
    }

    const matchedRate = getRateItemForDesign(project);
    setFormData((prev) => ({
      ...prev,
      selectedDesignId: project.id,
      serviceType: `${matchedRate.label} — ${matchedRate.price}`,
      budget: matchedRate.price,
    }));
    setDesignPickerOpen(false);
  };

  const handleSelectDesignForRequest = (project) => {
    handleChooseDesignInForm(project);
    setSelectedWork(null);

    const formEl = document.getElementById("request-service");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);

    const designReferenceText = chosenPortfolioDesign
      ? `${chosenPortfolioDesign.title} (${chosenPortfolioDesign.category} — ${chosenPortfolioDesign.tools})`
      : "Custom concept / No reference design selected";

    const whatsappMessage = [
      `*NEW SERVICE REQUEST — COLLINS .MWANSA PORTFOLIO*`,
      `----------------------------------------`,
      `*Client Name:* ${formData.clientName}`,
      `*Client Email:* ${formData.clientEmail}`,
      `*Client Phone/WhatsApp:* ${formData.clientPhone}`,
      `*Service Needed:* ${formData.serviceType}`,
      `*Reference Design:* ${designReferenceText}`,
      `*Estimated Budget:* ${formData.budget || "To be discussed"}`,
      `*Target Deadline:* ${formData.deadline || "Flexible"}`,
      `----------------------------------------`,
      `*Project Details:*`,
      `${formData.projectDetails}`,
    ].join("\n");

    const primaryWhatsappUrl = `https://wa.me/${COLLINS_PRIMARY_WHATSAPP}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(primaryWhatsappUrl, "_blank", "noopener,noreferrer");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${COLLINS_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New Design Request: ${formData.serviceType} (${formData.clientName})`,
          _template: "table",
          _captcha: "false",
          Name: formData.clientName,
          Email: formData.clientEmail,
          Phone: formData.clientPhone,
          Service: formData.serviceType,
          Reference_Design: designReferenceText,
          Budget: formData.budget || "To be discussed",
          Deadline: formData.deadline || "Flexible",
          Details: formData.projectDetails,
        }),
      });

      if (response.ok) {
        setSubmitStatus("sent");
        setFormData({
          clientName: "",
          clientEmail: "",
          clientPhone: "",
          serviceType: SERVICE_OPTIONS[0],
          selectedDesignId: "",
          budget: RATE_CARD_ITEMS[0].price,
          deadline: "",
          projectDetails: "",
        });
      } else {
        window.location.href = `mailto:${COLLINS_EMAIL}?subject=${encodeURIComponent(
          `Service Request: ${formData.serviceType} - ${formData.clientName}`
        )}&body=${encodeURIComponent(whatsappMessage.replace(/\*/g, ""))}`;
        setSubmitStatus("sent");
      }
    } catch {
      window.location.href = `mailto:${COLLINS_EMAIL}?subject=${encodeURIComponent(
        `Service Request: ${formData.serviceType} - ${formData.clientName}`
      )}&body=${encodeURIComponent(whatsappMessage.replace(/\*/g, ""))}`;
      setSubmitStatus("sent");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen font-['Montserrat',sans-serif] text-[#18181b] orange-grid-bg relative">
      {/* Subtle Faded & Slightly Blurred Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 scale-105 bg-cover bg-center bg-no-repeat opacity-10 blur-[2px]"
        style={{ backgroundImage: `url("${BACKGROUND_IMAGE}")` }}
      >
        {/* Soft white wash so dark text and orange grid lines stay sharp */}
        <div className="absolute inset-0 bg-white/55" />
      </div>

      {/* Main Content Wrapper (keeps header & sections above the background) */}
      <div className="relative z-10">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 border-b border-orange-200 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
            <a href="#" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#18181b]">
              <span className="inline-block h-3 w-3 rounded-sm bg-[#ff4d00]" />
              <span>COLLINS .MWANSA</span>
            </a>

            <nav className="hidden items-center gap-6 text-xs font-bold uppercase tracking-wider text-zinc-700 md:flex">
              <a href="#about" className="hover:text-[#ff4d00] transition">About</a>
              <a href="#capabilities" className="hover:text-[#ff4d00] transition">Skills</a>
              <a href="#work" className="hover:text-[#ff4d00] transition">Work</a>
              <a href="#folders" className="hover:text-[#ff4d00] transition">Folders</a>
              <a href="#request-service" className="hover:text-[#ff4d00] transition">Rates &amp; Request</a>
              <a href="#contact" className="hover:text-[#ff4d00] transition">Contact</a>
            </nav>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded border border-zinc-300 px-3 py-1.5 text-xs font-bold uppercase md:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-orange-100 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-xs font-bold uppercase tracking-wider text-zinc-800">
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#capabilities" onClick={() => setMenuOpen(false)}>Skills</a>
              <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
              <a href="#folders" onClick={() => setMenuOpen(false)}>Folders</a>
              <a href="#request-service" onClick={() => setMenuOpen(false)}>Rates &amp; Request</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0b0b0c] text-white">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06] text-[11px] leading-4 text-[#ff4d00] select-none"
          aria-hidden="true"
        >
          {ASCII_MATRIX_TEXT}
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ff4d00]">
              Graphic &amp; Visual Designer · ICT Student
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">
              COLLINS .MWANSA
            </h1>
            <HeroTypewriter />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Crafting logos, event posters, album covers, and clean digital visuals with Adobe Photoshop and Illustrator.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#request-service"
                className="rounded bg-[#ff4d00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#e04300] transition"
              >
                Request a Design
              </a>
              <a
                href="#work"
                className="rounded border border-zinc-700 bg-zinc-900 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:border-[#ff4d00] transition"
              >
                View Portfolio ({PORTFOLIO_PROJECTS.length})
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center">
            <div className="w-64 overflow-hidden rounded-2xl border-2 border-[#ff4d00]/60 bg-zinc-900 shadow-2xl sm:w-72">
              {!portraitFailed ? (
                <img
                  src={PORTRAIT_IMAGE}
                  alt="Collins Mwansa"
                  onError={() => setPortraitFailed(true)}
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <div className="flex aspect-square w-full items-center justify-center bg-zinc-900 text-3xl font-black text-[#ff4d00]">
                  CM
                </div>
              )}
              <div className="border-t border-zinc-800 bg-zinc-950 px-4 py-3 text-xs">
                <div className="font-bold text-white">Collins Mwansa</div>
                <div className="text-zinc-400">Photoshop · Illustrator · Visuals</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Timeline */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff4d00]">
              About Me
            </span>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              <TypeRevealText text="Visual storytelling built for clarity and impact." />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-base">
              I create brand marks, promotional posters, album covers, and clean digital layouts for creators, ministries, events, and businesses.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="rounded-xl border border-orange-200 bg-white p-4 shadow-sm"
                >
                  <div className="text-xs font-black text-[#ff4d00]">{pillar.num}</div>
                  <div className="mt-1 text-sm font-semibold text-zinc-800">
                    {pillar.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900">
                Education &amp; Background
              </h3>
              <div className="mt-5 space-y-5">
                {TIMELINE.map((item) => (
                  <div
                    key={item.period}
                    className="border-l-2 border-[#ff4d00] pl-4"
                  >
                    <div className="text-xs font-bold text-[#ff4d00]">
                      {item.period}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-zinc-900">
                      {item.role}
                    </div>
                    <div className="text-xs text-zinc-600">{item.org}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Process */}
      <section id="capabilities" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff4d00]">
            Capabilities
          </span>
          <h2 className="mt-1 text-2xl font-black sm:text-3xl">
            Tools &amp; Creative Skills
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.id}
              className="flex flex-col justify-between rounded-2xl border border-orange-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-zinc-400">{cap.id}</span>
                  <span className="rounded bg-orange-100 px-2 py-0.5 text-[11px] font-extrabold text-[#ff4d00]">
                    {cap.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-extrabold text-zinc-900">
                  {cap.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-zinc-200 bg-white/90 p-5"
            >
              <div className="text-xs font-extrabold text-[#ff4d00]">{item.step}</div>
              <div className="mt-1 text-base font-bold text-zinc-900">{item.title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Portfolio */}
      <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff4d00]">
              Portfolio Showcase
            </span>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              Selected Designs
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-[#ff4d00] text-white"
                      : "border border-zinc-300 bg-white text-zinc-700 hover:border-[#ff4d00]"
                  }`}
                >
                  {cat} ({categoryCounts[cat] ?? 0})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const matchedRate = getRateItemForDesign(project);
            return (
              <div
                key={project.id}
                onClick={() => setSelectedWork(project)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  {!failedGallery[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      onError={() =>
                        setFailedGallery((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs font-bold text-zinc-500">
                      {project.title}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="uppercase tracking-wider text-[#ff4d00]">
                      {project.category}
                    </span>
                    <span className="rounded bg-orange-50 px-2 py-0.5 text-zinc-900">
                      {matchedRate.label}: {matchedRate.price}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-zinc-900">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600">{project.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Project Folders Explorer */}
      <section id="folders" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff4d00]">
                Archive &amp; Deliverables
              </span>
              <h2 className="mt-1 text-2xl font-black">
                Project Folders ({PROJECT_FOLDERS.length} folders · {totalFolderImages} files)
              </h2>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {PROJECT_FOLDERS.map((folder) => {
              const isSelected = folder.id === activeFolder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => setActiveFolderId(folder.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                    isSelected
                      ? "bg-[#ff4d00] text-white"
                      : "bg-zinc-100 text-zinc-700 hover:bg-orange-100"
                  }`}
                >
                  {folder.folderName} ({folder.files.length})
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-zinc-900">
                  {activeFolder.folderName}{" "}
                  <span className="text-xs font-semibold text-zinc-500">
                    ({activeFolder.archiveName})
                  </span>
                </h3>
                <p className="text-xs text-zinc-600">{activeFolder.summary}</p>
              </div>
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#ff4d00]">
                {activeFolder.category}
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {activeFolder.files.map((file) => {
                const fileRate = getRateItemForDesign({
                  title: file.name,
                  fileName: file.name,
                  category: activeFolder.category,
                });
                const isPdf = file.name.toLowerCase().endsWith(".pdf");

                return (
                  <div
                    key={file.id}
                    className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-3"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-100">
                        {!isPdf && !failedFolderFiles[file.id] ? (
                          <img
                            src={file.image}
                            alt={file.name}
                            onError={() =>
                              setFailedFolderFiles((prev) => ({
                                ...prev,
                                [file.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center p-2 text-center text-[11px] font-bold text-zinc-500">
                            {isPdf ? "PDF Document" : file.name}
                          </div>
                        )}
                      </div>
                      <div className="mt-2.5 text-xs font-bold text-zinc-900 break-all">
                        {file.name}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>{file.sizeKB} KB</span>
                        <span className="font-bold text-[#ff4d00]">
                          {fileRate.price}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleSelectDesignForRequest({
                          id: file.id,
                          title: file.name.replace(/\.(png|jpg|jpeg|pdf)$/i, ""),
                          fileName: file.name,
                          folderName: activeFolder.folderName,
                          category: activeFolder.category,
                          tools: "Photoshop / Illustrator",
                          subtitle: `${activeFolder.folderName} · ${file.name}`,
                        })
                      }
                      className="mt-3 w-full rounded bg-zinc-900 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#ff4d00] transition"
                    >
                      Select Design ({fileRate.price})
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Rate Card & Service Request Form */}
      <section id="request-service" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff4d00]">
            Pricing &amp; Booking
          </span>
          <h2 className="mt-1 text-2xl font-black sm:text-3xl">
            Rate Card &amp; Service Request
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            Select a design or service below—the active rate card price updates automatically.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Rate Card Column */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900">
                  Rate Card
                </h3>
                <span className="rounded-full bg-[#ff4d00] px-3 py-1 text-xs font-extrabold text-white">
                  Active: {activeRateItem.price}
                </span>
              </div>

              <div className="mt-4 divide-y divide-zinc-100">
                {RATE_CARD_ITEMS.map((item) => {
                  const isActive = item.id === activeRateItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectRateItem(item)}
                      className={`flex w-full items-center justify-between px-3 py-3 text-left text-xs transition rounded-lg ${
                        isActive
                          ? "bg-orange-50 font-extrabold text-zinc-900 ring-1 ring-[#ff4d00]"
                          : "text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      <span className="pr-3">
                        {item.label}
                        {isActive && (
                          <span className="ml-2 rounded bg-[#ff4d00] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            Selected
                          </span>
                        )}
                      </span>
                      <span
                        className={`shrink-0 text-sm font-black ${
                          isActive ? "text-[#ff4d00]" : "text-zinc-900"
                        }`}
                      >
                        {item.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Request Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleServiceSubmit}
              className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm space-y-5"
            >
              {/* Design Picker */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-zinc-800">
                    Choose Reference Design (Optional)
                  </label>
                  <button
                    type="button"
                    onClick={() => setDesignPickerOpen((prev) => !prev)}
                    className="rounded border border-[#ff4d00] px-3 py-1 text-xs font-bold text-[#ff4d00] hover:bg-[#ff4d00] hover:text-white transition"
                  >
                    {designPickerOpen ? "Close Design Picker" : "Browse Designs"}
                  </button>
                </div>

                {chosenPortfolioDesign ? (
                  <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-[#ff4d00]/40 bg-orange-50/70 p-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={chosenPortfolioDesign.image}
                        alt={chosenPortfolioDesign.title}
                        className="h-12 w-12 rounded-lg object-cover bg-white"
                      />
                      <div>
                        <div className="text-xs font-extrabold text-zinc-900">
                          {chosenPortfolioDesign.title}
                        </div>
                        <div className="text-[11px] text-zinc-600">
                          {chosenPortfolioDesign.category} · Rate:{" "}
                          <span className="font-bold text-[#ff4d00]">
                            {activeRateItem.label} ({activeRateItem.price})
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleChooseDesignInForm(null)}
                      className="text-xs font-bold text-zinc-500 hover:text-zinc-900"
                    >
                      Clear
                    </button>
                  </div>
                ) : (
                  <div className="mt-2 text-xs text-zinc-500">
                    No reference design selected. Pick a design below or choose a service directly.
                  </div>
                )}

                {designPickerOpen && (
                  <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setFormDesignCategory(cat)}
                          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                            formDesignCategory === cat
                              ? "bg-[#ff4d00] text-white"
                              : "bg-white text-zinc-700 border border-zinc-200"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="grid max-h-60 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
                      {selectableFormDesigns.map((item) => {
                        const itemRate = getRateItemForDesign(item);
                        const isPicked = item.id === formData.selectedDesignId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleChooseDesignInForm(item)}
                            className={`flex flex-col justify-between rounded-lg border p-2 text-left transition ${
                              isPicked
                                ? "border-[#ff4d00] bg-orange-50"
                                : "border-zinc-200 bg-white hover:border-[#ff4d00]"
                            }`}
                          >
                            <div className="text-[11px] font-bold text-zinc-900 line-clamp-2">
                              {item.title}
                            </div>
                            <div className="mt-1 flex items-center justify-between text-[10px]">
                              <span className="text-zinc-500">{item.category}</span>
                              <span className="font-extrabold text-[#ff4d00]">
                                {itemRate.price}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Service & Price */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-700">
                    Service Type
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleFormChange}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-xs font-semibold text-zinc-900 focus:border-[#ff4d00] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-700">
                    Rate Card Price / Budget
                  </label>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleFormChange}
                    className="mt-1.5 w-full rounded-lg border border-[#ff4d00] bg-orange-50/40 px-3 py-2.5 text-sm font-black text-[#ff4d00] focus:outline-none"
                  />
                </div>
              </div>

              {/* Client Details */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-700">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="clientName"
                    required
                    value={formData.clientName}
                    onChange={handleFormChange}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs focus:border-[#ff4d00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-700">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="clientEmail"
                    required
                    value={formData.clientEmail}
                    onChange={handleFormChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs focus:border-[#ff4d00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-700">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="clientPhone"
                    required
                    value={formData.clientPhone}
                    onChange={handleFormChange}
                    placeholder="+260..."
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs focus:border-[#ff4d00] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-700">
                  Target Deadline
                </label>
                <input
                  type="text"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleFormChange}
                  placeholder="e.g. Friday, 25 Dec"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs focus:border-[#ff4d00] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-700">
                  Project Details *
                </label>
                <textarea
                  name="projectDetails"
                  rows={4}
                  required
                  value={formData.projectDetails}
                  onChange={handleFormChange}
                  placeholder="Share text, colors, dimensions, or event details..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 px-3 py-2 text-xs focus:border-[#ff4d00] focus:outline-none"
                />
              </div>

              {submitStatus === "sent" && (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800">
                  Your request has been prepared for WhatsApp and email.
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#ff4d00] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#e04300] disabled:opacity-60 transition"
              >
                {submitting
                  ? "Sending Request..."
                  : `Send Request (${formData.budget})`}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff4d00]">
            Direct Contact
          </span>
          <h2 className="mt-1 text-2xl font-black">Get in Touch</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 p-4">
              <div className="text-[11px] font-bold uppercase text-zinc-500">Email</div>
              <div className="mt-1 text-xs font-bold text-zinc-900 break-all">
                {COLLINS_EMAIL}
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 rounded bg-zinc-100 px-3 py-1 text-[11px] font-bold text-zinc-800 hover:bg-orange-100"
              >
                {copiedEmail ? "Copied!" : "Copy Email"}
              </button>
            </div>

            {COLLINS_CONTACTS.map((c) => (
              <div key={c.waNumber} className="rounded-xl border border-zinc-200 p-4">
                <div className="text-[11px] font-bold uppercase text-zinc-500">
                  {c.label}
                </div>
                <div className="mt-1 text-sm font-extrabold text-zinc-900">
                  {c.display}
                </div>
                <a
                  href={`https://wa.me/${c.waNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block rounded bg-[#ff4d00] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#e04300]"
                >
                  Chat on WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Detail Modal */}
      {selectedWork && (
        <div
          onClick={() => setSelectedWork(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase text-[#ff4d00]">
                  {selectedWork.category} · {selectedWork.year}
                </span>
                <h3 className="mt-1 text-xl font-black text-zinc-900">
                  {selectedWork.title}
                </h3>
                <p className="text-xs font-semibold text-zinc-500">
                  {selectedWork.tools}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="rounded border border-zinc-300 px-2.5 py-1 text-xs font-bold"
              >
                Close
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl bg-zinc-100">
              <img
                src={selectedWork.image}
                alt={selectedWork.title}
                className="max-h-96 w-full object-contain"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-700">
              {selectedWork.details}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
              <div className="text-xs font-bold text-zinc-800">
                Rate Card Price:{" "}
                <span className="text-base font-black text-[#ff4d00]">
                  {getRateItemForDesign(selectedWork).price}
                </span>{" "}
                ({getRateItemForDesign(selectedWork).label})
              </div>
              <button
                type="button"
                onClick={() => handleSelectDesignForRequest(selectedWork)}
                className="rounded-lg bg-[#ff4d00] px-5 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#e04300]"
              >
                Request Similar Design
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 rounded-full bg-[#ff4d00] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg hover:bg-[#e04300]"
        >
          Top
        </button>
      )}
    </div>
     </div>
  );
  
}

export default App;