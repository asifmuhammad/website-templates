/* ==========================================================================
   SITE CONFIG. The only file you need to edit for a new client.
   --------------------------------------------------------------------------
   Everything on every page reads from this object: brand, colours, fonts,
   SEO, copy, the menu, hours, links. Change a value here and the whole site
   follows. You should not need to open the HTML or CSS.

   See README.md for a step-by-step walkthrough.
   --------------------------------------------------------------------------
   PLACEHOLDER CONTENT. Every value below describes an invented restaurant.
   It does not exist. Before this goes live for a real client, replace all of
   it, and in particular these, which are claims about a business and are not
   yours to invent:

     pages.home.stats               years trading, covers, shapes cut
     pages.home.testimonials.items  four reviews, written for the layout
     pages.menu.courses             every dish and every price
     contact, hours, links          address, phone, email, booking URL

   Ask the client for the real figures, or delete the section. Publishing an
   invented review or award is a false statement about a real business, and in
   most places it is also illegal advertising. A menu price that is wrong is a
   problem at the till, so have the client sign the list off. The photographs
   are Unsplash stock of other kitchens; a restaurant's gallery should show
   its own room and its own food.

   Phone numbers use the 555-01xx range, which is reserved for fiction.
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
    name: 'Trattoria Verdello',
    shortName: 'Verdello',
    legalName: 'Verdello Hospitality LLC',
    tagline: 'Pasta, fire and a garden',
    establishedYear: 2014,
    priceRange: '$$$',

    logo: {
      type: 'text',
      text: 'Verdello',
      mark: '',
      src: '',
      alt: 'Trattoria Verdello',
      height: 34
    },

    favicon: '🍅'
  },


  /* ------------------------------------------------------------------ */
  /*  2. SEO. Per-page titles live in pages.*.meta further down          */
  /* ------------------------------------------------------------------ */
  seo: {
    titleTemplate: '%s | Trattoria Verdello',
    defaultDescription:
      'Trattoria Verdello is a neighbourhood Italian kitchen with a wood oven and a walled garden. Hand-rolled pasta, Neapolitan pizza and a short Italian wine list. Book a table.',
    keywords: 'italian restaurant, trattoria, fresh pasta, wood-fired pizza, private dining, garden dining',
    author: 'Trattoria Verdello',
    ogImage: 'https://images.unsplash.com/photo-1776763255189-3c8237aec808?auto=format&fit=crop&w=1200&q=80',
    siteUrl: 'https://example.com',
    locale: 'en_US',
    themeColor: '#1F4A33',
    schemaType: 'Restaurant',
    servesCuisine: 'Italian',
    twitterHandle: ''
  },


  /* ------------------------------------------------------------------ */
  /*  3. THEME. Colours, fonts, shape                                    */
  /* ------------------------------------------------------------------ */
  theme: {
    colors: {
      ink:       '#1F4A33',   // basil, the dominant dark ground
      inkDeep:   '#14301F',   // the darkest value, for the footer
      shell:     '#FBF9F3',   // chalk, the light ground
      shellWarm: '#EFE9DC',   // chalk one step down, for alternate bands
      primary:   '#E6A024',   // saffron, the brand colour
      accent:    '#C0392B',   // tomato, for prices and small marks
      secondary: '#6E7F4F',   // olive, for badges and focus rings
      body:      '#3C4A40',   // body text on light grounds
      bodyLight: '#CFDCCB'    // body text on dark grounds
    },

    fonts: {
      display: { family: 'Fraunces', weights: '400;500;600;700', fallback: 'Georgia, serif' },
      body:    { family: 'Manrope',  weights: '300;400;500;600', fallback: 'Helvetica, Arial, sans-serif' },
      displayScale: 1
    },

    shape: {
      radius: '3px',
      radiusLg: '14px',
      maxWidth: '1240px',
      // The cement-tile motif. Size of one tile in the repeating pattern.
      tile: '38px'
    },

    animations: true
  },


  /* ------------------------------------------------------------------ */
  /*  4. CONTACT                                                         */
  /* ------------------------------------------------------------------ */
  contact: {
    phone: '+15550142880',
    phoneDisplay: '(555) 0142-880',
    email: 'ciao@trattoriaverdello.com',
    eventsEmail: 'events@trattoriaverdello.com',
    whatsapp: '',

    address: {
      line1: '41 Pelham Row',
      line2: 'Garden entrance on Dell Street',
      city: 'Riverside District',
      state: 'NY',
      zip: '11211',
      country: 'United States',
      // What the map searches for. The street above is invented, so this points
      // at a real neighbourhood to keep the embed from landing in the ocean.
      // Replace both with the client's real address.
      mapQuery: '41 Pelham Row, Brooklyn, NY 11211',
      mapEmbedSrc: ''                 // paste a Google Maps embed URL to override
    },

    responseNote: 'For tables of six or fewer, booking online is faster than emailing. For anything larger, write to us and a real person will answer.'
  },


  /* ------------------------------------------------------------------ */
  /*  5. OPENING HOURS                                                   */
  /* ------------------------------------------------------------------ */
  hours: {
    rows: [
      { days: 'Monday',            time: 'Closed', closed: true },
      { days: 'Tuesday – Thursday', time: '5:30 pm – 10:30 pm' },
      { days: 'Friday',            time: '5:30 pm – 11:30 pm' },
      { days: 'Saturday',          time: '11:00 am – 11:30 pm' },
      { days: 'Sunday',            time: '11:00 am – 9:00 pm' }
    ],
    note: 'Lunch on Saturday and Sunday only, 11:00 am to 3:00 pm. The garden stays open an hour past the kitchen.',
    schema: ['Tu-Th 17:30-22:30', 'Fr 17:30-23:30', 'Sa 11:00-23:30', 'Su 11:00-21:00']
  },


  /* ------------------------------------------------------------------ */
  /*  6. LINKS                                                           */
  /* ------------------------------------------------------------------ */
  links: {
    booking: 'https://example.com/reserve',   // OpenTable / Resy / SevenRooms
    bookingLabel: 'Book a table',
    delivery: 'https://example.com/order',
    deliveryLabel: 'Order to collect',
    giftCards: '',
    instagramFeed: 'https://instagram.com/'
  },

  social: [
    { label: 'Instagram', icon: 'bi-instagram', url: 'https://instagram.com/' },
    { label: 'Facebook',  icon: 'bi-facebook',  url: 'https://facebook.com/' },
    { label: 'TripAdvisor', icon: 'bi-geo-alt', url: 'https://tripadvisor.com/' }
  ],


  /* ------------------------------------------------------------------ */
  /*  7. NAVIGATION. Add or remove items freely                          */
  /* ------------------------------------------------------------------ */
  nav: {
    items: [
      { label: 'Home',    href: 'index.html' },
      { label: 'Menu',    href: 'menu.html' },
      { label: 'Garden',  href: 'index.html#garden' },
      { label: 'Visit',   href: 'contact.html' }
    ],
    topBar: { show: true, message: 'Dinner Tuesday to Sunday. Weekend lunch from 11. The garden is open.' }
  },


  /* ------------------------------------------------------------------ */
  /*  8. PAGES                                                           */
  /* ------------------------------------------------------------------ */
  pages: {

    /* ---------------------------- HOME ----------------------------- */
    home: {
      meta: {
        title: 'Italian kitchen and garden in the Riverside District',
        description:
          'Hand-rolled pasta, a wood oven and a walled garden that seats forty. Dinner Tuesday to Sunday, weekend lunch, private dining for up to twenty-four.'
      },

      hero: {
        headline: ['Pasta rolled', 'at four, eaten', 'at seven'],
        lede: 'A forty-seat room and a walled garden behind it. One pasta maker, one wood oven, and a list of about ninety Italian wines that we actually drink.',
        primaryCta:   { label: 'Book a table',   href: '{{links.booking}}' },
        secondaryCta: { label: 'Read the menu',  href: 'menu.html' },
        image: {
          src: 'https://images.unsplash.com/photo-1776763255189-3c8237aec808?auto=format&fit=crop&w=1100&q=80',
          alt: 'The dining room at dusk, with arched windows and banquette seating'
        }
      },

      // PLACEHOLDER: ask the client for these before publishing.
      stats: [
        { figure: '12', label: 'Years on Pelham Row' },
        { figure: '9', label: 'Pasta shapes cut daily' },
        { figure: '40', label: 'Seats in the garden' },
        { figure: '90', label: 'Italian wines, all by the glass' }
      ],

      story: {
        heading: 'A small kitchen that makes its own pasta',
        body: [
          'Verdello started in 2014 as a twenty-seat room with one oven. We knocked through to the yard behind in 2019, planted it, and the garden is now the half of the restaurant people ask for.',
          'Nina rolls pasta every afternoon from two until five. Nine shapes, cut for whatever came in that morning. When a shape runs out it is gone for the night, which annoys people, and we have made our peace with that.'
        ],
        image: {
          src: 'https://images.unsplash.com/photo-1580913408169-a3c8adf49cdd?auto=format&fit=crop&w=900&q=80',
          alt: 'Hands cutting sheets of fresh pasta on a floured wooden board',
          focus: 'center 50%'
        },
        cta: { label: 'See the full menu', href: 'menu.html' }
      },

      dishes: {
        heading: 'What we are known for',
        lede: 'Four plates that have stayed on the menu since we opened, mostly because taking them off causes trouble.',
        items: [
          {
            name: 'Tagliatelle al ragù',
            price: '$29',
            note: 'On since 2014',
            description: 'Beef shin and pork shoulder, five hours, no tomato until the last twenty minutes.',
            image: 'https://images.unsplash.com/photo-1600803907087-f56d462fd26b?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'Margherita',
            price: '$21',
            note: '',
            description: 'Dough left three days. San Marzano, fior di latte, basil in after the oven.',
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'Tagliere Verdello',
            price: '$34',
            note: 'To share',
            description: 'Whatever is best on the slicer that week, with pickles and focaccia.',
            image: 'https://images.unsplash.com/photo-1773517906154-f98ddb122263?auto=format&fit=crop&w=700&q=80'
          },
          {
            name: 'Tiramisù',
            price: '$13',
            note: 'Made at noon',
            description: 'Savoiardi soaked in espresso and marsala. Set for six hours, not overnight.',
            image: 'https://images.unsplash.com/photo-1785389593866-a6f454865756?auto=format&fit=crop&w=700&q=80'
          }
        ],
        cta: { label: 'Read the whole menu', href: 'menu.html' }
      },

      garden: {
        heading: 'The garden, and what you can do with it',
        body: 'Forty seats under a retractable roof, heated from October. We hold it for walk-ins on weeknights and book it out for groups the rest of the time.',
        items: [
          { title: 'A table in the garden', text: 'Bookable like any other table, weather permitting. We will call you if we have to move you inside.' },
          { title: 'Half the garden, up to 24', text: 'Separated by the planting, not a wall, so you still hear the room. Set menu from $65 a head.' },
          { title: 'The whole garden, up to 40', text: 'Standing or seated. Minimum spend applies on Friday and Saturday.' },
          { title: 'The whole restaurant, 86', text: 'Both rooms and the garden. We have done weddings, wakes and one film shoot.' }
        ],
        images: [
          { src: 'https://images.unsplash.com/photo-1784104661835-e467d77a7a81?auto=format&fit=crop&w=800&q=80', alt: 'The walled garden, with planting along an iron gate and tables set beneath' },
          { src: 'https://images.unsplash.com/photo-1773327275715-d3b43141fa29?auto=format&fit=crop&w=800&q=80', alt: 'Tables and chairs set between clipped hedges in the garden' }
        ],
        cta: { label: 'Enquire about a group', href: 'contact.html#events' }
      },

      gallery: {
        heading: 'The room, the garden, the food',
        lede: 'Photographed over one week in September. Nothing styled, nothing borrowed.',
        images: [
          { src: 'https://images.unsplash.com/photo-1765360773028-6affda725695?auto=format&fit=crop&w=800&q=80', alt: 'Tables laid with white cloths under pendant lights', caption: 'The front room' },
          { src: 'https://images.unsplash.com/photo-1767065583952-e932c354bca6?auto=format&fit=crop&w=800&q=80', alt: 'A portion of lasagne lifted from the dish', caption: 'Lasagne, Sunday only' },
          { src: 'https://images.unsplash.com/photo-1773418528879-1270556999e5?auto=format&fit=crop&w=800&q=80', alt: 'Cured meats and cheese laid out on a board', caption: 'The slicer' },
          { src: 'https://images.unsplash.com/photo-1786209677036-1580ca1b280d?auto=format&fit=crop&w=800&q=80', alt: 'A long table set with glasses, the bar lit behind it', caption: 'Set for twenty-four' },
          { src: 'https://images.unsplash.com/photo-1766232333746-b0a2697d6d0d?auto=format&fit=crop&w=800&q=80', alt: 'Tiramisu dusted with cocoa in a round dish', caption: 'Before service' },
          { src: 'https://images.unsplash.com/photo-1770678724670-155587ca1bb7?auto=format&fit=crop&w=800&q=80', alt: 'Spaghetti twirled onto a spoon', caption: 'Nina, four o\'clock' }
        ],
        cta: { label: 'More on Instagram', href: '{{links.instagramFeed}}' }
      },

      // PLACEHOLDER REVIEWS. Written to show the layout. Replace with real
      // ones, quoted with the client's permission, or delete the section
      // from index.html.
      testimonials: {
        heading: 'What people tell us',
        items: [
          {
            quote: 'We came for an anniversary and got sat in the garden on a cold night. They had the heaters on and blankets over the backs of the chairs before we asked. The ragu is the best I have had outside Bologna.',
            name: 'Marguerite O.',
            detail: 'Dinner in the garden'
          },
          {
            quote: 'Booked the private room for my father\'s seventieth, twenty-two of us. They let us run the set menu past him first so he thought he had chosen it. He still thinks that.',
            name: 'Tomas L.',
            detail: 'Private dining'
          },
          {
            quote: 'They were out of the pappardelle by half eight and the waiter told us straight away instead of letting us order it. Small thing, but it is why we keep going back.',
            name: 'Ade F.',
            detail: 'Friday dinner'
          },
          {
            quote: 'The wine list is short and every single thing on it is good. I have stopped reading it and just ask what they are excited about.',
            name: 'Priya N.',
            detail: 'Regular since 2018'
          }
        ]
      },

      cta: {
        heading: 'Tables open at 5:30, Tuesday to Sunday',
        body: 'Book online for six or fewer. Call us if it is tonight, if there are more of you, or if you want the garden.',
        primaryCta:   { label: 'Book a table',    href: '{{links.booking}}' },
        secondaryCta: { label: 'Call the restaurant', href: 'tel:{{contact.phone}}' }
      }
    },


    /* ---------------------------- MENU ----------------------------- */
    menu: {
      meta: {
        title: 'Menu',
        description:
          'The Verdello menu: antipasti, nine hand-cut pasta shapes, wood-fired pizza, secondi, dolci and an all-Italian wine list. Prices shown, changed with the seasons.'
      },

      hero: {
        headline: 'The menu, written on a Tuesday',
        lede: 'It changes most weeks. Pasta shapes depend on what came in that morning, and when one runs out it is gone for the night. Prices here are kept current.',
        image: {
          src: 'https://images.unsplash.com/photo-1776678051632-70a36a28ccb6?auto=format&fit=crop&w=1400&q=80',
          alt: 'A long table laid up for a large party, seen from above',
          focus: 'center 40%'
        }
      },

      courses: [
        {
          id: 'antipasti',
          name: 'Antipasti',
          blurb: 'Made to be put in the middle and argued over.',
          image: 'https://images.unsplash.com/photo-1773418528879-1270556999e5?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Focaccia, new oil',        description: 'Baked to order, so give it fifteen minutes.', price: '$9', tag: '' },
            { name: 'Olive ascolane',           description: 'Stuffed, crumbed and fried. Six.',             price: '$14', tag: '' },
            { name: 'Burrata, winter tomato',   description: 'Puglian burrata, confit tomato, basil oil.',   price: '$19', tag: 'v' },
            { name: 'Vitello tonnato',          description: 'Rose veal, tuna and caper sauce, fried capers.', price: '$22', tag: '' },
            { name: 'Tagliere Verdello',        description: 'Whatever is best on the slicer, pickles, focaccia.', price: '$34', tag: 'To share' },
            { name: 'Carciofi alla giudia',     description: 'Flattened and fried whole. Winter only.',      price: '$17', tag: 'v' }
          ]
        },
        {
          id: 'pasta',
          name: 'Pasta',
          blurb: 'Nine shapes, cut between two and five each afternoon. When a shape is gone, it is gone.',
          image: 'https://images.unsplash.com/photo-1770678724670-155587ca1bb7?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Cacio e pepe',             description: 'Tonnarelli, pecorino romano, a lot of pepper.', price: '$24', tag: 'v' },
            { name: 'Tagliatelle al ragù',      description: 'Beef shin and pork shoulder, five hours.',      price: '$29', tag: 'On since 2014' },
            { name: 'Pappardelle, duck',        description: 'Leg braised in red wine, orange peel, bay.',    price: '$31', tag: '' },
            { name: 'Cappelletti in brodo',     description: 'Filled with capon. A small plate, a clear broth.', price: '$26', tag: '' },
            { name: 'Gnocchi, gorgonzola',      description: 'Potato gnocchi, gorgonzola dolce, walnut.',     price: '$25', tag: 'v' },
            { name: 'Linguine, clams',          description: 'Vongole, white wine, chilli, parsley.',         price: '$32', tag: '' },
            { name: 'Lasagne della domenica',   description: 'Sunday only, until it runs out.',               price: '$27', tag: 'Sun' },
            { name: 'Ravioli, pumpkin',         description: 'Amaretti, brown butter, sage. Autumn only.',    price: '$27', tag: 'v' },
            { name: 'Half portion, any pasta',  description: 'Order as a first course.',                      price: 'Half price', tag: '' }
          ]
        },
        {
          id: 'pizza',
          name: 'From the oven',
          blurb: 'Dough left three days. The oven runs at about 450C, so they take ninety seconds.',
          image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Marinara',   description: 'Tomato, garlic, oregano, oil. No cheese.',          price: '$16', tag: 've' },
            { name: 'Margherita', description: 'San Marzano, fior di latte, basil after the oven.',  price: '$21', tag: 'v' },
            { name: 'Diavola',    description: 'Spianata piccante, chilli honey if you want it.',    price: '$24', tag: '' },
            { name: 'Ortolana',   description: 'Whatever is in the garden, grilled.',                price: '$23', tag: 'v' },
            { name: 'Quattro formaggi', description: 'Fior di latte, gorgonzola, pecorino, taleggio.', price: '$25', tag: 'v' },
            { name: 'Tartufo',    description: 'Taleggio, mushroom, truffle. Priced on the day.',     price: 'Market', tag: 'v' }
          ]
        },
        {
          id: 'secondi',
          name: 'Secondi',
          blurb: 'For the table or for one. The sides are not included, which people tell us often.',
          image: 'https://images.unsplash.com/photo-1600803907087-f56d462fd26b?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Branzino al forno',    description: 'Whole, salt-baked, filleted at the table. For two.', price: '$58', tag: 'For 2' },
            { name: 'Bistecca, 700g',       description: 'Dry-aged sirloin, rosemary, lemon. For two.',        price: '$96', tag: 'For 2' },
            { name: 'Pollo al mattone',     description: 'Half chicken under a brick, garlic, chilli.',        price: '$34', tag: '' },
            { name: 'Melanzane alla parmigiana', description: 'Baked in the oven, served in the dish.',        price: '$26', tag: 'v' },
            { name: 'Contorni',             description: 'Greens, roast potatoes or chicory. Each.',           price: '$9', tag: '' }
          ]
        },
        {
          id: 'dolci',
          name: 'Dolci',
          blurb: 'Made in the morning. When they go, they go.',
          image: 'https://images.unsplash.com/photo-1768225385872-03945d45a0d3?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Tiramisù',            description: 'Espresso and marsala. Set six hours, not overnight.', price: '$13', tag: '' },
            { name: 'Panna cotta',         description: 'Vanilla, with whatever fruit is in.',                 price: '$12', tag: '' },
            { name: 'Affogato',            description: 'Fior di latte gelato, a shot over the top.',          price: '$10', tag: '' },
            { name: 'Torta caprese',       description: 'Flourless almond and chocolate.',                     price: '$12', tag: 'gf' },
            { name: 'Cheese, three',       description: 'From the counter, with mostarda.',                    price: '$18', tag: '' }
          ]
        },
        {
          id: 'bere',
          name: 'To drink',
          blurb: 'Every wine on the list is Italian and every one is available by the glass. The full list is at the table.',
          image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80',
          items: [
            { name: 'Wine by the glass',     description: 'About ninety open at any time.',             price: 'from $11', tag: '' },
            { name: 'Wine by the bottle',    description: 'Italy only. Mark-up is a flat $28 over cost.', price: 'from $38', tag: '' },
            { name: 'Negroni',               description: 'Made in batch, rested two weeks, served over one rock.', price: '$15', tag: '' },
            { name: 'Americano',             description: 'Campari, vermouth, soda. The one to start with.', price: '$13', tag: '' },
            { name: 'Amari',                 description: 'Twenty-odd bottles. Ask and we will guess well.', price: 'from $9', tag: '' },
            { name: 'Coffee',                description: 'Espresso, macchiato, or a proper cappuccino before noon.', price: 'from $4', tag: '' }
          ]
        }
      ],

      // Keys for the tags used above. Add your own freely.
      legend: [
        { key: 'v',  label: 'Vegetarian' },
        { key: 've', label: 'Vegan' },
        { key: 'gf', label: 'Made without gluten' }
      ],

      notes: {
        heading: 'Things worth knowing',
        items: [
          { title: 'Allergies',    text: 'Tell the person who takes your order, not the booking note. The kitchen handles wheat, nuts, dairy and shellfish in one room, so we will be honest about what we cannot guarantee.' },
          { title: 'Service',      text: 'A 20 per cent charge is added for tables of eight or more, and it goes to the floor and kitchen. Nothing is added for smaller tables.' },
          { title: 'Running out',  text: 'Pasta shapes and dolci are made in fixed quantities each day. We would rather run out than hold food over.' },
          { title: 'Corkage',      text: '$30 a bottle, two bottles a table, not on Friday or Saturday.' },
          { title: 'Children',     text: 'Welcome. Half portions of any pasta, and the kitchen will plate something plain on request.' },
          { title: 'Raw and undercooked', text: 'Some dishes are served raw or lightly cooked. Eating them carries a risk, more so if you are pregnant, elderly or immunocompromised.' }
        ]
      },

      cta: {
        heading: 'Hungry now?',
        body: 'Book a table, or order a few things to collect on your way home.',
        primaryCta:   { label: 'Book a table', href: '{{links.booking}}' },
        secondaryCta: { label: 'Order to collect', href: '{{links.delivery}}' }
      }
    },


    /* --------------------------- CONTACT --------------------------- */
    contact: {
      meta: {
        title: 'Visit and book',
        description:
          'Trattoria Verdello, 41 Pelham Row, Riverside District. Book online, call (555) 0142-880, or write to us about a group in the garden.'
      },

      hero: {
        headline: 'Pelham Row, the green door',
        lede: 'Two doors along from the launderette. If the front looks full, walk round to Dell Street and come in through the garden.'
      },

      form: {
        heading: 'About a group, or anything else',
        lede: 'For a table of six or fewer, booking online is faster. Use this for larger groups, the garden, private dining, or if something needs explaining.',
        submitLabel: 'Send enquiry',
        successTitle: 'Enquiry sent',
        successBody: 'Thanks. Someone will read this properly and reply within one working day.',
        endpoint: '',
        fields: [
          { name: 'name',    label: 'Your name',  type: 'text',  required: true,  width: 6, placeholder: '' },
          { name: 'phone',   label: 'Phone',      type: 'tel',   required: true,  width: 6, placeholder: '' },
          { name: 'email',   label: 'Email',      type: 'email', required: true,  width: 12, placeholder: '' },
          { name: 'occasion', label: 'What is it for?', type: 'select', required: false, width: 6,
            options: ['A table for more than six', 'The garden', 'Private dining', 'A whole-restaurant booking', 'Something else'] },
          { name: 'guests',  label: 'How many people?', type: 'text', required: false, width: 6, placeholder: 'Roughly is fine' },
          { name: 'message', label: 'Tell us about it', type: 'textarea', required: true, width: 12, rows: 5,
            placeholder: 'Dates, rough timing, anything we should know about allergies or access.' }
        ],
        consent: {
          show: true,
          text: 'I agree to Verdello contacting me about this enquiry by phone or email.'
        }
      },

      details: {
        heading: 'Finding us',
        parkingNote: 'No car park. Street parking is free after 7pm. Pelham Row station is three minutes on foot.',
        accessNote: 'One step at the front door, and we keep a ramp behind the host stand. The garden entrance on Dell Street is step-free, and the accessible toilet is on the ground floor.'
      },

      map: {
        heading: 'Pelham Row',
        zoom: 16
      }
    }
  },


  /* ------------------------------------------------------------------ */
  /*  9. FOOTER                                                          */
  /* ------------------------------------------------------------------ */
  footer: {
    about: 'A forty-seat Italian kitchen and a walled garden on Pelham Row. Pasta cut every afternoon, a wood oven, and an all-Italian list. Open since 2014.',
    columns: [
      {
        heading: 'Eat',
        links: [
          { label: 'Antipasti',    href: 'menu.html#antipasti' },
          { label: 'Pasta',        href: 'menu.html#pasta' },
          { label: 'From the oven', href: 'menu.html#pizza' },
          { label: 'Dolci',        href: 'menu.html#dolci' },
          { label: 'To drink',     href: 'menu.html#bere' }
        ]
      },
      {
        heading: 'Visit',
        links: [
          { label: 'Book a table',   href: '{{links.booking}}' },
          { label: 'The garden',     href: 'index.html#garden' },
          { label: 'Groups & private dining', href: 'contact.html#events' },
          { label: 'Find us',        href: 'contact.html' }
        ]
      }
    ],
    legal: [
      { label: 'Privacy', href: '#' },
      { label: 'Allergens', href: 'menu.html#notes' }
    ],
    copyright: '© {{year}} Verdello Hospitality LLC.',
    credit: { label: '', href: '' }
  }
};
