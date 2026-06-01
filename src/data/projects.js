// ============================================================
//  PROJECTS DATA FILE
//  ============================================================
//  THIS IS THE MOST IMPORTANT FILE FOR ADDING NEW CONTENT.
//
//  Every project, photo series, video, or ministry material
//  you want to display on your portfolio lives here.
//
//  HOW TO ADD A NEW PROJECT:
//  1. Copy one of the existing objects below
//  2. Paste it at the end of the array (before the closing ] )
//  3. Update all the fields with your new project's info
//  4. Add your image/video file to the public/media/ folder
//  5. Save — your portfolio updates automatically!
//
//  CATEGORY OPTIONS (used for filtering):
//    "photo"      — Photography work
//    "video"      — Videography / reels / streams
//    "ministry"   — Biblical education / sermon materials
//    "design"     — Graphic design / visual media
//    "av"         — AV production / technical setups
//
//  MEDIA TYPES:
//    "image"      — Shows a photo (put file in public/media/)
//    "video"      — Embeds a video (YouTube or local file)
//    "pdf"        — Links to a PDF (put file in public/media/)
//    "slides"     — Links to a presentation file
// ============================================================

export const projects = [

  // --- PHOTOGRAPHY ---
  {
    id: 1,
    title: "Light & Stillness",
    category: "photo",
    mediaType: "image",
    // For local images: put your file in public/media/ and write "/media/your-file.jpg"
    // For placeholder: use a URL like below until you have your own images ready
    thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "A collection exploring natural light and contemplative stillness in landscape photography.",
    tags: ["Landscape", "Natural Light", "Sony a7III"],
    featured: true,
    // year: "2024",
    // link: "https://your-gallery-link.com",   // optional external link
  },
  {
    id: 2,
    title: "Faces of Faith",
    category: "photo",
    mediaType: "image",
    thumbnail: "https://images.unsplash.com/photo-1531685250784-7569952593d2?w=800&q=80",
    description: "Portraits taken during congregational gatherings — capturing expression, community, and presence.",
    tags: ["Portrait", "Documentary", "Community"],
    featured: false,
  },

  // --- VIDEOGRAPHY ---
  {
    id: 3,
    title: "Youth Service Recap",
    category: "video",
    mediaType: "video",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
    description: "Highlight mashup from the 'Ruega y Clama / Plead and Cry Out' youth service. Edited in DaVinci Resolve.",
    tags: ["DaVinci Resolve", "Highlight Reel", "Youth Ministry"],
    featured: true,
    // videoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID",  // paste YouTube embed URL here
    // localVideo: "/media/youth-service-recap.mp4",            // OR use a local file
  },
  {
    id: 4,
    title: "Multi-Camera Live Stream",
    category: "av",
    mediaType: "video",
    thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
    description: "3-camera Sony a7III production setup with ATEM Mini Pro ISO, streaming simultaneously to YouTube and Facebook.",
    tags: ["ATEM Mini", "OBS", "Live Production", "Sony a7III"],
    featured: true,
  },

  // --- MINISTRY / BIBLICAL EDUCATION ---
  {
    id: 5,
    title: "Exodus & the Tabernacle",
    category: "ministry",
    mediaType: "image",
    thumbnail: "https://images.unsplash.com/photo-1519791883288-dc8bd696e667?w=800&q=80",
    description: "Scripture study presentation covering Exodus 25–40, exploring typological connections between the Tabernacle and Yahshua.",
    tags: ["Exodus", "Tabernacle", "Hebrew Study", "PowerPoint"],
    featured: true,
    // pdfUrl: "/media/exodus-tabernacle-study.pdf",  // link to your actual file
  },
  {
    id: 6,
    title: "Bezalel's Calling — Exodus 31–32",
    category: "ministry",
    mediaType: "image",
    thumbnail: "https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=800&q=80",
    description: "A deep-dive into the calling of Bezalel son of Uri, exploring the Hebrew word רוּחַ (Ruach) and its implications for Spirit-filled creative work.",
    tags: ["Exodus 31", "Hebrew", "Ruach", "Craft & Calling"],
    featured: false,
  },
  {
    id: 7,
    title: "1 Kings — Temple Study Series",
    category: "ministry",
    mediaType: "image",
    thumbnail: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&q=80",
    description: "Multi-session presentation series on Solomon's Temple in 1 Kings, with structural parallels to the Mosaic Tabernacle.",
    tags: ["1 Kings", "Solomon", "Temple", "Typology"],
    featured: false,
  },

  // --- GRAPHIC DESIGN ---
  {
    id: 8,
    title: "Ministry Graphics & Visuals",
    category: "design",
    mediaType: "image",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    description: "Sermon graphics, event flyers, and visual media created for congregational use — blending scriptural themes with intentional design.",
    tags: ["Graphic Design", "Ministry", "Visual Media"],
    featured: true,
  },
  {
    id: 9,
    title: "Voice in the Wilderness",
    category: "ministry",
    mediaType: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=iBRsUbKewyo",
    thumbnail: "https://img.youtube.com/vi/iBRsUbKewyo/maxresdefault.jpg",
    description: "An immersive, cinematic capture of raw outdoor proclamation — capturing the acoustic resonance of scriptural truth declared under the open sky.",
    tags: ["Outdoor Preaching", "Scriptural Proclamation", "Documentary Video", "Sony a7III"],
    featured: true,
  },

];

// ============================================================
//  CATEGORY LABELS
//  These control the text shown on the filter buttons.
//  Add a new entry here whenever you add a new category above.
// ============================================================
export const categories = [
  { id: "all",     label: "All Work" },
  { id: "photo",   label: "Photography" },
  { id: "video",   label: "Videography" },
  { id: "ministry",label: "Ministry" },
  { id: "design",  label: "Design" },
  { id: "av",      label: "AV Production" },
];
