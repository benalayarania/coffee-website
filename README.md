# Coffee House: café website

A one-page website for an invented neighbourhood café: menu, favourites, gallery and contact form.

**Live demo: https://benalayarania.github.io/coffee-website/**

![Home page](docs/hero.png)

> **Coffee House does not exist.** It has no address, phone number or inbox, so the page shows no map and invents no reviews or figures. The contact form checks a message but does not send it, and says so.

## Features

- **Menu with six categories and 36 items**, as tabs that also work with the arrow keys
- **Favourites carousel**: a normal scrolling row with arrow buttons, easy to swipe on a phone
- **Gallery** with an enlarged view, usable by mouse, touch and keyboard
- **Contact form** with clear errors next to each field
- **Works without JavaScript**: the whole menu and every photo are in the HTML
- **Search engines and sharing**: complete HTML, description, share picture, canonical address, sitemap
- **Accessible**: headings in order, visible focus, text for every photo, reduced motion respected
- **Light**: about 2 KB of compressed JavaScript, optimised WebP photos, local fonts

| Menu | Gallery | Phone |
|---|---|---|
| ![Menu](docs/menu.png) | ![Gallery](docs/gallery.png) | ![Phone layout](docs/phone.png) |

## Technologies

HTML generated at build time, CSS and TypeScript without a framework, Vite, Vitest. A page like this needs no framework, and visitors download less without one.

## Getting started

Node.js 20.19 or newer.

```bash
git clone https://github.com/benalayarania/coffee-website.git
cd coffee-website
npm install
npm run dev      # development server; restart it after changing site/
npm test         # tests
npm run build    # production files in dist/
```

## Project structure

```
site/
├── content.ts    texts, prices, opening hours, photo descriptions
└── page.ts       turns the content into HTML
src/
├── behaviour.ts  phone menu, tabs, carousel, gallery, form
└── styles.css
public/img/       photos
tests/            page content and behaviour
```

To change a price or a dish, edit `site/content.ts`.

## Tests

`npm test` runs 9 tests: complete content without scripts, existing pictures, valid links, tabs, gallery, form and phone menu. GitHub runs them on every push.

## Using it for a real café

- Replace the texts, prices and photos, and remove the notes that say the café is invented
- Connect the form to a service or a server
- Add the address, a map, and structured data for search engines

## Credits and author

Photos from [Unsplash](https://unsplash.com), under the [Unsplash License](https://unsplash.com/license). Fonts: Young Serif and Hanken Grotesk (SIL Open Font License).

The folder `.claude/skills/security-audit` is not part of the website. It comes from [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) and keeps its own MIT license.

The original version is kept in the [`original-version`](https://github.com/benalayarania/coffee-website/tree/original-version) branch.

Rania Ben Alaya, [@benalayarania](https://github.com/benalayarania). Site code is provided for personal and portfolio use.
