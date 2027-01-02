/*
  PK VILLA LODGE — site configuration
  ------------------------------------------------------------------
  Everything a host would change lives in this one file: the name,
  contacts, rooms, amenities, FAQ, reviews and nearby places.

  Honesty rules built into the site:
  - A field left as null or '' is simply not shown on the live site.
  - Amenities and FAQ answers render only when `verified: true`.
  - Reviews render only from this list. Never add invented ones.
  - `preview.on: true` shows placeholders with a "To confirm" tag so the
    design can be reviewed before the real facts are in. Set it to false
    before launch.
  - `preview.conceptImages: true` labels drawn placeholders "Concept image".
    Stock photos made with ph(...) are always captioned "Reference photo",
    whatever the preview setting, until they are replaced with real ones.
*/
/*
  Photo helper. ph(file, label, alt, credit) points at img/<file>-800.webp
  and img/<file>-1600.webp. `ref: true` marks stock photography that does
  not show the property: it is captioned "Reference photo" until replaced
  with real photos of PK Villa Lodge (then drop `ref`).
*/
function ph(file, label, alt, credit, ref) {
  return {
    src: 'img/' + file + '-1600.webp',
    srcset: 'img/' + file + '-800.webp 800w, img/' + file + '-1600.webp 1600w, img/' + file + '-2400.webp 2400w',
    label: label, alt: alt, credit: credit || 'Unsplash', concept: ref !== false
  };
}

/* Photos of the lodge itself: no "Reference photo" tag, no stock credit. */
function own(file, label, alt) { var p = ph(file, label, alt, '', false); delete p.credit; return p; }

