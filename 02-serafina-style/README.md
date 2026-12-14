# Restaurant website: white-label template

A three-page marketing site for an independent restaurant, built as a reusable
shell. **Every piece of branding and copy lives in one file: `site-config.js`.**
Re-skinning it for a new client is a config edit, not a code edit.

Stack: HTML5, CSS3, Bootstrap 5 (grid + utilities), vanilla JavaScript. No build
step, no package manager, no framework. Serve the folder and it runs.

## Read this before you show it to anyone

The demo content describes a restaurant that does not exist. The four
testimonials, the "12 years on Pelham Row" figure, every dish and every price
were written to fill the layout. They are not real.

Those are claims about a business, so they are not yours or mine to invent. Get
the real ones from the client, or delete the section. An invented review on a
live site is a false statement about a real business, and in most places it is
illegal advertising too. A wrong price is an argument at the till. Everything
that needs replacing is flagged at the top of `site-config.js`.

The same goes for the photographs. They are Unsplash stock of other people's
kitchens. A restaurant's gallery should show its own room and its own food.

---

## Contents

```
.
├── index.html             Home
├── menu.html              The menu, by course
├── contact.html           Visit, book, hours, map
├── site-config.js         ← the only file you edit for a new client
├── README.md
└── assets/
    ├── css/
    │   ├── theme.css      Tokens, type scale, layout bands, the tile motif,
    │   │                  buttons, forms
    │   └── styles.css     Header, footer, and each page section
    └── js/
        ├── theme.js       Config → CSS variables, fonts, SEO tags (runs in <head>)
        ├── components.js  Renders header, footer and every page section
        └── main.js        Nav, carousel, course filters, form validation
```

The three HTML files are deliberately almost empty. Each is a list of slots:

```html
<section class="band band--shell" data-render="story"></section>
```

`components.js` fills each slot from the config. That is why changing
`site-config.js` changes every page at once.

---

## Running it

Because the pages load `site-config.js` as a script and resolve relative paths,
open them through a web server rather than double-clicking the file:

```bash
python -m http.server 8000      # then visit http://localhost:8000
npx serve .                     # or this
```

To deploy, upload the folder as-is to Netlify, Vercel, GitHub Pages, cPanel or
any static host. There is nothing to compile.

---

## Customising for a new client

Open `site-config.js`. It is organised in nine numbered blocks, in the order
you will want to work through them.

### 1 · Name and logo

```js
business: {
  name: 'Trattoria Verdello',
  shortName: 'Verdello',
  tagline: 'Pasta, fire and a garden',
  logo: { type: 'text', text: 'Verdello' },
  favicon: '🍅'
}
```

To use an image logo instead of the wordmark:

```js
logo: { type: 'image', src: 'assets/img/logo.svg', alt: 'Client name', height: 38 }
```

`favicon` takes either an emoji (turned into an SVG icon automatically) or a
path such as `assets/img/favicon.png`.

### 2 · SEO

```js
seo: {
  titleTemplate: '%s | Trattoria Verdello',
  defaultDescription: '…',
  ogImage: 'https://…',
  siteUrl: 'https://clientdomain.com',
  schemaType: 'Restaurant'
}
```

Per-page titles and descriptions sit under `pages.home.meta`,
`pages.menu.meta` and `pages.contact.meta`. From these, `theme.js` writes the
title, meta description, Open Graph and Twitter cards, the canonical URL and a
structured-data block, all before the page paints.

`schemaType` is the schema.org type Google reads. `Restaurant` is right for
most; `CafeOrCoffeeShop`, `BarOrPub`, `Bakery` and `FastFoodRestaurant` are the
other common ones.

**Set `siteUrl` to the real domain before launch.** It is what the canonical
tag and the structured data point at.

### 3 · Colours, fonts, shape

Five colours drive the whole palette:

```js
colors: {
  ink:       '#1F4A33',   // basil: dark ground for the hero, dark bands, footer
  shell:     '#FBF9F3',   // chalk: the light ground
  primary:   '#E6A024',   // saffron: the brand colour, for buttons and highlights
  accent:    '#C0392B',   // tomato: prices and small marks
  secondary: '#6E7F4F'    // olive: badges, focus rings, secondary actions
}
```

`theme.js` derives every other shade (borders, hover states, muted text, the
control outlines that carry the form) from these, so you never hunt for a stray
hex in the CSS. Changing `ink` and `primary` alone is usually enough to make
the site look like a different restaurant.

