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
    srcset: 'img/' + file + '-800.webp 800w, img/' + file + '-1600.webp 1600w',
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
    siteUrl: '' // e.g. 'https://pkvillalodge.co.zw' (used for SEO tags)
  },

  contact: {
    whatsapp: '', // international format, digits only, e.g. '2637XXXXXXXX'
    phone: '+263 77 869 2700',    // as it should be displayed, e.g. '+263 7X XXX XXXX'
    email: '',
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

  host: {
    name: '',      // e.g. 'Tendai' — real name only
    role: '',      // e.g. 'Your host'
    portrait: null, // { src: 'img/host.webp', alt: '...' } — real photo only
    story: []      // paragraphs in the host's own voice
  },

  /*
    Images. Each image is a photo made with ph(...) above, or a drawn
    concept { scene, tone, label } as a fallback. The current photos are
    licensed stock from Unsplash (Unsplash License) used for reference
    only, and every one is captioned "Reference photo". Replace them with
    real photographs of the property before launch. Keep `credit` for stock.
  */
  hero: [
    own('pk-exterior', 'The lodge at dusk', 'Two-storey guest units with lit walls and balconies beside a paved driveway at dusk'),
    own('pk-bedroom', 'Bedroom', 'A double bed with a dark-red timber headboard, green runner, wardrobe and mini fridge on a tiled floor'),
    own('pk-lounge', 'Lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table')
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
    Object.assign(ph('hills-dusk', 'Hills at dusk', 'Green hills and pale boulders under an amber evening sky', 'Scott Osborn / Unsplash'), { cat: 'Surroundings' })
  ],

  /*
    Room categories are conceptual. Delete, rename or add as needed.
    sleeps, beds, size and rateFrom stay null until verified.
    rateFrom is a number in stay.currency; null shows "Rate on request".
  */
  rooms: [
    {
      id: 'msasa', name: 'Msasa', type: 'Standard room',
      short: 'A calm, well-made room for short stays and work trips.',
      description: [
        'A quiet room for resting well between days out or meetings. Describe what makes it yours here: what you see from the bed, what the floor is made of, where the morning light falls.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: null,
      amenities: [], // ids from the amenities list below, verified ones only
      images: [
        own('pk-bed-detail', 'Bed, made for arrival', 'A made bed with patterned cushions, a green runner and a folded towel sculpture'),
        own('pk-room-window', 'By the window', 'Green and white curtains, a wall TV, a mini fridge and a trailing plant beside the bed'),
        own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail'),
        own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe')
      ]
    },
    {
      id: 'mukwa', name: 'Mukwa', type: 'Deluxe room',
      short: 'More space to settle in, with room to unpack properly.',
      description: [
        'A generous room for longer stays. Replace this with the real details: the furniture, the textiles, the light, and what guests notice first when they walk in.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: null,
      amenities: [],
      images: [
        own('pk-bedroom', 'Bedroom', 'A double bed with a dark-red timber headboard, green runner, wardrobe and mini fridge on a tiled floor'),
        own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe'),
        own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail'),
        own('pk-room-window', 'By the window', 'Green and white curtains, a wall TV, a mini fridge and a trailing plant beside the bed')
      ]
    },
    {
      id: 'mopane', name: 'Mopane', type: 'Executive suite',
      short: 'A separate place to work and a separate place to rest.',
      description: [
        'For business travellers and longer stays. Describe the real layout here, and only list a desk, fast Wi-Fi or backup power once they are confirmed.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: null,
      amenities: [],
      images: [
        own('pk-lounge', 'Lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table'),
        own('pk-bedroom', 'Bedroom', 'A double bed with a dark-red timber headboard, green runner, wardrobe and mini fridge on a tiled floor'),
        own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe'),
        own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail')
      ]
    },
    {
      id: 'muhacha', name: 'Muhacha', type: 'Family suite',
      short: 'Room for everyone to have their own corner.',
      description: [
        'For families and friends travelling together. Add the confirmed sleeping arrangement, cot availability and anything parents should know.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: null,
      amenities: [],
      images: [
        own('pk-bedroom-warm', 'Bedroom, evening light', 'A bed with folded towels, bedside lamps, an armchair and white roses in warm evening light'),
        own('pk-bed-detail', 'Bed, made for arrival', 'A made bed with patterned cushions, a green runner and a folded towel sculpture'),
        own('pk-bathroom', 'Bathroom', 'A bathroom with wood-effect wall tiles, a basin on a timber cabinet and a towel rail'),
        own('pk-lounge', 'Lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table')
      ]
    },
    {
      id: 'marula', name: 'Marula', type: 'Private cottage',
      short: 'A cottage of its own in the garden, for privacy and long stays.',
      description: [
        'A self-contained place to call home for a while. Describe its real setting, kitchen and outdoor space here once confirmed.'
      ],
      sleeps: null, beds: null, size: null, bathroom: null, view: null, rateFrom: null,
      amenities: [],
      images: [
        own('pk-exterior', 'The lodge at dusk', 'Two-storey guest units with lit walls and balconies beside a paved driveway at dusk'),
        own('pk-lounge', 'Lounge', 'A sitting area with leather sofas, a glass coffee table, a chandelier and a dressing table'),
        own('pk-bedroom-warm', 'Bedroom, evening light', 'A bed with folded towels, bedside lamps, an armchair and white roses in warm evening light'),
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
    { id: 'wifi', icon: 'wifi', label: 'Wi-Fi', detail: '', verified: false },
    { id: 'parking', icon: 'car', label: 'Secure parking', detail: '', verified: false },
    { id: 'breakfast', icon: 'cup', label: 'Breakfast', detail: '', verified: false },
    { id: 'meals', icon: 'plate', label: 'Meals on request', detail: '', verified: false },
    { id: 'transfer', icon: 'plane', label: 'Airport transfers', detail: '', verified: false },
    { id: 'power', icon: 'bolt', label: 'Backup power', detail: '', verified: false },
    { id: 'water', icon: 'drop', label: 'Backup water', detail: '', verified: false },
    { id: 'aircon', icon: 'fan', label: 'Air conditioning', detail: '', verified: false },
    { id: 'family', icon: 'family', label: 'Family friendly', detail: '', verified: false },
    { id: 'workspace', icon: 'desk', label: 'Workspace', detail: '', verified: false },
    { id: 'housekeeping', icon: 'leaf', label: 'Housekeeping', detail: '', verified: false },
    { id: 'payment', icon: 'card', label: 'Payment options', detail: '', verified: false }
  ],

  faq: [
    { q: 'Is Wi-Fi available?', a: '', verified: false },
    { q: 'Is there secure parking?', a: '', verified: false },
    { q: 'Is breakfast included?', a: '', verified: false },
    { q: 'Can I arrange an airport transfer?', a: '', verified: false },
    { q: 'Are other meals available?', a: '', verified: false },
    { q: 'What happens during a power cut?', a: '', verified: false },
    { q: 'Is there backup water?', a: '', verified: false },
    { q: 'Which payment methods do you accept?', a: '', verified: false },
    { q: 'What are the check-in and checkout times?', a: '', verified: false },
    { q: 'Is PK Villa Lodge suitable for families with children?', a: '', verified: false },
    { q: 'How do I reach the host before and during my stay?', a: '', verified: false },
    { q: 'Is my booking confirmed when I send an enquiry?', a: 'Not yet. An enquiry asks us to check availability. We reply to confirm the dates, the room and the rate, and your stay is confirmed only once we have both agreed.', verified: true }
  ],

  /*
    Real reviews only, with the guest's permission to show their name.
    { quote: '...', name: 'First name', from: 'Country', platform: 'Booking.com', url: '...', rating: 10, scale: 10 }
  */
  reviews: [],

  /* Verified platform listings and their live aggregate scores. */
  platforms: [
    { name: 'Airbnb', url: 'https://www.airbnb.com/rooms/1574371561524554661', note: 'Also bookable through a partner listing' }
  ], // { name: 'Booking.com', score: '9.4', scale: '10', count: 120, url: '...' }

  /*
    Nearby places, by name. Add `note` only with a verified distance or
    travel time, e.g. 'About 10 minutes by car'.
  */
  nearby: [], // { group: 'Restaurants', name: '...', note: '' }

  experiences: [
    Object.assign(ph('hills-dusk', 'Hills at dusk', 'Green hills and pale boulders under an amber evening sky', 'Scott Osborn / Unsplash'), { title: 'Nature', text: 'Granite country, lakes and open skies around Masvingo, with your host’s suggestions for the day.' }),
    Object.assign(ph('lemons', 'Market basket', 'A woven basket of lemons on a dark surface', 'Hayley Maxwell / Unsplash'), { title: 'Culture', text: 'Great Zimbabwe’s stone heritage, markets and local craft, recommended by your host.' }),
    Object.assign(own('pk-bedroom-warm', 'Bedroom, evening light', 'A bed with folded towels, bedside lamps, an armchair and white roses in warm evening light'), { title: 'Food', text: 'Where to eat nearby, from long lunches to a quick dinner after a flight.' }),
    Object.assign(own('pk-room-desk', 'Desk and wardrobe', 'A mirrored desk with a kettle tray, an upholstered chair, a wall TV and a tall wardrobe'), { title: 'Business', text: 'Getting around Masvingo for meetings, with a quiet place to work when you are back.' })
  ]
};
