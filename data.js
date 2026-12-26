/**
 * SINGLE SOURCE OF TRUTH — Edit your portfolio details, media paths, and projects here.
 *
 * HOW TO ADD YOUR OWN IMAGES OR VIDEOS:
 * 1. Drop your image/video files into: assets/media/
 *    Example: assets/media/video-1.mp4, assets/media/video-1.jpg, assets/media/poster-1.jpg
 * 2. Paste those paths into `thumbnail`, `videoUrl`, `src`, `profileImage`, or `workspaceImage` below.
 *    When a field is "" (empty string), a clean editable placeholder frame is displayed.
 * 3. Posters are automatically numbered sequentially (Poster 1, Poster 2, ..., Poster N).
 *    Simply add another `{ src: "./assets/media/poster-9.jpg" }` item to `posters` to add Poster 9!
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Shrriyas",
    monogram: "S",
    greeting: "HEY, I'M SHRRIYAS",
    headline: "I EDIT STORIES. I CREATE VISUALS. I CAPTURE MOMENTS.",
    title: "VIDEO EDITOR • POSTER DESIGNER • PHOTOGRAPHER",
    shortDescription:
      "Turning ideas into engaging visuals through cinematic editing, creative designs and photography.",
    availability: "Available for Creative Projects",
    footerTagline: "Visual Storyteller | Video Editor | Poster Designer | Photographer",
    profileImage: "",
    profileLabel: "PROFILE PORTRAIT",
    profileHint: "Add ./assets/media/profile.jpg in data.js",
  },

  contact: {
    heading: "LET'S CREATE SOMETHING AMAZING.",
    description:
      "Have an idea, a project or a story that needs to be brought to life? Let's work together and create something memorable.",
    noteTitle: "Quick Note",
    noteBody:
      "Open to creative collaborations, video editing projects, poster commissions, and photography sessions.",
    name: "Shrriyas",
    email: "visualsbyshrriyas@gmail.com",
    instagramHandle: "shrriyas.frames",
    instagramUrl: "https://instagram.com/shrriyas.frames",
  },

  about: {
    heading: "A LITTLE ABOUT ME",
    intro:
      "Hey! I'm Shrriyas, a creative visual storyteller passionate about bringing ideas to life. I enjoy transforming raw footage into engaging stories, designing eye-catching posters and capturing moments through photography. I believe every visual has a story worth telling.",
    biography:
      "My work sits where rhythm, composition, and mood meet. Whether cutting a sequence to music, balancing bold type on a poster grid, or framing natural light through a lens, I focus on the small decisions that make people pause and feel something.",
    personalImage: "./assets/media/personal-portrait.png",
    personalImagePosition: "50% 50%",
    workspaceImage: "",
    interests: [
      {
        title: "Visual Storytelling",
        note: "Pacing, narrative flow, and turning raw clips into cohesive stories.",
      },
      {
        title: "Cinematic Aesthetics",
        note: "Light, shadow, color mood, and thoughtful framing.",
      },
      {
        title: "Editorial Typography",
        note: "Clean grids, expressive type hierarchies, and poster composition.",
      },
      {
        title: "Everyday Moments",
        note: "Street scenes, portraits, and natural details worth keeping.",
      },
    ],
    equipment: [
      {
        type: "CREATIVE HARDWARE • 01",
        label: "LAPTOP – HP OMNIBOOK X FLIP",
        role: "Primary mobile workstation for editing, poster layouts, color work, and organizing projects.",
      },
      {
        type: "CREATIVE HARDWARE • 02",
        label: "SMARTPHONE – IPHONE 17",
        role: "Everyday capture companion for handheld video footage, portraits, street photography, and on-the-go shoots.",
      },
    ],
  },

  skillsHeading: "WHAT I DO",
  skillsIntro:
    "Focused creative craft across motion, static design, and still photography — built for clarity, mood, and storytelling.",
  skills: [
    {
      index: "01",
      name: "Video Editing",
      category: "Motion",
      description: "Clean cuts, seamless pacing, audio sync, and structured storytelling from raw footage to final export.",
      accent: "cyan",
    },
    {
      index: "02",
      name: "Cinematic Editing",
      category: "Motion",
      description: "Mood-driven sequences combining rhythmic cuts, sound design, framing, and atmospheric grading.",
      accent: "amber",
    },
    {
      index: "03",
      name: "Poster Designing",
      category: "Design",
      description: "High-impact event, promotional, and artistic posters grounded in hierarchy, balance, and visual hook.",
      accent: "pink",
    },
    {
      index: "04",
      name: "Graphic Design",
      category: "Design",
      description: "Minimal visual systems, campaign visuals, and cohesive typography built for print and digital.",
      accent: "green",
    },
    {
      index: "05",
      name: "Photography",
      category: "Stills",
      description: "Thoughtful portrait, street, nature, and lifestyle captures focused on composition and light.",
      accent: "cyan",
    },
    {
      index: "06",
      name: "Color Grading",
      category: "Motion & Stills",
      description: "Consistent tones, balanced contrast, and intentional color palettes that elevate the story's mood.",
      accent: "amber",
    },
    {
      index: "07",
      name: "Motion Graphics",
      category: "Motion",
      description: "Expressive title treatments, clean kinetic typography, and subtle visual transitions.",
      accent: "pink",
    },
    {
      index: "08",
      name: "Visual Storytelling",
      category: "Direction",
      description: "Shaping an idea into a memorable sequence across video frames, static posters, or photo sets.",
      accent: "green",
    },
    {
      index: "09",
      name: "Social Media Content Creation",
      category: "Digital",
      description: "Scroll-stopping reels, short-form edits, carousels, and campaign graphics tailored for modern feeds.",
      accent: "cyan",
    },
  ],

  categories: [
    {
      id: "video-editing",
      label: "VIDEOS",
      shortLabel: "Videos",
      code: "01",
      aspect: "16 / 9",
      description: "",
      focusTags: [],
    },
    {
      id: "poster-design",
      label: "POSTER DESIGN",
      shortLabel: "Posters",
      code: "02",
      aspect: "16 / 9",
      description: "",
      focusTags: [],
    },
    {
      id: "photography",
      label: "PHOTOGRAPHY",
      shortLabel: "Photography",
      code: "03",
      aspect: "4 / 5",
      description: "",
      focusTags: [],
    },
  ],

  /**
   * VIDEO EDITING — Exactly 3 video projects (SLOT 1, SLOT 2, SLOT 3).
   * Drop your original video & thumbnail files into assets/media/ and set `videoUrl` / `thumbnail`.
   * Original reference links (kept here for easy replacement — NOT embedded):
   * - SLOT 1: https://www.instagram.com/reel/Dc8sWdcJCvw/
   * - SLOT 2: https://www.instagram.com/reel/DetoYZ8PT6V/
   * - SLOT 3: https://www.instagram.com/reel/DcoQ1Hqh_WH/
   */
  videos: [
    {
      id: "video-1",
      title: "SLOT 1",
      thumbnail: "./assets/media/home-video-1-thumb.png",
      videoUrl: "./assets/media/home-video-1.mp4",
      sourceRef: "https://www.instagram.com/reel/Dc8sWdcJCvw/",
      tone: "dark",
      accent: "#36c5f0",
    },
    {
      id: "video-2",
      title: "SLOT 2",
      thumbnail: "./assets/media/video-slot-2-thumb.png",
      videoUrl: "./assets/media/video-slot-2.mp4",
      objectPosition: "50% 38%",
      sourceRef: "https://www.instagram.com/reel/DetoYZ8PT6V/",
      tone: "espresso",
      accent: "#fea125",
    },
    {
      id: "video-3",
      title: "SLOT 3",
      thumbnail: "./assets/media/video-slot-3-thumb.png",
      videoUrl: "./assets/media/video-slot-3.mp4",
      sourceRef: "https://www.instagram.com/reel/DcoQ1Hqh_WH/",
      tone: "slate",
      accent: "#2eb67d",
    },
  ],

  /**
   * POSTER DESIGN — Exactly 2 poster designs (SLOT 1, SLOT 2).
   * Drop your original poster files into assets/media/ and set `src`.
   * Original reference links (kept here for easy replacement — NOT embedded):
   * - SLOT 1: https://www.instagram.com/p/DcQgimdoOFO/
   * - SLOT 2: https://www.instagram.com/p/Da5Loy1J8eY/
   */
  posters: [
    {
      src: "./assets/media/home-poster.jpg",
      sourceRef: "https://www.instagram.com/p/DcQgimdoOFO/",
      tone: "dark",
      accent: "#e01e5a",
    },
    {
      src: "./assets/media/poster-slot-2.jpg",
      sourceRef: "https://www.instagram.com/p/Da5Loy1J8eY/",
      tone: "slate",
      accent: "#36c5f0",
    },
  ],

  /**
   * PHOTOGRAPHY — Editable gallery items.
   */
  photography: [
    {
      id: "portrait-series-01",
      title: "SLOT 1",
      categoryId: "photography",
      category: "PHOTOGRAPHY",
      subType: "Dog Photograph",
      year: "2026",
      aspect: "4 / 3",
      tone: "dark",
      accent: "#2eb67d",
      isVideo: false,
      thumbnail: "./assets/media/home-portrait.png",
      shortDescription: "",
      fullDescription: "",
      process: [],
      tools: [],
      gallery: [],
    },
    {
      id: "street-light-01",
      title: "SLOT 2",
      categoryId: "photography",
      category: "PHOTOGRAPHY",
      subType: "Street Photography",
      year: "2026",
      aspect: "4 / 5",
      tone: "slate",
      accent: "#36c5f0",
      isVideo: false,
      thumbnail: "./assets/media/photo-slot-2.jpg",
      shortDescription: "",
      fullDescription: "",
      process: [],
      tools: [],
      gallery: [],
    },
    {
      id: "creative-compositions-01",
      title: "SLOT 3",
      categoryId: "photography",
      category: "PHOTOGRAPHY",
      subType: "Street Photography",
      year: "2026",
      aspect: "9 / 16",
      tone: "espresso",
      accent: "#fea125",
      isVideo: false,
      thumbnail: "./assets/media/photo-slot-3.jpg",
      shortDescription: "",
      fullDescription: "",
      process: [],
      tools: [],
      gallery: [],
    },
  ],
};