> Keep enough contrast between `ink` and `shell`. The design relies on bands
> alternating between a dark and a light ground.

Fonts are any two Google families:

```js
fonts: {
  display: { family: 'Fraunces', weights: '400;500;600;700', fallback: 'Georgia, serif' },
  body:    { family: 'Manrope',  weights: '300;400;500;600', fallback: 'Helvetica, Arial, sans-serif' },
  displayScale: 1    // nudge every heading size at once, e.g. 0.92 or 1.1
}
```

The Google Fonts URL is built for you, including the optical-size axis for
faces that have one (Fraunces, Bodoni Moda, Newsreader, Literata).

`shape` holds the four geometry values:

```js
shape: {
  radius:   '3px',      // small radius: buttons, inputs, photographs
  radiusLg: '14px',     // the hero card and the closing panel
  maxWidth: '1240px',   // page width
  tile:     '38px'      // one cell of the cement-tile pattern
}
```

`tile` is worth playing with. It is the size of a single cell of the floor-tile
motif drawn in CSS (hero panel, the block behind the story photograph, the
closing panel). Larger reads bolder; around 26–48px is the useful range.

### 4 · Contact

Phone, email and address are used in the header, footer, contact page, the
"Get directions" link, the map embed and the search-engine structured data,
all from the one entry. `eventsEmail` is optional; leave it empty and the
second address disappears from the contact page.

`address.mapQuery` is what the map searches for. Replace it along with the
address itself.

### 5 · Opening hours

```js
hours: {
  rows: [{ days: 'Tuesday – Thursday', time: '5:30 pm – 10:30 pm' },
         { days: 'Monday', time: 'Closed', closed: true }],
  schema: ['Tu-Th 17:30-22:30', …],   // machine-readable, for Google
  note: '…'
}
```

Today's row is highlighted automatically on the contact page. Day ranges are
parsed from the `days` text, so `Mon-Fri`, `Tuesday – Thursday` and `Saturday`
all work. `closed: true` dims the row.

### 6 · Links

Point `links.booking` at the client's real reservation system (OpenTable,
Resy, SevenRooms, Tock, Quandoo). Every "Book a table" button on the site
follows it. `links.delivery`, `links.menuPdf` and the social URLs work the same
way; an empty string removes the link rather than leaving a dead one.

### 7 · Navigation

```js
nav: {
  items: [{ label: 'Home', href: 'index.html' }, …],
  topBar: { show: true, message: '…' }   // show: false removes the strip
}
```

Add or remove items freely. The desktop bar and the mobile panel are both built
from this list, and the current page is marked for you. An item may point at an
anchor on another page (`index.html#garden`) and it will still work.

### 8 · The menu

The heart of the site. Each course becomes a filter chip, an anchor
(`menu.html#pasta`) and a price list.

```js
courses: [
  {
    id: 'pasta',                       // used for the anchor and the filter
    name: 'Pasta',
    blurb: 'Rolled daily from two until five.',
    image: 'https://…',                // optional thumbnail beside the heading
    items: [
      { name: 'Tagliatelle al ragù',
        description: 'Beef shin and pork shoulder, five hours.',
        price: '$29',
        tag: 'v' }                     // optional, matches an entry in `legend`
    ]
  }
]
```

`price` is free text, so `$29`, `from $12`, `Market` and `£24` all render
correctly. Adding a course needs no other change: the chips, the list and the
footer anchors follow.

`legend` is the key printed under the menu:

```js
legend: [{ key: 'v', label: 'Vegetarian' }, { key: 'gf', label: 'Gluten free' }]
```

Dietary marks are a safety matter, not decoration. Have the kitchen confirm
every one before the site goes live.

`notes` is the block of practical text under the menu: allergens, service
charge, large parties, substitutions.

### 9 · Home page sections

| Key | What it is |
|---|---|
| `hero` | Photograph, headline lines, lede, two buttons |
| `stats` | The four figures strip |
| `story` | Two paragraphs and a photograph |
| `dishes` | Four plates with prices, linked to the menu |
| `garden` | The private-hire options, as rows, with two photographs |
| `gallery` | Six pictures; the first runs double size |
| `testimonials` | The review carousel |
| `cta` | The closing panel |

`hero.headline` is an array, one line per entry, so you control where the
headline breaks. Delete a section's slot from `index.html` to remove it.

### Images

