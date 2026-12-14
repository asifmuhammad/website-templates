# Nail salon website: white-label template

A three-page marketing site for a nail and beauty studio, built as a reusable
shell. **Every piece of branding and copy lives in one file: `site-config.js`.**
Re-skinning it for a new client is a config edit, not a code edit.

Stack: HTML5, CSS3, Bootstrap 5 (grid + utilities), vanilla JavaScript. No build
step, no package manager, no framework. Open `index.html` and it runs.

## Read this before you show it to anyone

The demo content describes a salon that does not exist. The ratings, the review
count, the four testimonials and the "9 years on Marlow Lane" badge were written
to fill the layout. They are not real.

Those are claims about a business, so they are not yours or mine to invent. Get
the real numbers from the client, or delete the section. An invented rating on a
live site is a false statement about a real business, and in most places it is
illegal advertising too. Every one of them is flagged with a `PLACEHOLDER`
comment in `site-config.js`.

The same goes for the photographs. They are Unsplash stock of other people's
nails. A salon's gallery should show the salon's own work.

---

## Contents

```
.
├── index.html             Home
├── services.html          Services & price list
├── contact.html           Contact, hours, map
├── site-config.js         ← the only file you edit for a new client
├── README.md
└── assets/
    ├── css/
    │   ├── theme.css      Tokens, type scale, layout bands, buttons, forms
    │   └── styles.css     Header, footer, and each page section
    └── js/
        ├── theme.js       Config → CSS variables, fonts, SEO tags (runs in <head>)
        ├── components.js  Renders header, footer and every page section
        └── main.js        Nav, carousel, accordion, filters, form validation
```

The three HTML files are deliberately almost empty. Each is a list of slots:

```html
<section class="band band--shell" data-render="intro"></section>
```

`components.js` fills each slot from the config. That is why changing
`site-config.js` changes every page at once.

---

## Running it

Because the pages fetch `site-config.js`, open them through a web server rather
than double-clicking the file. Any static server works:

```bash
python -m http.server 8000      # then visit http://localhost:8000
npx serve .                     # or this
```

To deploy, upload the folder as-is to Netlify, Vercel, GitHub Pages, cPanel or
any static host. There is nothing to compile.

---

## Customising for a new client

Open `site-config.js`. It is organised in ten numbered blocks, in the order you
will want to work through them.

### 1 · Name and logo

```js
business: {
  name: 'Lustre Nail Atelier',
  tagline: 'Nail atelier & lash studio',
  logo: { type: 'text', text: 'Lustre' },
  favicon: '💅'
}
```

To use an image logo instead of the wordmark:

```js
logo: { type: 'image', src: 'assets/img/logo.svg', alt: 'Client name', height: 38 }
```

`favicon` takes either an emoji (turned into an SVG icon automatically) or a
path such as `assets/img/favicon.png`.

### 2 · Colours

Five values drive the whole palette:

```js
colors: {
  ink:       '#2B0F24',   // dark ground: hero, dark bands, footer
  shell:     '#F7EFEA',   // light ground
  primary:   '#E5AFA8',   // the brand colour, for buttons and highlights
  accent:    '#C2A15F',   // hairlines, prices, small marks
  secondary: '#1E5B55'    // badges, focus rings, secondary actions
}
```

`theme.js` derives every other shade (borders, hover states, muted text) from
these, so you never hunt for a stray hex in the CSS. Changing `ink` and
`primary` alone is usually enough to make the site look like a different brand.

> Keep enough contrast between `ink` and `shell`. The design relies on bands
> alternating between a dark and a light ground.

### 3 · Fonts

Any two Google Fonts:

```js
fonts: {
  display: { family: 'Bodoni Moda', weights: '400;500;600;700', fallback: 'Georgia, serif' },
  body:    { family: 'Jost',        weights: '300;400;500;600', fallback: 'Helvetica, Arial, sans-serif' },
  displayScale: 1    // nudge every heading size at once, e.g. 0.92 or 1.1
}
```

The Google Fonts URL is built for you, including the optical-size axis for
faces that have one (Bodoni Moda, Fraunces, Newsreader, Literata).

### 4 · Contact, hours, links

Phone, email and address are used in the header, footer, contact page, the
"Get directions" link, the map embed and the search-engine structured data,
all from the one entry.

```js
hours: {
  rows: [{ days: 'Monday – Thursday', time: '9:30 am – 7:00 pm' }, …],
  schema: ['Mo-Th 09:30-19:00', …]   // machine-readable, for Google
}
```

Today's row is highlighted automatically on the contact page. Day ranges are
parsed from the `days` text, so `Mon-Fri`, `Monday – Thursday` and
`Saturday` all work.

Point `links.booking` at the client's real booking system (Vagaro, Fresha,
Square, Booksy). Every "Book" button on the site follows it.

### 5 · Navigation

```js
nav: {
  items: [{ label: 'Home', href: 'index.html' }, …],
  topBar: { show: true, message: '…' }   // show: false removes the strip
}
```

Add or remove items freely. The desktop bar and the mobile panel are both
built from this list, and the current page is marked for you.

### 6 · Services and prices

