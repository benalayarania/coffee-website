/** Turns the content into HTML when the site is built, so the page is complete without JavaScript. */

import { FAVOURITES, GALLERY, HOURS, MENU, SITE, STEPS } from './content'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const each = <T>(list: T[], f: (item: T, index: number) => string) => list.map(f).join('')
const icon = (path: string) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`
const LEFT = icon('<path d="M15 5l-7 7 7 7"/>')
const RIGHT = icon('<path d="M9 5l7 7-7 7"/>')
const CLOSE = icon('<path d="M6 6l12 12M18 6L6 18"/>')
const picture = (name: string, alt: string) => `<img src="./img/${name}.webp" alt="${escape(alt)}" width="900" height="1125" loading="lazy">`

export const head = () => `
    <title>${escape(SITE.title)}</title>
    <meta name="description" content="${escape(SITE.description)}">
    <link rel="canonical" href="${SITE.url}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escape(SITE.title)}">
    <meta property="og:description" content="${escape(SITE.description)}">
    <meta property="og:url" content="${SITE.url}">
    <meta property="og:image" content="${SITE.url}img/share.jpg">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="preload" as="image" type="image/webp" href="./img/hero-1800.webp" media="(min-width: 701px)" fetchpriority="high">
    <link rel="preload" as="image" type="image/webp" href="./img/hero-800.webp" media="(max-width: 700px)" fetchpriority="high">`

export const body = () => `
    <a class="skip" href="#main">Skip to content</a>
    <header class="top">
      <a class="logo" href="#main">Coffee House</a>
      <button type="button" class="burger" aria-expanded="false" aria-controls="nav"><span></span><span></span><span class="sr-only">Menu</span></button>
      <nav id="nav" aria-label="Main"><a href="#menu">Menu</a><a href="#coffee">Our coffee</a><a href="#gallery">Gallery</a><a href="#visit">Visit</a></nav>
    </header>
    <main id="main" tabindex="-1">
      <section class="hero">
        <picture><source media="(max-width: 700px)" srcset="./img/hero-800.webp"><img src="./img/hero-1800.webp" alt="Milk poured into a cup of coffee, drawing a leaf" width="1800" height="1007" fetchpriority="high"></picture>
        <div>
          <h1>Sit down. We’ll bring the coffee.</h1>
          <p>Espresso, filter, cakes and a proper lunch, in a room made for staying.</p>
          <div class="actions"><a class="btn" href="#menu">See the menu</a><a class="btn ghost" href="#visit">Plan a visit</a></div>
        </div>
      </section>

      <section class="favourites" aria-labelledby="fav-title">
        <header class="wrap"><h2 id="fav-title">House favourites</h2>
          <div class="arrows"><button type="button" data-scroll="-1" aria-label="Previous favourites" aria-controls="favourites">${LEFT}</button><button type="button" data-scroll="1" aria-label="Next favourites" aria-controls="favourites">${RIGHT}</button></div>
        </header>
        <ul id="favourites" class="track" tabindex="0" aria-labelledby="fav-title">${each(FAVOURITES, (f) => `
          <li>${picture(f.image, f.alt)}<h3>${f.name}</h3><p>${f.text}</p><b>$${f.price}</b></li>`)}
        </ul>
      </section>

      <section id="menu" class="menu wrap" aria-labelledby="menu-title">
        <h2 id="menu-title">The menu</h2>
        <div class="tabs" role="tablist" aria-labelledby="menu-title">${each(MENU, (c, i) => `
          <button type="button" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${c.name}</button>`)}
        </div>${each(MENU, (c) => `
        <section class="panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" tabindex="0">
          ${picture(c.image, c.alt)}
          <div><h3>${c.name}</h3><dl>${each(c.items, (i) => `
            <div><dt>${escape(i.name)}</dt><dd class="price">$${i.price}</dd><dd>${escape(i.text)}</dd></div>`)}
          </dl></div>
        </section>`)}
        <p class="note">Tell us about allergies before you order.</p>
      </section>

      <section id="coffee" class="coffee" aria-labelledby="coffee-title">
        <div class="wrap">
          <h2 id="coffee-title">Three things make a good cup</h2>
          <ol>${each(STEPS, (s) => `
            <li>${picture(s.image, s.alt)}<h3>${s.title}</h3><p>${s.text}</p></li>`)}
          </ol>
        </div>
      </section>

      <section class="about" aria-labelledby="about-title">
        <img src="./img/room.webp" alt="Bright café room with a large plant, open shelves and mixed chairs" width="1400" height="960" loading="lazy">
        <div><h2 id="about-title">Stay as long as you like</h2>
          <p>Bring a book, a laptop or your whole family. There are big tables for groups, quiet corners by the window, and nobody will rush you out.</p>
          <p>Cakes come out of the oven in the morning. When they are gone, they are gone.</p>
        </div>
      </section>

      <section id="gallery" class="gallery wrap" aria-labelledby="gallery-title">
        <h2 id="gallery-title">A look around</h2>
        <ul>${each(GALLERY, (g, i) => `
          <li><a href="./img/gallery-${i + 1}-full.webp" data-index="${i}" aria-label="Enlarge: ${escape(g.alt)}"><img src="./img/gallery-${i + 1}.webp" alt="${escape(g.alt)}" width="${g.width}" height="${g.height}" loading="lazy"></a></li>`)}
        </ul>
      </section>

      <section id="visit" class="visit" aria-labelledby="visit-title">
        <div class="wrap">
          <div>
            <h2 id="visit-title">Come by</h2>
            <dl class="hours">${each(HOURS, ([d, h]) => `<div><dt>${d}</dt><dd>${h}</dd></div>`)}</dl>
            <p>No booking needed. For groups of more than eight, send a message first.</p>
            <p class="fiction"><b>Coffee House is an invented café.</b> It has no real address, phone number or inbox, so there is no map here.</p>
          </div>
          <form id="contact" novalidate aria-labelledby="form-title">
            <h3 id="form-title">Send a message</h3>
            <div class="field"><label for="name">Name</label><input id="name" name="name" autocomplete="name" maxlength="80" required></div>
            <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" maxlength="120" required></div>
            <div class="field"><label for="message">Message</label><textarea id="message" name="message" rows="5" maxlength="1000" required></textarea></div>
            <button type="submit" class="btn">Check my message</button>
            <p class="hint">Demonstration form: it checks your message but does not send it.</p>
            <p class="result" role="status"></p>
          </form>
        </div>
      </section>
    </main>
    <footer class="foot wrap">
      <p class="logo">Coffee House</p>
      <p>A design and development project by <a href="https://github.com/benalayarania">Rania Ben Alaya</a>. The café, its menu and its prices are invented. Photos from <a href="https://unsplash.com">Unsplash</a>.</p>
    </footer>
    <dialog id="lightbox" aria-label="Enlarged photo">
      <button type="button" class="close" aria-label="Close">${CLOSE}</button>
      <button type="button" class="prev" aria-label="Previous photo">${LEFT}</button>
      <figure><img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt=""><figcaption aria-live="polite"></figcaption></figure>
      <button type="button" class="next" aria-label="Next photo">${RIGHT}</button>
    </dialog>`

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE.url}</loc></url></urlset>
`