// Build unified lookup list for project.html while keeping posters strictly numbered
window.PORTFOLIO_DATA.getAllWorks = function () {
  const videoItems = this.videos.map((v, i) => ({
    id: v.id || `video-${i + 1}`,
    title: v.title || `SLOT ${i + 1}`,
    categoryId: "video-editing",
    category: "VIDEO EDITING",
    subType: "",
    year: "",
    aspect: "16 / 9",
    tone: v.tone || "dark",
    accent: v.accent || "#36c5f0",
    isVideo: true,
    thumbnail: v.thumbnail || "",
    videoUrl: v.videoUrl || "",
    shortDescription: "",
    fullDescription: "",
    process: [],
    tools: [],
    gallery: [],
  }));

  const posterItems = this.posters.map((p, i) => ({
    id: `poster-${i + 1}`,
    title: `SLOT ${i + 1}`,
    categoryId: "poster-design",
    category: "POSTER DESIGN",
    subType: "",
    year: "",
    aspect: "16 / 9",
    tone: p.tone || "dark",
    accent: p.accent || "#e01e5a",
    isVideo: false,
    thumbnail: p.src || "",
    shortDescription: "",
    fullDescription: "",
    process: [],
    tools: [],
    gallery: [],
  }));

  return [...videoItems, ...posterItems, ...this.photography];
};