The heart of the services page. Each category becomes a filter chip, an anchor
(`services.html#lashes`) and a price menu.

```js
categories: [
  {
    id: 'manicures',                      // used for the anchor and the filter
    name: 'Manicures',
    blurb: 'All manicures include …',
    image: 'https://…',
    items: [
      { name: 'Gel manicure',
        description: 'Two to three weeks of wear.',
        duration: '60 min',
        price: '$38',
        tag: 'Most booked' }               // optional, omit to hide
    ]
  }
]
```

`price` is free text, so `$38`, `from $10 / nail`, `Free` and `£45` all render
correctly. Adding a category needs no other change: the chips, the menu and the
footer anchors follow.

### 7 · Images

Every image is a URL in the config. The demo points at Unsplash; for a real
client, drop photographs into `assets/img/` and use relative paths:

```js
image: { src: 'assets/img/hero.jpg', alt: 'Describe what is shown', focus: 'center 62%' }
```

- **`alt`.** Always write it. It is what screen readers announce and what
  search engines index.
- **`focus`.** Optional. Any CSS `object-position` value, for when a swapped
  photo crops badly inside the arch shape.

Aim for portrait crops (3:4 or 4:5) for the hero, intro and tiles, and a wide
crop (around 3:1) for the services banner.

### 8 · The contact form

```js
form: {
  endpoint: '',    // '' = demo mode
  fields: [{ name: 'phone', label: 'Phone', type: 'tel', required: true, width: 6 }]
}
```

With `endpoint` empty the form validates and shows a confirmation panel without
sending anything, which is right for a demo. To make it live, paste a form endpoint
from Formspree, Basin, Getform or Netlify Forms. The form posts to it directly;
no server code needed.

Fields are generated from the list. `width` is a share of twelve columns, so
`6` is half width on desktop and full width on mobile. `type` accepts `text`,
`tel`, `email`, `select` (add `options`) and `textarea` (add `rows`).

### 9 · SEO

```js
seo: {
  titleTemplate: '%s | Lustre Nail Atelier',
  defaultDescription: '…',
  ogImage: 'https://…',
  siteUrl: 'https://clientdomain.com'
}
```

Per-page titles and descriptions sit under `pages.home.meta`,
`pages.services.meta` and `pages.contact.meta`. From these, `theme.js` writes
the title, meta description, Open Graph and Twitter cards, the canonical URL
and a `NailSalon` structured-data block, all before the page paints.

**Set `siteUrl` to the real domain before launch.** It is what the canonical
tag and the structured data point at.

### 10 · Footer

Footer columns, legal links and the copyright line. `{{year}}` in the
copyright is replaced with the current year, so it never goes stale.

---

## Two small conveniences

**Token references.** Any config string may reference another value:

```js
primaryCta: { label: 'Call the studio', href: 'tel:{{contact.phone}}' }
```

So the phone number is written once and used everywhere.

**Switching animations off.** `theme.animations: false` disables every
non-essential animation site-wide. The site also honours the operating system's
"reduce motion" setting without any configuration.

---

## Adding a page

1. Copy `contact.html` and rename it, e.g. `about.html`.
2. Replace the `<section data-render="…">` slots with the ones you want.
3. Add a `pages.about` block to the config with a `meta` entry.
4. Add the page to `nav.items`.

`theme.js` matches the page to its config block by filename, so `about.html`
looks for `pages.about`.

To add a new kind of section, write a renderer in `components.js` and give the
section a matching `data-render` name.

---

## Notes on the build

**Accessibility.** Skip link, visible keyboard focus, a focus trap in the
mobile menu, labelled form fields with inline errors, `aria-current` on the
active nav item, `prefers-reduced-motion` respected throughout.

**Performance.** No JS framework. Below-the-fold images are lazy-loaded, the
hero is marked high priority, and images carry width and height so the layout
does not shift as they arrive.

**Bootstrap.** Used for the grid and utility classes. The navigation, carousel,
accordion and filters are vanilla JS rather than Bootstrap components, so they
could be styled freely. The Bootstrap JS bundle is still loaded, so Bootstrap's
own components work if you add any later.

**Rendering.** Sections are built in the browser from the config. That is what
makes one file drive three pages. Google renders JavaScript and indexes the
result, and the title, description, canonical and structured data are in the
HTML head before paint. If a client needs HTML in the source for a specific
crawler, run the pages through a prerender step (`npx prerender-spa-plugin`,
Netlify's prerendering, or a one-off headless-Chrome snapshot) at deploy time.

---

## Before handing a site over

- [ ] Replace every value in `site-config.js`. The demo phone numbers use the
      reserved `555-01xx` range and the address is fictional.
- [ ] Swap the Unsplash URLs for the client's own photographs.
- [ ] Set `seo.siteUrl` to the live domain.
- [ ] Point `links.booking` at the real booking system.
- [ ] Give `form.endpoint` a real address and send a test message.
- [ ] Check the opening hours, including `hours.schema`.
- [ ] Confirm the prices with the client in writing.
- [ ] Add real `privacy-policy.html` and `terms.html`, and link them in
      `footer.legal`.
