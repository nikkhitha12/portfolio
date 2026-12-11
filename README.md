# Nikhitha Sudhagani — Developer Portfolio

A single-page portfolio built with **React + Vite** and plain modern CSS (no UI library).
Dark navy theme with electric-blue/purple accents, fully responsive (desktop → mobile), accessible, and ready to deploy on **Vercel**.

## Project structure

```
nikhitha-portfolio/
├── index.html                 ← page title, SEO & social meta tags
├── vercel.json                ← Vercel build settings
├── package.json
├── public/
│   ├── nikhitha.jpg           ← profile photo (replace to update)
│   ├── favicon.svg
│   └── resume.pdf             ← (add this yourself — see below)
└── src/
    ├── data/portfolio.js      ← ★ ALL CONTENT LIVES HERE ★
    ├── components/            ← Navbar, Hero, About, Skills, Projects,
    │                            ProjectCard, Education, Certifications,
    │                            Contact, Footer, Icons, Placeholder…
    ├── App.jsx                ← page layout + nav links
    ├── main.jsx
    └── index.css              ← design tokens, styles, breakpoints
```

## Updating content (no coding needed)

Open **`src/data/portfolio.js`** and edit the values:

| What | Where in `portfolio.js` |
|---|---|
| Email, LinkedIn, resume | `profile.email`, `profile.linkedin`, `profile.resume` |
| Add a skill | add a string to a `skills: [...]` list in `skillGroups` |
| Add a skill category | add an object to `skillGroups` (icons: `code`, `server`, `database`, `brain`, `layers`, `cloud`, `wrench`) |
| Add / edit a project | add an object to `projects` (`github` / `demo` optional) |
| Certifications | replace the placeholder objects in `certifications` and remove `placeholder: true` |

**How placeholders work:** any link left as `''` (and any certification marked `placeholder: true`) is **hidden on the live site**, so recruiters never see a broken link. While running `npm run dev` they appear as yellow dashed "✎" hints so you remember to fill them in. The Certifications section and its nav link appear automatically once you add a real certification.

### Add your resume
1. Save your resume as `public/resume.pdf`.
2. In `src/data/portfolio.js` set `resume: '/resume.pdf'`.
The **Download Resume** button then appears in the hero.

### Change the photo
Replace `public/nikhitha.jpg` with a new image of the same name (portrait orientation, ~800px wide, under 300 KB is ideal).

## Run locally (Windows PowerShell)

Requires [Node.js](https://nodejs.org) 18 or newer.

```powershell
cd nikhitha-portfolio
npm install
npm run dev
```
Open http://localhost:5173.

Production build check:
```powershell
npm run build
npm run preview
```

## Deploy: GitHub → Vercel

### 1. Create the GitHub repository
1. Sign in at https://github.com (account **nikkhitha12**).
2. Click **+** (top right) → **New repository**.
3. Name it e.g. `portfolio`, set it **Public**, and **do not** add a README, .gitignore or license (this project already has them).
4. Click **Create repository**.

### 2. Push the code
Install [Git for Windows](https://git-scm.com/download/win) if you don't have it. Then, in PowerShell inside the unzipped folder:

```powershell
cd nikhitha-portfolio
git init
git config user.name "Your Name"
git config user.email "you@example.com"   # the email on YOUR GitHub account
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/nikkhitha12/portfolio.git
git push -u origin main
```
When Git asks you to sign in, a browser window opens. Make sure you sign in to **your own** GitHub account.

> On a shared computer: if Git pushes as someone else, open **Windows Credential Manager → Windows Credentials**, remove the `git:https://github.com` entry, and push again to be asked to sign in fresh.

### 3. Deploy on Vercel
1. Go to https://vercel.com and choose **Continue with GitHub**.
2. Click **Add New… → Project**, find `portfolio` and click **Import**.
3. Vercel detects **Vite** automatically. Confirm:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click **Deploy**. After ~1 minute you get a URL like `https://portfolio-xxxx.vercel.app`.
5. Optional nicer URL: **Project → Settings → Domains** → edit the `.vercel.app` domain (e.g. `nikhitha-sudhagani.vercel.app`) if it's available.

### Updating the live site later
Every push to `main` redeploys automatically:
```powershell
git add .
git commit -m "Add new project"
git push
```

## Tech
React 18 · Vite 6 · CSS (custom properties, grid, `clamp()`), inline SVG icons · Google Fonts (Space Grotesk, Inter, JetBrains Mono).
