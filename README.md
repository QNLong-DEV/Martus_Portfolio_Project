# Martus Portfolio

Personal portfolio website of **Quách Ngọc Long**, a final-year Software Engineering student at IUH building full-stack web apps with ReactJS and Java Spring Boot.

🔗 **Live demo:** https://qnlong-dev.github.io/Martus_Portfolio_Project/

<p align="center">
  <a href="https://qnlong-dev.github.io/Martus_Portfolio_Project/">
    <img src="docs/screenshots/hero.webp" alt="Portfolio home page" width="100%" />
  </a>
</p>

<!-- ## Screenshots

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/about.webp" alt="About me section" /><br />
      <sub><b>About me</b> – story, quick facts &amp; soft skills</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/projects.webp" alt="Projects section" /><br />
      <sub><b>Projects</b> – parallax tilt cards with role, stack &amp; links</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/skills.webp" alt="Skills and education section" /><br />
      <sub><b>Skills &amp; Education</b> – timeline layout</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/contact.webp" alt="Contact section" /><br />
      <sub><b>Contact</b> – form with custom validation</sub>
    </td>
  </tr>
</table> -->

<!-- <details>
  <summary><b>📱 Mobile view</b></summary>
  <p align="center">
    <img src="docs/screenshots/mobile.webp" alt="Mobile view" width="320" />
  </p>
</details> -->

## Features

- Single-page layout with smooth scrolling and active-section highlighting in the navbar
- Typing animation, parallax tilt project cards and scroll-reveal effects
- Profile sidebar drawer (close with `Esc` or by clicking outside)
- Contact form with themed inline validation (Formspree, or falls back to `mailto:`)
- Downloadable CV and automatic deployment to GitHub Pages via GitHub Actions
- Fully responsive, with a mobile hamburger menu
- Accessibility: semantic HTML, keyboard focus styles, skip link, respects `prefers-reduced-motion`
- SEO and Open Graph meta tags

## Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- Plain CSS with custom properties (no UI framework)
- [react-icons](https://react-icons.github.io/react-icons/), [react-type-animation](https://www.npmjs.com/package/react-type-animation), [react-parallax-tilt](https://www.npmjs.com/package/react-parallax-tilt)

## Getting started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Deployment

The site deploys automatically to **GitHub Pages** on every push to `main` (see [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).
The base path is set in `vite.config.js` (`base: "/Martus_Portfolio_Project/"`). Change it if the repository is renamed.

## Updating content

All content lives in `src/data/`, so you don't need to touch the components:

| File | What it contains |
|---|---|
| `src/data/profile.js` | Name, role, email, social links, summary, "open to work" badge, education, certificates, languages, CV path, Formspree ID |
| `src/data/about.js` | "About me" story, quick facts and soft skills |
| `src/data/experience.js` | Internships / jobs / team projects (section hides itself when empty) |
| `src/data/skills.js` | Skill icons (sidebar + intro) and grouped technical skills |
| `src/data/projects.js` | Project cards: image, description, features, tech stack, links |

- **CV:** replace `public/Quach_Ngoc_Long_CV.pdf` (the "Download CV" button links to it; path set in `profile.js`).
- **Contact form:** create a form at [formspree.io](https://formspree.io) and set `formspreeId` in `profile.js`.
- **Project images:** add them to `src/assets/` (prefer `.webp`, about 1200px wide) and import them in `projects.js`.

## Project structure

```
src/
├── App.jsx              # Page layout: sidebar, navbar, sections, footer
├── index.css            # Design tokens (CSS variables) and global styles
├── data/                # Editable content
├── hooks/               # useInView, useActiveSection, useMediaQuery
└── components/
    ├── Navbar/
    ├── Sidebar/
    ├── Introduction/
    ├── AboutMe/         # Story, quick facts, soft skills
    ├── Projects/        # ProjectsSection + ProjectCard
    ├── Experience/
    ├── Background/      # Skills, languages, education, certificates
    ├── Timeline/        # Shared timeline styles
    ├── Contact/
    ├── Footer/
    ├── SectionTitle/
    └── CursorLight/
```

---

Inspired by the [roadmap.sh portfolio website project](https://roadmap.sh/projects/portfolio-website).
