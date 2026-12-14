/* ==========================================================================
   SITE CONFIG. The only file you need to edit for a new client.
   --------------------------------------------------------------------------
   Everything on every page reads from this object: brand, colours, fonts,
   SEO, copy, services, prices, hours, links. Change a value here and the
   whole site follows. You should not need to open the HTML or CSS.

   See README.md for a step-by-step walkthrough.
   --------------------------------------------------------------------------
   PLACEHOLDER CONTENT. Every value below describes an invented salon. The
   business does not exist. Before this goes live for a real client, replace
   all of it, and in particular these, which are claims about a business and
   are not yours to invent:

     pages.home.hero.trustLine      a rating and a review count
     pages.home.stats               years trading, staff count, rating
     pages.home.testimonials.items  four reviews, written for the layout
     pages.home.intro.badge         years on the street
     business.establishedYear       founding year
     contact, hours, links          address, phone, email, booking URL

   Ask the client for the real figures, or delete the section. Publishing an
   invented rating or review is a false statement about a real business, and
   in most places it is also illegal advertising.

   Phone numbers use the 555-01xx range, which is reserved for fiction, so a
   number left unchanged is obvious rather than someone else's line.
   ========================================================================== */

window.SITE_CONFIG = {

  /* ------------------------------------------------------------------ */
  /*  0. DEMO MODE. Turn this off before a client site goes live         */
  /* ------------------------------------------------------------------ */
  /* While show is true the site shows a dismissible "sample content"
     ribbon and asks search engines not to index it, because the reviews,
     figures, address and phone number below are invented. Set show to
     false once the content is the client's own, and both go away. */
  demo: {
    show: true,
    message: 'Demo template. The business, reviews and prices on this site are invented.',
    linkLabel: '',
    linkHref: ''
  },

  /* ------------------------------------------------------------------ */
  /*  1. BUSINESS                                                       */
  /* ------------------------------------------------------------------ */
  business: {
    name: 'Lustre Nail Atelier',
    shortName: 'Lustre',
    legalName: 'Lustre Nail Atelier Ltd.',
    tagline: 'Nail atelier & lash studio',
    establishedYear: 2017,
    priceRange: '$$',

    // logo.type: 'text' uses the wordmark below (no image needed).
    //            'image' uses logo.src instead.
    logo: {
      type: 'text',
      text: 'Lustre',
      mark: '',                       // small glyph before the wordmark, or ''
      src: '',                        // e.g. 'assets/img/logo.svg'
      alt: 'Lustre Nail Atelier',
      height: 34                      // px, used when type === 'image'
    },

    // Emoji or an .ico / .png path. Leave '' to skip.
    favicon: '💅'
  },


  /* ------------------------------------------------------------------ */
  /*  2. SEO. Per-page titles live in pages.*.meta further down          */
  /* ------------------------------------------------------------------ */
  seo: {
    titleTemplate: '%s | Lustre Nail Atelier',
    defaultDescription:
      'Lustre Nail Atelier is a nail and lash studio in the Riverside District. Russian manicures, builder gel, hand-painted art and lash extensions, by appointment.',
    keywords: 'nail salon, russian manicure, builder gel, gel-x, nail art, lash extensions, pedicure, waxing',
    author: 'Lustre Nail Atelier',
    ogImage: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?auto=format&fit=crop&w=1200&q=80',
    siteUrl: 'https://example.com',   // used for canonical + structured data
    locale: 'en_US',
    themeColor: '#2B0F24',
    schemaType: 'NailSalon',   // schema.org type for structured data
    twitterHandle: ''                 // e.g. '@lustrenails', or ''
  },


  /* ------------------------------------------------------------------ */
  /*  3. THEME. Colours, fonts, shape                                    */
  /* ------------------------------------------------------------------ */
  theme: {
    colors: {
      // Core palette. Every other shade in the CSS is derived from these.
      ink:       '#2B0F24',   // deep aubergine, for dark grounds and headings
      inkDeep:   '#1C0817',   // the darkest value, for the footer
      shell:     '#F7EFEA',   // warm porcelain, the light ground
      shellWarm: '#EFE2DA',   // porcelain, one step down (alt rows, borders)
      primary:   '#E5AFA8',   // dusty rose, the brand colour
      accent:    '#C2A15F',   // gold leaf, for hairlines and prices
      secondary: '#1E5B55',   // malachite, for badges and focus rings
      body:      '#4A3A43',   // body text on light grounds
      bodyLight: '#D8C4CE'    // body text on dark grounds
    },

    fonts: {
      // Any Google Font. `weights` is passed straight to the Google URL.
      display: { family: 'Bodoni Moda', weights: '400;500;600;700', fallback: 'Georgia, serif' },
      body:    { family: 'Jost',        weights: '300;400;500;600', fallback: 'Helvetica, Arial, sans-serif' },
      // Optical scale for the display face. 1 = as designed.
      displayScale: 1
    },

    shape: {
      // The nail-arch motif: how round the top of an image tile is.
      arch: '50% 50% 10px 10px / 42% 42% 10px 10px',
      radius: '4px',          // buttons, inputs
      radiusLg: '18px',       // panels
      maxWidth: '1240px'
    },

    // Set to false to switch every non-essential animation off site-wide.
    animations: true
  },


  /* ------------------------------------------------------------------ */
  /*  4. CONTACT                                                         */
  /* ------------------------------------------------------------------ */
  contact: {
    phone: '+15550137024',            // tel: value, no spaces
    phoneDisplay: '(555) 0137-024',
    email: 'hello@lustrenailatelier.com',
    whatsapp: '',                     // digits only, or '' to hide

    address: {
      line1: '24 Marlow Lane',
      line2: 'Studio 2',
      city: 'Riverside District',
      state: 'NY',
      zip: '11201',
      country: 'United States',
      // Used for the "Get directions" link and the map embed.
      mapQuery: '24 Marlow Lane, Brooklyn, NY 11201',
      mapEmbedSrc: ''                 // paste a Google Maps embed URL to override
    },

    // Shown under the contact form.
    responseNote: 'We reply to every message within one business day. For a same-day appointment, call the studio.'
  },


  /* ------------------------------------------------------------------ */
  /*  5. OPENING HOURS                                                   */
  /* ------------------------------------------------------------------ */
  hours: {
    rows: [
      { days: 'Monday – Thursday', time: '9:30 am – 7:00 pm' },
      { days: 'Friday',            time: '9:30 am – 8:00 pm' },
      { days: 'Saturday',          time: '9:00 am – 6:00 pm' },
      { days: 'Sunday',            time: 'Closed', closed: true }
    ],
    note: 'Last appointment starts 60 minutes before closing. Walk-ins welcome when a chair is free.',
    // Machine-readable, for search engines. Format: Day HH:MM-HH:MM
    schema: ['Mo-Th 09:30-19:00', 'Fr 09:30-20:00', 'Sa 09:00-18:00']
  },


  /* ------------------------------------------------------------------ */
  /*  6. LINKS                                                           */
  /* ------------------------------------------------------------------ */
  links: {
    booking: 'https://example.com/book',   // your Vagaro / Fresha / Square URL
    bookingLabel: 'Book an appointment',
    giftCards: '',                          // '' hides the footer link
    instagramFeed: 'https://instagram.com/'
  },

  social: [
    { label: 'Instagram', icon: 'bi-instagram', url: 'https://instagram.com/' },
    { label: 'Facebook',  icon: 'bi-facebook',  url: 'https://facebook.com/' },
    { label: 'TikTok',    icon: 'bi-tiktok',    url: 'https://tiktok.com/' },
    { label: 'Pinterest', icon: 'bi-pinterest', url: 'https://pinterest.com/' }
  ],


  /* ------------------------------------------------------------------ */
  /*  7. NAVIGATION. Add or remove items freely                          */
  /* ------------------------------------------------------------------ */
  nav: {
    items: [
      { label: 'Home',     href: 'index.html' },
      { label: 'Services', href: 'services.html' },
      { label: 'Gallery',  href: 'index.html#gallery' },
      { label: 'Contact',  href: 'contact.html' }
    ],
    // Small strip above the header. Set show:false to remove it.
    topBar: { show: true, message: 'By appointment on Marlow Lane, six days a week' }
  },


  /* ------------------------------------------------------------------ */
  /*  8. THE LACQUER SWATCH STRIP                                        */
  /*     Decorative nail chips used in the hero and as carousel dots.     */
  /* ------------------------------------------------------------------ */
  swatches: [
    { name: 'Bare Silk',     hex: '#EBD9D2' },
    { name: 'Blushed',       hex: '#E5AFA8' },
    { name: 'Rouge Atelier', hex: '#A33B4C' },
    { name: 'Malachite',     hex: '#1E5B55' },
    { name: 'Aubergine',     hex: '#3D1733' },
    { name: 'Gold Leaf',     hex: '#C2A15F' }
  ],


  /* ------------------------------------------------------------------ */
  /*  9. PAGES                                                           */
  /* ------------------------------------------------------------------ */
  pages: {

    /* ---------------------------- HOME ----------------------------- */
    home: {
      meta: {
        title: 'Nail atelier & lash studio in the Riverside District',
        description:
          'A small nail studio built around Russian manicures, builder gel and hand-painted art. Six technicians, one chair each, no rush. Book online.'
      },

      hero: {
        headline: ['A manicure that', 'outlasts the', 'occasion'],
        lede: 'Six technicians, one chair each, and two hours held for every booking. We do Russian manicures, builder gel and hand-painted art.',
        primaryCta:   { label: 'Book an appointment', href: '{{links.booking}}' },
        secondaryCta: { label: 'See the price list',  href: 'services.html' },
        image: {
          src: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?auto=format&fit=crop&w=900&q=80',
          alt: 'Hands with hand-painted navy and gold almond nails'
        },
        // Small credential line under the buttons.
        // PLACEHOLDER: a real rating, or '' to hide the card.
        trustLine: 'Rated 4.9 from 480 client reviews'
      },

      // The row of figures under the hero. 3 or 4 reads best.
      // PLACEHOLDER: ask the client for these before publishing.
      stats: [
        { figure: '9yrs',  label: 'In the Riverside District' },
        { figure: '6',     label: 'Technicians, all certified' },
        { figure: '120min', label: 'Standard booking window' },
        { figure: '4.9',   label: 'Average client rating' }
      ],

      intro: {
        heading: 'One client in the chair at a time',
        body: [
          'Lustre opened in 2017 with one rule we have never broken. A technician finishes one client before starting the next. We take fewer bookings than the salon down the road because of it, and our work lasts three to four weeks instead of ten.',
          'We autoclave every metal tool and log the batch against your booking. Files, buffers and liners are single-use, and we open them in front of you. The gels are Japanese, the rubber bases Korean, and we mix the pigments here.'
        ],
        image: {
          src: 'https://images.unsplash.com/photo-1787651344170-c2f81514934d?auto=format&fit=crop&w=800&q=80',
          alt: 'A pedicure chair and foot bath in the low-lit studio',
          focus: 'center 62%'
        },
        badge: { figure: '9', label: 'Years on Marlow Lane' },
        cta: { label: 'Read the full price list', href: 'services.html' }
      },

      // Shown on the home page only. Prices here should match services.html.
      featured: {
        heading: 'Where most people start',
        lede: 'Four treatments that cover nine out of ten bookings. The complete list, including lashes and waxing, is on the pricing page.',
        items: [
          {
            name: 'Russian manicure',
            price: '$50',
            duration: '75 min',
            description: 'Cuticle work done dry under an e-file, so colour sits flush to the skin and grows out clean.',
            image: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?auto=format&fit=crop&w=600&q=80',
            tag: 'Most booked'
          },
          {
            name: 'Builder gel overlay',
            price: '$50',
            duration: '90 min',
            description: 'A structural layer over the natural nail. For anyone whose polish chips in week one.',
            image: 'https://images.unsplash.com/photo-1630843599725-32ead7671867?auto=format&fit=crop&w=600&q=80',
            tag: ''
          },
          {
            name: 'Hand‑painted art',
            price: 'from $10',
            duration: '+30 min',
            description: 'Freehand work, chrome, and inlay. Priced per nail and quoted before we start.',
            image: 'https://images.unsplash.com/photo-1769687209448-025548dfca8b?auto=format&fit=crop&w=600&q=80',
            tag: ''
          },
          {
            name: 'Gel manicure & pedicure',
            price: '$75',
            duration: '120 min',
            description: 'Both services back to back in one visit, with a 20-minute foot soak between.',
            image: 'https://images.unsplash.com/photo-1612887390768-fb02affea7a6?auto=format&fit=crop&w=600&q=80',
            tag: 'Saves $4'
          }
        ],
        cta: { label: 'View all services and prices', href: 'services.html' }
      },

      why: {
        heading: 'Four things we do differently',
        lede: 'None of it is free, and it is most of why we cost more than the place down the road.',
        items: [
          {
            icon: 'bi-shield-check',
            title: 'Every tool is tracked',
            text: 'Metal tools go through a class-B autoclave, and we record the batch number against your booking. Files and buffers come out of a sealed pack in front of you. Take them home if you want them.'
          },
          {
            icon: 'bi-hourglass-split',
            title: 'Two hours a booking',
            text: 'We space bookings so nobody is finishing your nails while the next client waits. If your set runs long, it runs long.'
          },
          {
            icon: 'bi-droplet-half',
            title: 'Products you can look up',
            text: 'We name every brand we use and keep the ingredient sheets at the desk. Nothing goes into an unmarked bottle.'
          },
          {
            icon: 'bi-arrow-repeat',
            title: 'Fixed inside seven days, free',
            text: 'A nail that lifts or chips in the first week is our mistake. Come back and we repair it at no charge.'
          }
        ]
      },

      gallery: {
        heading: 'Recent work',
        lede: 'Photographed in the studio, unretouched, the day the set was finished.',
        images: [
          { src: 'https://images.unsplash.com/photo-1762373349045-c2decd4ec3f3?auto=format&fit=crop&w=700&q=80', alt: 'A French manicure, the hand holding a single daisy', caption: 'French, bare silk' },
          { src: 'https://images.unsplash.com/photo-1772322586785-3a34772cbc61?auto=format&fit=crop&w=700&q=80', alt: 'White nails finished with a marbled tip', caption: 'Freehand line work' },
          { src: 'https://images.unsplash.com/photo-1772322586702-73125782bd99?auto=format&fit=crop&w=700&q=80', alt: 'Nails in a blue-to-white ombre fade', caption: 'Ombre, winter blue' },
          { src: 'https://images.unsplash.com/photo-1770210257340-dc2b0f44642a?auto=format&fit=crop&w=700&q=80', alt: 'Almond nails in a warm gold mirror chrome', caption: 'Mirror chrome' },
          { src: 'https://images.unsplash.com/photo-1619607146034-5a05296c8f9a?auto=format&fit=crop&w=700&q=80', alt: 'The studio colour wall, lined with lacquer bottles', caption: 'The colour wall' },
          { src: 'https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2?auto=format&fit=crop&w=700&q=80', alt: 'A stiletto set set with flat-back crystals', caption: 'Crystals, stiletto set' }
        ],
        cta: { label: 'More on Instagram', href: '{{links.instagramFeed}}' }
      },

      // PLACEHOLDER REVIEWS. Written to show the layout. Replace with real
      // ones, quoted with the client's permission, or delete the section
      // from index.html.
      testimonials: {
        heading: 'What clients say',
        items: [
          {
            quote: 'I went three and a half weeks on a builder gel set with no lifting at all, which has never happened to me anywhere else. Mariam explained exactly why my nails were peeling and changed the prep.',
            name: 'Dana R.',
            detail: 'Builder gel overlay, client since 2021'
          },
          {
            quote: 'They quoted the art before touching my hands and the final price was the quote. No creeping add-ons, no being upsold a soak-off I did not need.',
            name: 'Priya S.',
            detail: 'Hand-painted art'
          },
          {
            quote: 'My nail beds were wrecked from a decade of acrylic. Six months of their builder gel and they are the healthiest they have ever been. Worth every dollar.',
            name: 'Coleen M.',
            detail: 'Russian manicure'
          },
          {
            quote: 'The thing that sold me was watching them open a brand new file from a sealed pack. Small thing. Tells you everything about how the rest of the place runs.',
            name: 'Jess T.',
            detail: 'Gel manicure & pedicure'
          }
        ]
      },

      cta: {
        heading: 'Chairs open most weekday mornings',
        body: 'Pick a technician and a time online, or call the studio and we will find you something. First-time clients get a 15-minute consultation built into the booking.',
        primaryCta:   { label: 'Book an appointment', href: '{{links.booking}}' },
        secondaryCta: { label: 'Call the studio',     href: 'tel:{{contact.phone}}' }
      }
    },


    /* -------------------------- SERVICES --------------------------- */
    services: {
      meta: {
        title: 'Services & price list',
        description:
          'Full price list for Lustre Nail Atelier: manicures, builder gel, artificial nails, pedicures, lashes, brows and waxing. Prices shown include everything but art.'
      },

      hero: {
        headline: 'Everything we do, and what it costs',
        lede: 'Prices include shaping, cuticle work, your choice of colour and a top coat. We quote nail art before we start, and add nothing at the desk.',
        image: {
          src: 'https://images.unsplash.com/photo-1759526997116-c8f4f2431869?auto=format&fit=crop&w=900&q=80',
          alt: 'Lacquer bottles pouring colour across a stone surface'
        }
      },

      // Each category becomes a filter chip and a menu block.
      categories: [
        {
          id: 'manicures',
          name: 'Manicures',
          blurb: 'All manicures include shaping, dry cuticle work, a hand massage and a top coat.',
          image: 'https://images.unsplash.com/photo-1772322586754-34c9e6f5be6f?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Classic manicure',            description: 'Shape, cuticle work, regular polish.',                       duration: '45 min', price: '$28' },
            { name: 'Gel manicure',                description: 'As above, finished in gel. Two to three weeks of wear.',     duration: '60 min', price: '$38', tag: 'Most booked' },
            { name: 'Russian manicure',            description: 'Dry e-file cuticle work. Colour sits flush to the skin.',    duration: '75 min', price: '$50' },
            { name: 'Builder gel overlay',         description: 'A structural layer over the natural nail.',                  duration: '90 min', price: '$50' },
            { name: 'Rubber base gel manicure',    description: 'For thin or flexible nails that break at the free edge.',    duration: '75 min', price: '$50' },
            { name: 'Japanese builder gel',        description: 'Hard gel built on the natural nail, filed to shape.',        duration: '105 min', price: '$70' },
            { name: 'Men\'s grooming manicure',    description: 'Shape, cuticle work, buffed matte finish.',                  duration: '40 min', price: '$30' }
          ]
        },
        {
          id: 'pedicures',
          name: 'Pedicures',
          blurb: 'Every pedicure starts with a 15-minute soak. Liners are single-use.',
          image: 'https://images.unsplash.com/photo-1664643411326-6c589531be3c?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Classic pedicure',            description: 'Soak, shape, cuticle work, callus smoothing, polish.',       duration: '50 min', price: '$32' },
            { name: 'Gel pedicure',                description: 'The classic, finished in gel.',                              duration: '65 min', price: '$42' },
            { name: 'Russian pedicure',            description: 'Dry work with an e-file. Best for heavy callus.',            duration: '80 min', price: '$62' },
            { name: 'Gel manicure & gel pedicure', description: 'Both services in one visit.',                                duration: '120 min', price: '$75', tag: 'Saves $5' },
            { name: 'Express toe polish',          description: 'Shape and colour only, no soak.',                            duration: '25 min', price: '$20' }
          ]
        },
        {
          id: 'extensions',
          name: 'Extensions',
          blurb: 'We measure length from the shortest tip. Extra-long sets carry a surcharge, listed in the notes below.',
          image: 'https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Gel-X soft gel full set',     description: 'Pre-shaped tips bonded with soft gel. The gentlest extension we offer.', duration: '105 min', price: '$70' },
            { name: 'Gel-X refill',                description: 'Infill and rebalance at two to three weeks.',                 duration: '90 min', price: '$62' },
            { name: 'Acrylic full set',            description: 'Finished with gel colour.',                                   duration: '110 min', price: '$70' },
            { name: 'Acrylic refill',              description: 'Infill, rebalance, fresh colour.',                            duration: '90 min', price: '$62' },
            { name: 'Polygel full set',            description: 'Lighter than acrylic, stronger than soft gel.',                duration: '120 min', price: '$85' },
            { name: 'Polygel refill',              description: '',                                                            duration: '95 min', price: '$72' },
            { name: 'Dip powder on natural nails', description: 'No lamp. Sealed with an activator.',                           duration: '70 min', price: '$55' },
            { name: 'Single nail repair',          description: 'One broken nail rebuilt and colour-matched.',                  duration: '20 min', price: '$12' }
          ]
        },
        {
          id: 'art',
          name: 'Nail art',
          blurb: 'Priced per nail and quoted before we begin. Bring a reference photo if you have one.',
          image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Simple art',       description: 'French tip, single line, one accent nail.',          duration: '+10 min', price: 'from $5 / nail' },
            { name: 'Freehand art',     description: 'Hand-painted detail, florals, line work.',           duration: '+30 min', price: 'from $10 / nail' },
            { name: 'Chrome or mirror', description: 'Powder-buffed finish across the full set.',           duration: '+20 min', price: '$15 / set' },
            { name: 'Cat eye magnetic', description: 'Magnetic pigment, full set.',                         duration: '+15 min', price: '$12 / set' },
            { name: 'Inlay & encapsulation', description: 'Foil, flake or dried flower sealed under gel.',  duration: '+40 min', price: 'from $12 / nail' },
            { name: 'Gems & charms',    description: 'Flat-back crystals or 3D charms, set in gel.',        duration: '+15 min', price: 'from $3 / piece' }
          ]
        },
        {
          id: 'lashes',
          name: 'Lashes & brows',
          blurb: 'We patch test 24 hours before a first lash appointment. It is free and takes five minutes.',
          image: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Classic lash full set',  description: 'One extension per natural lash.',          duration: '120 min', price: '$120' },
            { name: 'Hybrid lash full set',   description: 'A mix of classic and volume fans.',        duration: '135 min', price: '$150' },
            { name: 'Volume lash full set',   description: 'Handmade fans, 3D to 6D.',                 duration: '150 min', price: '$170' },
            { name: 'Lash refill (2 weeks)',  description: '',                                         duration: '75 min',  price: '$75' },
            { name: 'Lash refill (3 weeks)',  description: '',                                         duration: '95 min',  price: '$105' },
            { name: 'Lash lift & tint',       description: 'For anyone who wants their own lashes up.', duration: '60 min',  price: '$85' },
            { name: 'Brow lamination',        description: 'Includes shaping.',                        duration: '55 min',  price: '$80' },
            { name: 'Brow shape & tint',      description: 'Wax or thread, your choice.',              duration: '30 min',  price: '$35' }
          ]
        },
        {
          id: 'waxing',
          name: 'Waxing',
          blurb: 'Hard wax on the face and intimate areas, strip wax elsewhere.',
          image: 'https://images.unsplash.com/photo-1674049406179-d7bf2c263e71?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Lip or chin',  description: '',                       duration: '10 min', price: '$12' },
            { name: 'Full face',    description: 'Lip, chin, cheeks, brow shaping.', duration: '35 min', price: '$65' },
            { name: 'Underarm',     description: '',                       duration: '15 min', price: '$22' },
            { name: 'Half leg',     description: 'Knee down.',             duration: '30 min', price: '$40' },
            { name: 'Full leg',     description: '',                       duration: '55 min', price: '$68' },
            { name: 'Bikini line',  description: '',                       duration: '20 min', price: '$35' },
            { name: 'Brazilian',    description: '',                       duration: '40 min', price: '$62' }
          ]
        },
        {
          id: 'removal',
          name: 'Soak-off',
          blurb: 'Free when you are having a new set put on the same day.',
          image: 'https://images.unsplash.com/photo-1775500835259-d3b3f6d6e2f2?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Gel polish removal',              description: 'Free with any new service.',  duration: '15 min', price: '$8' },
            { name: 'Builder gel or hard gel removal', description: '',                            duration: '30 min', price: '$18' },
            { name: 'Acrylic or dip removal',          description: '',                            duration: '35 min', price: '$20' },
            { name: 'Removal with a new set booked',   description: 'Any product.',                duration: '',       price: 'Free' }
          ]
        }
      ],

      // Small print under the menu. Add or remove rows freely.
      notes: {
        heading: 'Before you book',
        items: [
          { title: 'Length surcharge', text: 'Short and medium sets are the listed price. Long adds $10, extra-long adds $18. We measure from the shortest tip before we start.' },
          { title: 'Deposits',         text: 'A $20 deposit holds any appointment over 90 minutes. It comes off the final bill.' },
          { title: 'Running late',     text: 'We hold your chair for 15 minutes. After that we may need to shorten the service to protect the next booking.' },
          { title: 'Cancellations',    text: 'Free up to 24 hours before. Inside 24 hours we keep the deposit.' },
          { title: 'Payment',          text: 'Cash, all major cards, Apple Pay and Google Pay. We never add gratuity automatically.' }
        ]
      },

      faq: {
        heading: 'Questions we get asked',
        items: [
          {
            q: 'What is a Russian manicure, and why does it cost more?',
            a: 'We work the cuticle area dry with a fine e-file instead of soaking it and pushing it back. It takes longer and needs a technician trained for it. Colour then sits flush against the skin, so the grow-out line takes an extra week or more to show.'
          },
          {
            q: 'Is builder gel better than acrylic?',
            a: 'They do different jobs. Builder gel is lighter and more flexible, so it suits natural nails that need reinforcing. Acrylic is harder and holds extreme length better. If you are growing out damage, we will usually steer you towards builder gel.'
          },
          {
            q: 'How long should a set actually last?',
            a: 'Three to four weeks for builder gel and extensions, two to three for a gel manicure. If yours lifts inside seven days, bring it back and we fix it free. That one is on our prep.'
          },
          {
            q: 'Do you take walk-ins?',
            a: 'When a chair is free, yes, but most days it is not. Call ahead rather than making the trip. Weekday mornings are your best chance.'
          },
          {
            q: 'Can I bring a reference photo?',
            a: 'Please do. It is the fastest way to agree on shape, length and finish, and it lets us quote the art before we start.'
          },
          {
            q: 'What if I am pregnant or have a nail condition?',
            a: 'Tell us when you book. We ventilate for acrylic work and can switch to odour-free systems. If we see anything that looks like a fungal or bacterial infection we will not polish over it. We will say so, and ask you to see a doctor first.'
          }
        ]
      },

      cta: {
        heading: 'Found what you were after?',
        body: 'Book the service directly, or send us a photo and we will tell you what it needs and what it will cost.',
        primaryCta:   { label: 'Book an appointment', href: '{{links.booking}}' },
        secondaryCta: { label: 'Ask us first',        href: 'contact.html' }
      }
    },


    /* --------------------------- CONTACT --------------------------- */
    contact: {
      meta: {
        title: 'Contact & find us',
        description:
          'Lustre Nail Atelier, 24 Marlow Lane, Riverside District. Call (555) 0137-024, email hello@lustrenailatelier.com, or send us a message.'
      },

      hero: {
        headline: 'Come and see the studio',
        lede: 'We are a first-floor studio on Marlow Lane, above the florist. Buzz 2 and someone will come down.'
      },

      form: {
        heading: 'Send us a message',
        lede: 'Tell us what you are after and we will come back with a time and a price. Photos help.',
        submitLabel: 'Send message',
        successTitle: 'Message sent',
        successBody: 'Thanks. We have your message and will reply within one business day.',
        // Where the form posts. Leave '' for the built-in demo mode, which
        // validates and shows the success panel without sending anything.
        // Paste a Formspree / Basin / Netlify endpoint to go live.
        endpoint: '',
        fields: [
          { name: 'name',    label: 'Your name',     type: 'text',   required: true,  width: 6,  placeholder: '' },
          { name: 'phone',   label: 'Phone',         type: 'tel',    required: true,  width: 6,  placeholder: '' },
          { name: 'email',   label: 'Email',         type: 'email',  required: true,  width: 12, placeholder: '' },
          { name: 'service', label: 'What are you after?', type: 'select', required: false, width: 12,
            options: ['Not sure yet, tell me what I need', 'Manicure', 'Pedicure', 'Extensions', 'Nail art', 'Lashes or brows', 'Waxing'] },
          { name: 'message', label: 'Message',       type: 'textarea', required: true, width: 12, rows: 5,
            placeholder: 'Dates that suit you, the look you want, anything we should know about your nails.' }
        ],
        consent: {
          show: true,
          text: 'I agree to Lustre contacting me about this enquiry by phone, text or email.'
        }
      },

      // The three detail cards beside the form.
      details: {
        heading: 'Studio details',
        parkingNote: 'Metered street parking on Marlow Lane. The Riverside Street station is a four-minute walk.',
        accessNote: 'Step-free entry at the side door on Wren Place. Ring ahead and we will meet you there.'
      },

      map: {
        heading: 'Find us on Marlow Lane',
        zoom: 15
      }
    }
  },


  /* ------------------------------------------------------------------ */
  /*  10. FOOTER                                                         */
  /* ------------------------------------------------------------------ */
  footer: {
    about: 'A six-chair nail and lash studio on Marlow Lane. Russian manicures, builder gel and hand-painted art, by appointment since 2017.',
    columns: [
      {
        heading: 'Services',
        links: [
          { label: 'Manicures',  href: 'services.html#manicures' },
          { label: 'Pedicures',  href: 'services.html#pedicures' },
          { label: 'Extensions', href: 'services.html#extensions' },
          { label: 'Nail art',   href: 'services.html#art' },
          { label: 'Lashes & brows', href: 'services.html#lashes' }
        ]
      },
      {
        heading: 'Studio',
        links: [
          { label: 'Recent work', href: 'index.html#gallery' },
          { label: 'Price list',  href: 'services.html' },
          { label: 'Before you book', href: 'services.html#notes' },
          { label: 'Contact',     href: 'contact.html' }
        ]
      }
    ],
    legal: [
      { label: 'Privacy policy', href: '#' },
      { label: 'Terms',          href: '#' }
    ],
    // {{year}} is replaced with the current year.
    copyright: '© {{year}} Lustre Nail Atelier Ltd. All rights reserved.',
    credit: { label: '', href: '' }   // e.g. { label: 'Site by Studio X', href: '...' }
  }
};