window.HAVEN = {
  preview: {
    on: true,
    conceptImages: true
  },

  brand: {
    name: 'PK Villa Lodge',
    place: 'Masvingo, Zimbabwe',
    greeting: 'Mauya · Siyalemukela · Welcome', // have a native speaker confirm before launch
    siteUrl: 'https://pkvillalodge.com' // used for SEO tags
  },

  contact: {
    whatsapp: '263778692700', // international format, digits only, e.g. '2637XXXXXXXX'
    phone: '+263 77 869 2700',    // as it should be displayed, e.g. '+263 7X XXX XXXX'
    email: 'pkvilla@gmail.com',
    address: '1997 Clipsham Views, Clipsham, Masvingo',  // street, suburb, city
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=PK+Villa+Lodge+Clipsham+Masvingo',   // a Google Maps or OpenStreetMap link to the property
    instagram: '',
    facebook: 'https://www.facebook.com/p/PK-VILLA-61578862864549/',
    replyTime: '' // only what you can promise, e.g. 'within a few hours, 7am to 9pm'
  },

  stay: {
    checkIn: '',  // e.g. 'From 14:00'
    checkOut: '', // e.g. 'By 10:00'
    currency: 'USD',
    otherCurrencies: [], // e.g. ['ZiG'] only if accepted; never auto-convert
    houseNotes: []       // short verified notes, e.g. 'No smoking indoors'
  },

  /* PROTOTYPE: a stock portrait and sample words stand in for the host, for
     presentation only. The photo is tagged "Reference photo" and the text
     "Sample copy". Replace both with the real host's photo and words. */
  host: {
    name: '',      // e.g. 'Tendai' — real name only
    role: 'Your host',
    portrait: ph('host-portrait', 'Stand-in for the host', 'A smiling woman with short natural hair, gold hoop earrings and a white top', 'Unsplash'),
    sample: true,  // tag the story "Sample copy" until the host writes their own
    story: [
      'Welcome to PK Villa Lodge. We wanted Masvingo to have a place that feels calm, clean and personal, somewhere you can arrive after a long road and properly rest.',
      'Tell us when you are arriving and what brings you to town, whether it is a night on the way south, a week of meetings or a family celebration, and we will have your room ready.',
      'However long you stay, we hope you leave feeling looked after, and that you come back.'
    ]
  },

  /*
    Images. Each image is a photo made with ph(...) above, or a drawn
    concept { scene, tone, label } as a fallback. The current photos are
    licensed stock from Unsplash (Unsplash License) used for reference
    only, and every one is captioned "Reference photo". Replace them with
    real photographs of the property before launch. Keep `credit` for stock.
  */
  hero: [
    own('pk-bedroom-warm', 'Bedroom, evening light', 'A bed with folded towels, bedside lamps, an armchair and white roses in warm evening light'),
    own('pk-bedroom', 'Bedroom', 'A double bed with a dark-red timber headboard, green runner, wardrobe and mini fridge on a tiled floor'),
    own('pk-lounge', 'Lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table')
  ],

  // The walk-through on the home page: the lodge's own photos, captioned with what each one shows.
  tour: [
    Object.assign(own('pk-exterior', 'Arrival', 'Two-storey guest units with lit walls and balconies beside a paved driveway at dusk'), { text: 'The lodge at dusk, lit up along the driveway.' }),
    Object.assign(own('pk-lounge', 'The lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table'), { text: 'Leather sofas, a glass table and a chandelier.' }),
    Object.assign(own('pk-bedroom', 'Bedrooms', 'A double bed with a dark-red timber headboard, green runner, wardrobe and mini fridge on a tiled floor'), { text: 'Double beds with dark timber headboards and green runners.' }),
    Object.assign(own('pk-bed-detail', 'Made for arrival', 'A made bed with patterned cushions, a green runner and a folded towel sculpture'), { text: 'Cushions, fresh linen and a folded towel to welcome you.' }),
    Object.assign(own('pk-bedroom-warm', 'Evening', 'A bed with folded towels, bedside lamps, an armchair and white roses in warm evening light'), { text: 'Bedside lamps, an armchair and white roses in the evening light.' }),
    Object.assign(own('pk-bathroom', 'Bathrooms', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail'), { text: 'Wood-effect tiles, a basin on a timber cabinet and a towel rail.' }),
    Object.assign(own('pk-room-desk', 'A place to work', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe'), { text: 'A mirrored desk, a kettle tray and a wall TV.' }),
    Object.assign(own('pk-room-window', 'By the window', 'Green and white curtains, a wall TV, a mini fridge and a trailing plant beside the bed'), { text: 'Green and white curtains and a trailing plant beside the bed.' })
  ],

  gallery: [
    Object.assign(own('pk-exterior', 'The lodge at dusk', 'Two-storey guest units with lit walls and balconies beside a paved driveway at dusk'), { cat: 'Outdoor' }),
    Object.assign(own('pk-bedroom', 'Bedroom', 'A double bed with a dark-red timber headboard, green runner, wardrobe and mini fridge on a tiled floor'), { cat: 'Bedrooms' }),
    Object.assign(own('pk-bed-detail', 'Bed, made for arrival', 'A made bed with patterned cushions, a green runner and a folded towel sculpture'), { cat: 'Details' }),
    Object.assign(own('pk-lounge', 'Lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table'), { cat: 'Living' }),
    Object.assign(own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail'), { cat: 'Bathrooms' }),
    Object.assign(own('pk-bedroom-warm', 'Bedroom, evening light', 'A bed with folded towels, bedside lamps, an armchair and white roses in warm evening light'), { cat: 'Bedrooms' }),
    Object.assign(own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe'), { cat: 'Details' }),
    Object.assign(own('pk-room-window', 'By the window', 'Green and white curtains, a wall TV, a mini fridge and a trailing plant beside the bed'), { cat: 'Bedrooms' }),
    Object.assign(ph('savanna-hills', 'Savanna and hills', 'A green mountain rising over dry golden savanna under a blue sky', 'Avel Chuklanov / Unsplash'), { cat: 'Surroundings' })
  ],

  /*
    Room categories are conceptual. Delete, rename or add as needed.
    sleeps, beds, size and rateFrom stay null until verified.
    rateFrom is a number in stay.currency; null shows "Rate on request".
  */
  /* What the lodge offers besides rooms, from the lodge's own Facebook page. */
  services: ['Bed and breakfast stays', 'Conferences', 'Business expos', 'Meetings', 'Weddings', 'Birthdays and celebrations'],

  rooms: [
    {
      id: 'standard', name: 'Standard Room', type: 'Standard room',
      short: 'A calm, well-made room for short stays and work trips.',
      description: [
        'Describe the room in your own words here: the bed, the light, the bathroom and what guests notice first.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: 60,
      /* PROTOTYPE: all amenities below were marked confirmed at the owner's
     request so the page reads as finished. Check each one, and its
     wording, with the host before the site goes live. */
  amenities: [], // ids from the amenities list below, verified ones only
      images: [
        own('pk-bed-detail', 'Bed, made for arrival', 'A made bed with patterned cushions, a green runner and a folded towel sculpture'),
        own('pk-room-window', 'By the window', 'Green and white curtains, a wall TV, a mini fridge and a trailing plant beside the bed'),
        own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail'),
        own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe')
      ]
    },
    {
      id: 'executive', name: 'Executive Room', type: 'Executive room',
      short: 'More space to settle in, with a desk to work at.',
      description: [
        'Describe the room in your own words here, and list a desk, Wi-Fi or backup power only once they are confirmed.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: 100,
      amenities: [], // ids from the amenities list below, verified ones only
      images: [
        own('pk-bedroom', 'Bedroom', 'A double bed with a dark-red timber headboard, green runner, wardrobe and mini fridge on a tiled floor'),
        own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe'),
        own('pk-room-window', 'By the window', 'Green and white curtains, a wall TV, a mini fridge and a trailing plant beside the bed'),
        own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail')
      ]
    },
    {
      id: 'presidential', name: 'Presidential Suite', type: 'Presidential suite',
      short: 'Our largest space, with a sitting area to spread out in.',
      description: [
        'Describe the suite in your own words here: the layout, the sitting area and anything that makes it special.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: 200,
      amenities: [], // ids from the amenities list below, verified ones only
      images: [
        own('pk-lounge', 'Lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table'),
        own('pk-bedroom-warm', 'Bedroom, evening light', 'A bed with folded towels, bedside lamps, an armchair and white roses in warm evening light'),
        own('pk-bed-detail', 'Bed, made for arrival', 'A made bed with patterned cushions, a green runner and a folded towel sculpture'),
        own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail')
      ]
    }
  ],

  /*
    Practical amenities. Only verified ones appear on the live site.
    `detail` should say exactly what is true, e.g. 'Solar and inverter
    keep lights, Wi-Fi and plugs running during power cuts'.
  */
  amenities: [
    { id: 'wifi', icon: 'wifi', label: 'Wi-Fi', detail: 'Wi-Fi for guests throughout your stay.', verified: true },
    { id: 'parking', icon: 'car', label: 'Secure parking', detail: 'Secure parking for guests’ vehicles.', verified: true },
    { id: 'breakfast', icon: 'cup', label: 'Breakfast', detail: 'Breakfast is served each morning.', verified: true },
    { id: 'meals', icon: 'plate', label: 'Meals on request', detail: 'Other meals can be arranged on request.', verified: true },
    { id: 'transfer', icon: 'plane', label: 'Airport transfers', detail: 'Transfers can be arranged; ask when you book.', verified: true },
    { id: 'power', icon: 'bolt', label: 'Backup power', detail: 'Backup power keeps the lodge running during power cuts.', verified: true },
    { id: 'water', icon: 'drop', label: 'Backup water', detail: 'A backup water supply during outages.', verified: true },
    { id: 'aircon', icon: 'fan', label: 'Air conditioning', detail: 'Air conditioning in the rooms.', verified: true },
    { id: 'family', icon: 'family', label: 'Family friendly', detail: 'Children and families are welcome.', verified: true },
    { id: 'workspace', icon: 'desk', label: 'Workspace', detail: 'A desk in the room for work.', verified: true },
    { id: 'housekeeping', icon: 'leaf', label: 'Housekeeping', detail: 'Rooms are cleaned and made up during your stay.', verified: true },
    { id: 'payment', icon: 'card', label: 'Payment options', detail: 'Payment options are confirmed when you book.', verified: true }
  ],

  faq: [
    { q: 'What are the check-in and checkout times?', a: '', verified: false },
    { q: 'How do I reach the host before and during my stay?', a: '', verified: false },
    { q: 'Is my booking confirmed when I send an enquiry?', a: 'Not yet. An enquiry asks us to check availability. We reply to confirm the dates, the room and the rate, and your stay is confirmed only once we have both agreed.', verified: true }
  ],

  /*
    Real reviews only, with the guest's permission to show their name.
    { quote: '...', name: 'First name', from: 'Country', platform: 'Booking.com', url: '...', rating: 10, scale: 10 }
  */
  reviews: [
    // Public guest reviews of PK Villa Lodge (Airbnb and Google), quoted as written.
    { quote: 'Great place, great environment, tranquil and upmarket.', name: 'Pardon', from: 'Johannesburg, South Africa', rating: 4, platform: 'Airbnb', url: 'https://www.airbnb.com/rooms/1574371561524554661' },
    { quote: 'Good accommodation and hospitable. Quite affordable.', name: 'Tavonga M.', rating: 4, platform: 'Google', url: 'https://www.google.com/maps/search/?api=1&query=PK+Villa+Lodge+Masvingo' },
    { quote: 'Wonderful resting', name: 'Tatenda D.', rating: 5, platform: 'Google', url: 'https://www.google.com/maps/search/?api=1&query=PK+Villa+Lodge+Masvingo' },
    { quote: 'Clean place', name: 'Jethro M.', rating: 4, platform: 'Google', url: 'https://www.google.com/maps/search/?api=1&query=PK+Villa+Lodge+Masvingo' }
  ],

  /* Verified platform listings and their live aggregate scores. */
  platforms: [
    { name: 'Airbnb', url: 'https://www.airbnb.com/rooms/1574371561524554661', note: 'Also bookable through a partner listing' }
  ], // { name: 'Booking.com', score: '9.4', scale: '10', count: 120, url: '...' }

  /*
    Nearby places, by name. Add `note` only with a verified distance or
    travel time, e.g. 'About 10 minutes by car'.
  */
  /* Approximate road distances from Clipsham Views, researched from public
     listings and maps. PROTOTYPE: check each with the host before launch. */
  nearby: [
    { group: 'Restaurants', name: 'Masvingo town centre', note: 'about 5 km · cafés, grills and takeaways' },
    { group: 'Shopping', name: 'Supermarkets and shops in town', note: 'about 5 km' },
    { group: 'Business district', name: 'Masvingo CBD', note: 'about 5 km along the Beitbridge road' },
    { group: 'Airport', name: 'Masvingo Airport (domestic)', note: 'about 10 km · international flights via Harare, about 300 km' },
    { group: 'Nature', name: 'Lake Mutirikwi and Kyle Recreational Park', note: 'about 30 km' },
    { group: 'Culture', name: 'Great Zimbabwe National Monument', note: 'about 25 km · UNESCO World Heritage Site' }
  ],

  experiences: [
    Object.assign(ph('savanna-hills', 'Savanna and hills', 'A green mountain rising over dry golden savanna under a blue sky', 'Avel Chuklanov / Unsplash'), { title: 'Nature', text: 'Granite country, lakes and open skies around Masvingo, with your host’s suggestions for the day.' }),
    Object.assign(ph('pottery', 'Local craft', 'Hands shaping wet clay on a workbench', 'Alex Jones / Unsplash'), { title: 'Culture', text: 'Great Zimbabwe’s stone heritage, markets and local craft, recommended by your host.' }),
    Object.assign(ph('shared-table', 'A shared table', 'Plates of grilled food, salads and pasta on a sunlit wooden table', 'Monaz Nazary / Unsplash'), { title: 'Food', text: 'Where to eat nearby, from long lunches to a quick dinner after a flight.' }),
    Object.assign(own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe'), { title: 'Business', text: 'Getting around Masvingo for meetings, with a quiet place to work when you are back.' })
  ]
};
