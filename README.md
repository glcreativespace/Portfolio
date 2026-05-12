# Geo — Portfolio Website

A warm, editorial-style personal portfolio built with **React + Vite**.
Designed to showcase photography, videography, ministry materials, and graphic design work.

---

## 🚀 Getting Started (First-Time Setup)

You only need to do this once. Open a terminal, navigate to this folder, and run:

```bash
# 1. Install dependencies (downloads React, Vite, etc.)
npm install

# 2. Start the local development server
npm run dev
```

Then open your browser and go to: **http://localhost:5173**

Every time you save a file in VS Code, the browser will instantly reload with your changes.

---

## 📁 Project Structure — What Each File Does

```
portfolio/
│
├── index.html                  ← Page title, Google Fonts link
│
├── src/
│   ├── main.jsx                ← App entry point (don't edit this)
│   ├── App.jsx                 ← Assembles all sections in order
│   │
│   ├── data/
│   │   ├── projects.js         ★ ADD YOUR PROJECTS HERE ★
│   │   └── about.js            ★ EDIT YOUR BIO & CONTACT INFO HERE ★
│   │
│   ├── components/
│   │   ├── Navbar.jsx / .css   ← Top navigation bar
│   │   ├── Hero.jsx / .css     ← Full-screen opening with your name
│   │   ├── WorkSection.jsx / .css  ← Portfolio grid + filter tabs
│   │   ├── ProjectCard.jsx / .css  ← Individual project tile
│   │   ├── AboutSection.jsx / .css ← Bio + skills
│   │   └── ContactSection.jsx / .css ← Links + footer
│   │
│   └── styles/
│       └── global.css          ← Colors, fonts, spacing — site-wide theme
│
└── public/
    └── media/                  ← PUT YOUR IMAGES, VIDEOS, PDFs HERE
```

---

## ✏️ How to Add a New Project

This is the most common thing you'll do. Open `src/data/projects.js` and copy-paste this template into the `projects` array:

```js
{
  id: 9,                             // ← Use the next number in sequence
  title: "My New Project",
  category: "photo",                 // photo | video | ministry | design | av
  mediaType: "image",                // image | video | pdf
  thumbnail: "/media/my-photo.jpg",  // Put the file in public/media/ first
  description: "A short description of what this project is about.",
  tags: ["Tag One", "Tag Two"],
  featured: false,                   // Set to true to show the Featured badge
},
```

Then drop your image/video file into the `public/media/` folder and you're done.

---

## 🎨 How to Change Colors or Fonts

Open `src/styles/global.css`. At the very top is a `:root {}` block with CSS variables.
Every color used across the entire site comes from here. Change a value once, it updates everywhere.

```css
:root {
  --color-accent: #c8956c;     /* ← Change this to change the main terracotta accent */
  --color-bg:     #0f0d0b;     /* ← Page background */
  --font-display: 'Cormorant Garamond', serif;  /* ← Heading font */
  --font-body:    'Jost', sans-serif;           /* ← Body text font */
}
```

To use a different Google Font, find one at fonts.google.com, then update both the `<link>` in `index.html` and the `--font-*` variables here.

---

## 🖼️ Embedding a YouTube Video

In `projects.js`, add a `videoUrl` field to any project with `mediaType: "video"`:

```js
videoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID",
```

To get the embed URL from YouTube: open the video → Share → Embed → copy the `src="..."` value.

---

## 🔗 Adding Social / Contact Links

Open `src/data/about.js` and fill in your links under `contact: {}`:

```js
contact: {
  email:     "geo@youremail.com",
  instagram: "https://instagram.com/yourhandle",
  youtube:   "https://youtube.com/@yourchannel",
  // Set to null to hide any you don't use
},
```

---

## 📦 Building for Deployment (Publishing Your Site)

When you're ready to put your site live, run:

```bash
npm run build
```

This creates a `dist/` folder with all your optimized files.
You can upload that folder to any host — **Netlify** (free), **Vercel** (free), or GitHub Pages.
Netlify is the easiest: just drag and drop your `dist/` folder at netlify.com/drop.

---

## 💡 Tips for Future Additions

- **New page (e.g. a full gallery page):** Create a new `.jsx` file in `components/`, add the route in `App.jsx`, and install `react-router-dom` if you want proper URL routing.
- **New animation/effect from ReactBits:** Copy the component code into a new file in `src/components/`, import it wherever you want it, and paste in any CSS it needs.
- **Lightbox for full-size images:** A good free option is `yet-another-react-lightbox` — run `npm install yet-another-react-lightbox` and add it to `ProjectCard.jsx`.
- **Video embeds in a modal:** Install `react-player` (`npm install react-player`) and open a modal overlay when a video card is clicked.
