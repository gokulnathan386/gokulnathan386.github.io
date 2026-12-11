# Gokulnathan Elumalai — Developer Portfolio

A responsive, production-ready portfolio built with plain **HTML5, CSS3, and vanilla JavaScript** (no build step, no dependencies). Design system: a Linear / Vercel / Raycast-inspired dark-first engineering aesthetic with a toggleable light mode.

## Files

- `index.html` — page structure and content
- `styles.css` — design tokens, theming (dark/light), bento grids, and responsive breakpoints
- `script.js` — theme toggle, mobile nav, project data, filters, modal, copy-to-clipboard, contact form (Web3Forms + mailto fallback)
- `.claude/launch.json` — local preview config (not needed for deployment)

## Before you publish — replace these placeholders

1. **Resume link** — already wired up: `resume.pdf` sits alongside
   `index.html`, and both the nav "Resume" button and the hero "Download
   Resume" button link to `./resume.pdf`. To update it, just replace
   `resume.pdf` with a newer version (keep the same filename), or swap the
   `href="./resume.pdf"` in `index.html` for a hosted link (GitHub raw URL,
   Google Drive share link, etc.) if you'd rather not commit the PDF to the
   repo.
2. **LinkedIn / GitHub links** — already filled in from your details:
   - LinkedIn: `https://www.linkedin.com/in/gokulnathan-elumalai-46095a1a3`
   - GitHub: `https://github.com/gokulnathan386`
   Update them in `index.html` if they ever change (search for `linkedin.com`
   and `github.com`).
3. **Contact form** — already wired to [Web3Forms](https://web3forms.com)
   (free, no account needed), with a graceful `mailto:` fallback:
   1. Go to [web3forms.com](https://web3forms.com) and enter your email
      (`gokulnathanelumalai@gmail.com`) to get a free access key — no signup
      or password required, the key is emailed to you instantly.
   2. In `index.html`, find the contact form and replace
      `WEB3FORMS_ACCESS_KEY_PLACEHOLDER` with that key:
      ```html
      <input type="hidden" name="access_key" value="YOUR-KEY-HERE">
      ```
   3. That's it — submissions will arrive by email at the address you
      registered the key with. **Until you add the key**, submitting the
      form opens the visitor's own email client with a pre-filled
      `mailto:` draft to `gokulnathanelumalai@gmail.com` — so no message is
      ever lost, even before the form is fully activated.

## Run locally

No build tools required. Any of the following works:

```powershell
# Option 1: Python's built-in server
python -m http.server 4173
```

```powershell
# Option 2: Node's npx serve
npx serve .
```

Then open `http://localhost:4173` (or whatever port is printed).

> Opening `index.html` directly via `file://` also mostly works, but some
> browsers block module/script loading or clipboard APIs from `file://`
> origins — a local server is recommended for full functionality
> (copy-to-clipboard, smooth-scroll anchors).

## Deploy for free

### Option A — GitHub Pages

1. Create a new GitHub repository (e.g. `portfolio`).
2. Push this folder's contents to the repo's `main` branch:
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`.
5. Save. Your site will be live at
   `https://<your-username>.github.io/portfolio/` within a minute or two.

### Option B — Vercel

1. Push the folder to a GitHub repository (same as steps 1–2 above).
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click
   **Add New → Project**.
3. Import the repository. Vercel auto-detects it as a static site — no
   build command or output directory is needed (leave them blank/default).
4. Click **Deploy**. You'll get a live URL like
   `https://portfolio-<hash>.vercel.app`, with the option to add a custom
   domain afterward.

### Option C — Drag-and-drop (fastest, no git required)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the whole `portfolio-profile` folder onto the page.
3. Netlify instantly hosts it and gives you a live URL.

## Customizing

- **Colors / theme**: all colors are CSS custom properties at the top of
  `styles.css` under `:root` (dark) and `[data-theme="light"]` (light) —
  change them there to re-theme the whole site.
- **Content**: skills, experience, projects, and education are all defined
  as plain JS arrays/objects at the top of `script.js` (`SKILLS`,
  `EXPERIENCE`, `PROJECTS`, `EDUCATION`) — edit the data there and the page
  re-renders automatically; no HTML editing required for content changes.
- **Project filter categories**: each project object has a `category`
  array (`kmp`, `drone`, `fintech`, `consumer`, mapped to display labels in
  `CATEGORY_LABELS`); add/remove tags there to change which filter tab a
  project appears under.
- **Fonts**: Plus Jakarta Sans (headings), Inter (body copy), and
  JetBrains Mono (tags, protocol pills, timeline dates) are loaded from
  Google Fonts in `index.html`'s `<head>`.
