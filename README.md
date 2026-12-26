# Your UI/UX Portfolio — Editing Guide

```
portfolio/
├── index.html    ← page structure (rarely touch)
├── content.js    ← ✏️ ALL your text, projects & links — edit this
├── styles.css    ← colors & fonts
├── script.js     ← logic (don't need to touch)
└── assets/       ← your photo, project images, CV
```

**Preview:** double-click `index.html`. After each edit, save and refresh the browser.

## 1. About me
Open `content.js`, section **2. ABOUT ME**:
```js
about: [
  "First paragraph…",
  "Second paragraph…"      // add or remove paragraphs freely
],
skills: ["Figma", "Design Systems", ...]   // also shown in the scrolling strip
```
Your name, title, location, photo and headline are in section **1. BASIC INFO**.
Put your photo at `assets/profile.jpg`. Set `openToWork: false` to hide the green badge.
Experience is in section **3**. You can add `logo: "assets/company.png"` to any entry.

## 2. Social media links
Section **5. SOCIAL LINKS**:
```js
{ icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/YOU/" },
```
- Change `url` to your profile.
- Delete a line to remove a network, or copy a line to add one.
- Available icons: `linkedin, dribbble, behance, instagram, x, github, medium, website, email`.
- Also update `email:` in section 1. It's the big link in the Contact section.

## 3. Projects
Section **4. PROJECTS**. Each project is one `{ … }` block:
```js
{
  title: "Fintech Wallet App",
  category: "Mobile App",          // creates a filter button automatically
  year: "2025",
  description: "One line about the impact.",
  tags: ["UX Research", "Mobile"],
  image: "assets/fintech.jpg",     // leave "" for a colored placeholder
  color: "#7C5CFF",                // placeholder color
  link: "https://www.behance.net/gallery/…"   // case study link
},
```
- **Add a project:** copy a whole block, paste it, and edit it. Keep the comma between blocks.
- **Order:** the order in the file is the order on the page.
- **Images:** use a 4:3 ratio, about 1600×1200, JPG or WebP under 400 KB.

### Showing an HTML presentation for a project
1. Copy the HTML file into the `projects/` folder, e.g. `projects/fintech.html`.
2. In that project's block, add `presentation: "projects/fintech.html",`
3. Clicking the card now opens the presentation full screen inside your portfolio.
   - ← / → buttons move between projects, and Esc closes the viewer.
   - "Open in new tab" opens the presentation on its own.
4. Images the presentation uses must come along. If it loads `images/slide1.png`, copy that `images` folder into `projects/` too.

## 4. Change the brand color
In `styles.css`, edit `--accent` under `:root` for dark mode and under `[data-theme="light"]` for light mode.

## 5. Put it online (free)
- **Netlify Drop:** go to app.netlify.com/drop and drag the `portfolio` folder onto it. You get a live link right away.
- **Vercel / GitHub Pages:** push the folder to a GitHub repo, then import it.
- After that, submit your link to bestportfolio.in.

**Tip:** if the page goes blank after an edit, you probably broke `content.js`. Look for a missing comma or quote. Press F12 → Console to see the line number.
