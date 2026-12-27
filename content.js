/* =========================================================
   ✏️  EDIT THIS FILE ONLY — all your portfolio content lives here.
   Save, then refresh index.html in your browser.
   ========================================================= */

const PORTFOLIO = {

  /* ---------- 1. BASIC INFO (hero section) ---------- */
  name: "Asmaa Zaki",
  role: "Senior UI/UX Designer",
  location: "Alexandria, Egypt",
  experienceYears: "5+ years experience",
  status: "Currently designing at ElRaeda",  // badge above your name ("" hides it)
  photo: "assets/profile.jpg",              // put your photo in /assets ("" = initials)
  email: "asmaamohamedzaki631@gmail.com",
  cvLink: "assets/Asmaaa Mohamed Zaki - Resume 2026.pdf",   // file must be inside portfolio/assets ("" hides the CV button)
  headline: "I design solutions that bridge the gap between user needs and business goals.I specialize in transforming complex business challenges into seamless, intuitive, and visually captivating experiences.",

  /* ---------- 2. ABOUT ME ---------- */
  about: [
    "I am a Product & UI/UX Designer with 5+ years of experience crafting impactful web and mobile experiences across the Egyptian and Gulf markets. My work spans diverse industries including Fintech, E-commerce, Volunteering, and EdTech—specializing in scalable LMS platforms, Moodle-compatible interfaces, and gamified user experiences. Combining strategic UX research, robust design systems, and a business-driven mindset, I turn complex user journeys into intuitive, high-converting digital products that solve real problems and drive measurable growth."
  ],
  skills: ["Product Design", "UX Research", "Design Systems", "Prototyping", "Figma", "Motion", "RTL / Arabic UI"],

  /* ---------- 3. EXPERIENCE (newest first) ---------- */
  experience: [
    { company: "ElRaeda for digital transformation ",   title: "UI/UX Designer",             period: "2023 — Present" },
    { company: "Pioneers", title: "UI/UX designer",        period: "2022 — 2023" },
    { company: "Ebers",   title: "UI Designer", period: "2022 — 2022" },
    { company: "Information Technology Institute",   title: " UI/UX Instructor ",   period: "2022-2022" }
  ],

  /* ---------- 4. PROJECTS ----------
     image:        path in /assets (e.g. "assets/project-1.jpg"), or "" for a gradient cover
     imagePosition: optional — which part of the cover stays visible when cropped
                   ("center", "right center", "center top", "70% center" …)
     presentation: your HTML presentation in /projects (e.g. "projects/fintech.html")
                   → clicking the card opens it in a full-screen viewer
     link:         used only when there is no presentation (Behance / Dribbble / Figma URL)
     color:        optional cover color; leave it out to use your brand gradient               */
  /* coverTitle: big text shown on the card cover when there is no image (Arabic works) */
  projects: [
    {
      title: "Seen: Learning Arabic Through Play",
      coverTitle: "العربية مع سين",
      category: "EdTech",
      year: "",
      description: "An Arabic learning experience for children built on stories they watch, read and play with.",
      tags: ["Gamification", "Kids", "RTL"],
      image: "assets/سين.jpeg",
      imagePosition: "65% center",
      presentation: "projects/Seen_Arabic_Case_Study_optimized.html"
    },
    {
      title: "Volunteering Impact Platform",
      coverTitle: "منصة قياس أثر التطوع",
      category: "Volunteering",
      year: "",
      description: "A platform for measuring the impact of volunteering work, presented as a video walkthrough.",
      tags: ["Dashboard", "RTL", "Video"],
      image: "assets/تطوع.jpeg",
      imagePosition: "center top",
      presentation: "projects/Platform_Presentation.html"
    },
    {
      title: "Red Sea Tech & Innovation Summit 2027",
      coverTitle: "قمة البحر الأحمر للتقنية والابتكار",
      category: "Website",
      year: "",
      description: "A bilingual conference website for a Jeddah tech summit, designed around visitors deciding whether the event is worth the trip.",
      tags: ["Event Website", "Arabic & English", "Saudi Identity"],
      image: "assets/بحر.jpeg",
      imagePosition: "65% center",
      presentation: "projects/RSTIS-2027-Asmaa-Zaki.html"
    },
    {
      title: "Generation Information with AI",
      coverTitle: "Turning volunteering data into foresight",
      category: "AI & Data",
      year: "2025",
      description: "A web platform that reads volunteering data and helps its team explain the past, estimate the future and act on both.",
      tags: ["AI", "Data Viz", "English & Arabic"],
      image: "assets/ai.jpeg",
      presentation: "projects/Generative AI.html"
    },
    {
      title: "Ta'allam: Designing for Saudi Users",
      coverTitle: "تعلّم: تصميم للبيئة السعودية",
      category: "Website",
      year: "",
      description: "The main website of the Ta'allam platform, with design decisions built around Saudi donors, students and partners.",
      tags: ["Non-profit", "RTL", "Prototype"],
      image: "assets/دعم.jpeg",
      imagePosition: "right center",
      presentation: "projects/تعلّم تصميم للبيئة السعودية.html"
    },
    {
      title: "Volunteer Achievements for Hajj",
      coverTitle: "منصة منجزات العمل التطوعي في خدمة ضيوف الرحمن",
      category: "Volunteering",
      year: "",
      description: "An operations-room platform and interactive prototype that tracks the work of volunteers serving pilgrims.",
      tags: ["Dashboard", "Operations", "Prototype"],
      image: "assets/غرفة عمليات الحجاج.jpeg",
      presentation: "projects/منصة منجزات العمل التطوعي في خدمة ضيوف الرحمن.html"
    },
    {
      title: "Chic Hijab",
      coverTitle: "Chic Hijab: UX/UI Case Study",
      category: "Mobile App",
      year: "",
      description: "A mobile shopping app for modest fashion: browse by category, discover new collections and shop deals.",
      tags: ["E-commerce", "Mobile", "Fashion"],
      image: "assets/حجاب.jpeg",
      imagePosition: "70% center",
      presentation: "projects/chic-hijab-case-study.html"
    }
  ],

  /* ---------- 5. SOCIAL LINKS ----------
     Supported icons: linkedin, dribbble, behance, instagram, x, github, medium, website, email
     Delete a line to hide it, or add a new one.                                          */
  socials: [
    { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/asmaazaki" },
    { icon: "behance",  label: "Behance",  url: "https://www.behance.net/asmaazaki1" },
    { icon: "email",    label: "Email",    url: "mailto:asmaamohamedzaki631@gmail.com" }
  ]
};
