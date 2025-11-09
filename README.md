# al Mare — Luxury Italian by the Sea (Starter Site)

This is a clean HTML/CSS/JS starter you can open directly in **VS Code** on your MacBook Pro.

## Quick start (no backend)
1) Download this folder (or the ZIP) and open it in **VS Code**.
2) Install the VS Code extension **Live Server** (by Ritwick Dey).
3) Right‑click `index.html` → **Open with Live Server**.
4) Edit the content in:  
   - `data/menu.json` (your menu & prices — no PDF on site)  
   - `index.html` (headings + About text)  
   - Add your photos to `assets/images/` and update the `data/images.json` (optional).

## Where to add your photos
- Put hero image as `assets/images/hero.jpg` (or .png/.webp).
- Gallery shots into `assets/images/gallery/` (create this folder). The site will automatically read file names from `data/images.json`.
- Replace placeholders throughout sections by updating images JSON or inline `src` attributes.

## Structure
al-mare/
  index.html
  /css/
    theme.css        ← colors, fonts, layout
    components.css   ← cards, buttons, utilities
  /js/
    main.js          ← interactions (menu rendering, smooth scroll)
  /data/
    menu.json        ← your entire menu as JSON
    images.json      ← (optional) hero & gallery image file names
  /assets/
    /images/         ← drop your actual images here

## Deploy (later)
- Drag & drop this folder into Netlify (free) or push to GitHub → Deploy with Vercel.
