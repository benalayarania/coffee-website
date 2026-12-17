# ☕ Coffee House

A warm, responsive marketing site for a neighborhood coffee shop — built with plain HTML, CSS and JavaScript (no frameworks, no build step).

**Live site:** https://benalayarania.github.io/coffee-website/

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## Overview

Coffee House is a single-page site for a fictional café, covering the full customer journey: a hero introduction, the story behind the shop, a browsable menu, social proof, a photo gallery, and a way to get in touch. It's built to be opened straight from a static file host — GitHub Pages, Netlify, or just double-clicking `index.html` — with zero dependencies to install.

## Features

- **Responsive layout** — mobile-first, with breakpoints at 375px / 768px / 1024px / 1440px
- **Sticky navigation** with scroll-spy active-link highlighting and a mobile hamburger menu
- **Tabbed menu** across 6 categories (Hot & Cold Beverages, Desserts, Burgers & Fries, Refreshments, Special Combos), built as an accessible `tablist`/`tabpanel` pattern with arrow-key navigation
- **Testimonial carousel** — auto-rotating, with keyboard controls, a pause/play toggle, and automatic pausing on hover, focus, and `prefers-reduced-motion`
- **Gallery lightbox** with keyboard navigation (arrows, <kbd>Esc</kbd>) and focus trapping
- **Contact form** with inline validation on blur, a focusable error summary for failed submissions, and input preserved on error (no data loss on a failed submit)
- **Scroll-reveal animations** via `IntersectionObserver`, skipped entirely when `prefers-reduced-motion` is set
- **Accessibility built in**: skip-to-content link, visible focus rings, 44px+ touch targets, `aria-label`s on icon-only controls, decorative icons hidden from assistive tech, WCAG AA color contrast throughout

## Design System

The visual direction was generated with the `ui-ux-pro-max` design-intelligence skill, matched to a "Bakery/Cafe" product profile:

| Token | Value |
|---|---|
| Primary | `#92400E` (warm brown) |
| Secondary | `#B45309` (amber) |
| Background | `#FFFAF0` / `#FEF3C7` (cream) |
| Foreground | `#2A1A10` |
| Headings | [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) / Playfair Display SC |
| Body | [Karla](https://fonts.google.com/specimen/Karla) |

## Project Structure

```
.
├── index.html              # All page markup (single page, anchor-linked sections)
├── Style.css                # Design tokens, layout, responsive rules, animations
├── file.js                  # Nav, tabs, carousel, lightbox, form validation, scroll-reveal
├── images/                  # Hero, menu, gallery and testimonial photos
└── .claude/
    └── skills/
        └── security-audit/  # Vendored from cloudflare/security-audit-skill (MIT)
```

## Getting Started

No build tools or package manager required.

```powershell
git clone https://github.com/benalayarania/coffee-website.git
cd coffee-website
```

Then open `index.html` directly in a browser, or serve it locally:

```powershell
python -m http.server 8080
```

and visit `http://localhost:8080`.

## Deployment

The `main`/`master` branch is published automatically via **GitHub Pages** (Settings → Pages → root of the default branch). Any push to that branch updates the live site within a minute or two.

## Credits

- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [Karla](https://fonts.google.com/specimen/Karla), via Google Fonts
- Icons: hand-drawn inline SVGs (outline style, no external icon library)
- Design guidance: `ui-ux-pro-max` skill (UI/UX pattern, color and typography recommendations)
- Security review tooling: [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) (MIT License)

## License

Site code is provided as-is for personal/portfolio use. The vendored skill under `.claude/skills/security-audit/` retains its own MIT license — see the `LICENSE` file in that folder.