Every image is a URL in the config. The demo points at Unsplash; for a real
client, drop photographs into `assets/img/` and use relative paths:

```js
image: { src: 'assets/img/room.jpg', alt: 'Describe what is shown', focus: 'center 62%' }
```

- **`alt`.** Always write it. It is what screen readers announce and what
  search engines index.
- **`focus`.** Optional. Any CSS `object-position` value, for when a swapped
  photo crops badly.

Dish and gallery pictures are cropped square, the hero is cropped wide (about
3:2), and the menu banner is a wide strip (about 3:1). Supply crops close to
those and nothing important gets cut.

### The contact form

```js
form: {
  endpoint: '',    // '' = demo mode
  fields: [{ name: 'party', label: 'Party size', type: 'select',
             options: ['1–2', '3–4'], required: true, width: 6 }]
}
```

With `endpoint` empty the form validates and shows a confirmation panel without
sending anything, which is right for a demo. To make it live, paste a form
endpoint from Formspree, Basin, Getform or Netlify Forms. The form posts to it
directly; no server code needed.

Fields are generated from the list. `width` is a share of twelve columns, so
`6` is half width on desktop and full width on mobile. `type` accepts `text`,
`tel`, `email`, `date`, `select` (add `options`) and `textarea` (add `rows`).

The form is an enquiry form, not a booking system. Real reservations should go
through `links.booking`.

---

## Two small conveniences

**Token references.** Any config string may reference another value:

```js
secondaryCta: { label: 'Call the restaurant', href: 'tel:{{contact.phone}}' }
```

So the phone number is written once and used everywhere. `{{year}}` resolves to
the current year, so the copyright line never goes stale.

**Switching animations off.** `theme.animations: false` disables every
non-essential animation site-wide. The site also honours the operating system's
"reduce motion" setting without any configuration.

---

## Adding a page

1. Copy `contact.html` and rename it, e.g. `wine.html`.
2. Replace the `<section data-render="…">` slots with the ones you want.
3. Add a `pages.wine` block to the config with a `meta` entry.
4. Add the page to `nav.items`.

`theme.js` matches the page to its config block by filename, so `wine.html`
looks for `pages.wine`.

To add a new kind of section, write a renderer in `components.js` and give the
section a matching `data-render` name.

---

## Notes on the build

**The one decorative idea.** Italian floors are laid in patterned cement tiles.
That pattern is drawn in CSS from gradients, not loaded as an image, so it
recolours with the theme and costs nothing. It appears three times: beside the
hero card, behind the story photograph, and across the closing panel. Resist
adding a fourth.

**Accessibility.** Skip link, visible keyboard focus, a focus trap in the
mobile menu, labelled form fields with inline errors, `aria-current` on the
active nav item, `prefers-reduced-motion` respected throughout. Text contrast
meets WCAG AA on all three pages, and control outlines meet the 3:1 non-text
threshold.

**Performance.** No JS framework. Below-the-fold images are lazy-loaded, the
hero is marked high priority, and images carry width and height so the layout
does not shift as they arrive.

**Bootstrap.** Used for the grid and utility classes. The navigation, carousel
and course filters are vanilla JS rather than Bootstrap components, so they
could be styled freely. The Bootstrap JS bundle is still loaded, so Bootstrap's
own components work if you add any later.

**Rendering.** Sections are built in the browser from the config. That is what
makes one file drive three pages. Google renders JavaScript and indexes the
result, and the title, description, canonical and structured data are in the
HTML head before paint. If a client needs HTML in the source for a specific
crawler, run the pages through a prerender step (Netlify's prerendering, or a
one-off headless-Chrome snapshot) at deploy time.

---

## Before handing a site over

- [ ] Replace every value in `site-config.js`. The demo phone numbers use the
      reserved `555-01xx` range and the address is fictional.
- [ ] Swap the Unsplash URLs for the client's own photographs.
- [ ] Have the client sign off the menu and every price in writing.
- [ ] Have the kitchen confirm every dietary mark in `legend`.
- [ ] Set `seo.siteUrl` to the live domain, and `seo.schemaType` if it is not a
      restaurant.
- [ ] Point `links.booking` at the real reservation system and book a test
      table through it.
- [ ] Give `form.endpoint` a real address and send a test message.
- [ ] Check the opening hours, including `hours.schema`.
- [ ] Add real `privacy-policy.html` and `terms.html`, and link them in
      `footer.legal`.
