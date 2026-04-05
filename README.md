# Uttam Kumar — 3D Portfolio (React + Three.js)

A production-grade 3D portfolio built with **React 18 + Vite + Three.js**.

## ✨ Features
- 🌌 **Interactive 3D icosahedron** with orbiting spheres, dynamic lighting, and particle cloud (Three.js)
- 🌠 **Animated star field** background reacting to mouse movement
- 🖱️ **Custom cursor** with magnetic lag effect
- 🎞️ **Scroll-reveal animations** on all sections
- 📱 **Fully responsive** — mobile, tablet, desktop
- 🎨 **Space-dark aesthetic** with neon cyan/orange/purple palette
- ⚡ **Vite** for blazing fast dev & builds

## 📁 Project Structure
```
uttam-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BackgroundCanvas.jsx   ← Three.js star field
│   │   ├── Hero3D.jsx             ← Interactive 3D sphere
│   │   ├── Cursor.jsx             ← Custom cursor
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ContactSection.jsx
│   │   └── Footer.jsx
│   ├── hooks/
│   │   ├── useCursor.js           ← Cursor logic
│   │   └── useReveal.js           ← Intersection Observer animations
│   ├── data/
│   │   └── portfolio.js           ← All your info (edit this!)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
├── netlify.toml
└── vercel.json
```

---

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

---

## 🌐 Deploy to Netlify (Free — Recommended)

### Option A: Drag & Drop (Fastest)
```bash
npm run build      # generates /dist folder
```
Then go to **[netlify.com](https://netlify.com)** → "Add new site" → "Deploy manually" → drag the `dist/` folder.

### Option B: GitHub + Netlify (Auto-deploy on push)
1. Push this project to a GitHub repo
2. Go to netlify.com → "Add new site" → "Import from Git"
3. Select your repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click **Deploy** — done! Every `git push` auto-deploys.

---

## ▲ Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo at **[vercel.com](https://vercel.com)** for auto-deploy.

---

## 📄 Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run build
npm run deploy
```

---

## ✏️ Customizing Your Info

All your personal info, skills, experience, and projects live in **one file**:

```
src/data/portfolio.js
```

Just edit the arrays and objects there — no need to touch component files.

---

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI Framework |
| Vite 5 | Build tool & dev server |
| Three.js | 3D graphics & animations |
| CSS Variables | Design system & theming |
| Intersection Observer | Scroll-reveal animations |
| Google Fonts (Syne + Space Mono) | Typography |
