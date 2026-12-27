/*
  THE HAVEN — site configuration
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
  with real photos of The Haven (then drop `ref`).
*/
function ph(file, label, alt, credit, ref) {
  return {
    src: 'img/' + file + '-1600.webp',
    srcset: 'img/' + file + '-800.webp 800w, img/' + file + '-1600.webp 1600w',
    label: label, alt: alt, credit: credit || 'Unsplash', concept: ref !== false
  };
}

window.HAVEN = {
  preview: {
    on: true,
    conceptImages: true
  },

  brand: {
    name: 'The Haven',
    place: 'Zimbabwe',
    greeting: 'Mauya · Siyalemukela · Welcome', // have a native speaker confirm before launch
    siteUrl: '' // e.g. 'https://thehaven.co.zw' (used for SEO tags)
  },

  contact: {
    whatsapp: '', // international format, digits only, e.g. '2637XXXXXXXX'
    phone: '',    // as it should be displayed, e.g. '+263 7X XXX XXXX'
    email: '',
    address: '',  // street, suburb, city
    mapUrl: '',   // a Google Maps or OpenStreetMap link to the property
    instagram: '',
    facebook: '',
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
    ph('verandah-mountains', 'Terrace, late afternoon', 'Two sun loungers with folded towels on a terrace above dry hills'),
    ph('bedroom-sunlit', 'Bedroom, morning light', 'Sunlight across a wooden floor and a low bed beside tall garden windows'),
    ph('garden-path', 'Garden path', 'A red-earth path between clipped hedges and flowering shrubs')
  ],

  gallery: [
    Object.assign(ph('bedroom-garden', 'Bedroom opening onto a garden', 'A timber bedroom with a dark bedspread and a doorway onto green planting'), { cat: 'Bedrooms' }),
    Object.assign(ph('deck-firewood', 'Deck and firewood', 'Stacked firewood on a wooden deck beside a railing', 'Josh Faggart / Unsplash'), { cat: 'Outdoor' }),
    Object.assign(ph('bath-palm', 'Freestanding bath', 'A freestanding bath against a textured wall with a potted palm'), { cat: 'Bathrooms' }),
    Object.assign(ph('lemons', 'Woven basket', 'A woven basket of lemons on a dark surface', 'Hayley Maxwell / Unsplash'), { cat: 'Details' }),
    Object.assign(ph('living-wood', 'Sitting room', 'A pale sofa, round wooden side tables and a knitted pouffe'), { cat: 'Living' }),
    Object.assign(ph('garden-path', 'Garden path', 'A red-earth path between clipped hedges and flowering shrubs'), { cat: 'Garden' }),
    Object.assign(ph('dining', 'Dining table', 'A wooden dining table and chairs in a bright room with glass doors', 'Clay Banks / Unsplash'), { cat: 'Dining' }),
    Object.assign(ph('hills-dusk', 'Hills at dusk', 'Green hills and pale boulders under an amber evening sky', 'Scott Osborn / Unsplash'), { cat: 'Surroundings' }),
    Object.assign(ph('bedroom-benches', 'Bedroom', 'A made bed with a pair of orange upholstered benches at its foot'), { cat: 'Bedrooms' }),
    Object.assign(ph('verandah-mountains', 'Terrace', 'Two sun loungers with folded towels on a terrace above dry hills'), { cat: 'Outdoor' }),
    Object.assign(ph('bath-white', 'Bathroom', 'A white bathroom with a freestanding bath, a basin and a plant'), { cat: 'Bathrooms' }),
    Object.assign(ph('living-plants', 'Reading corner', 'A small sitting room with bookshelves, a grey sofa and hanging plants'), { cat: 'Living' }),
    Object.assign(ph('tea', 'Tea and flowers', 'A white teacup beside a vase of pink flowers', 'Larisa Birta / Unsplash'), { cat: 'Details' }),
    Object.assign(ph('tree-golden', 'Evening light', 'A lone tree on open grassland under a dramatic sunset sky', 'Johannes Plenio / Unsplash'), { cat: 'Surroundings' })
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
        ph('bedroom-classic', 'Bedroom', 'A double bed with an upholstered headboard and bench, between two windows'),
        ph('pillows', 'Bed linen', 'Striped and rust-coloured cushions against a timber headboard'),
        ph('bath-white', 'Bathroom', 'A white bathroom with a freestanding bath, a basin and a plant'),
        ph('tea', 'Morning tea', 'A white teacup beside a vase of pink flowers', 'Larisa Birta / Unsplash')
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
        ph('bedroom-sunlit', 'Bedroom', 'Sunlight across a wooden floor and a low bed beside tall garden windows'),
        ph('living-doors', 'Sitting corner', 'A deep sofa and a palm beside tall wooden doors', 'Matthias Koch / Unsplash'),
        ph('bath-palm', 'Bathroom', 'A freestanding bath against a textured wall with a potted palm'),
        ph('lemons', 'Woven detail', 'A woven basket of lemons on a dark surface', 'Hayley Maxwell / Unsplash')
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
        ph('living-wood', 'Lounge', 'A pale sofa, round wooden side tables and a knitted pouffe'),
        ph('bedroom-garden', 'Bedroom', 'A timber bedroom with a dark bedspread and a doorway onto green planting'),
        ph('bath-white', 'Bathroom', 'A white bathroom with a freestanding bath, a basin and a plant'),
        ph('verandah-mountains', 'Terrace', 'Two sun loungers with folded towels on a terrace above dry hills')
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
        ph('bedroom-benches', 'Main bedroom', 'A made bed with a pair of orange upholstered benches at its foot'),
        ph('living-plants', 'Family room', 'A small sitting room with bookshelves, a grey sofa and hanging plants'),
        ph('dining', 'Table', 'A wooden dining table and chairs in a bright room with glass doors', 'Clay Banks / Unsplash'),
        ph('garden-path', 'Garden', 'A red-earth path between clipped hedges and flowering shrubs')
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
        ph('deck-firewood', 'Deck', 'Stacked firewood on a wooden deck beside a railing', 'Josh Faggart / Unsplash'),
        ph('living-doors', 'Living space', 'A deep sofa and a palm beside tall wooden doors', 'Matthias Koch / Unsplash'),
        ph('bed-linen', 'Bedroom', 'A linen-covered bed on a low timber base with scattered cushions'),
        ph('garden-tropical', 'Garden', 'Palms and flowering beds along a garden walk', 'Annie Spratt / Unsplash')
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
    { q: 'Is The Haven suitable for families with children?', a: '', verified: false },
    { q: 'How do I reach the host before and during my stay?', a: '', verified: false },
    { q: 'Is my booking confirmed when I send an enquiry?', a: 'Not yet. An enquiry asks us to check availability. We reply to confirm the dates, the room and the rate, and your stay is confirmed only once we have both agreed.', verified: true }
  ],

  /*
    Real reviews only, with the guest's permission to show their name.
    { quote: '...', name: 'First name', from: 'Country', platform: 'Booking.com', url: '...', rating: 10, scale: 10 }
  */
  reviews: [],

  /* Verified platform listings and their live aggregate scores. */
  platforms: [], // { name: 'Booking.com', score: '9.4', scale: '10', count: 120, url: '...' }

  /*
    Nearby places, by name. Add `note` only with a verified distance or
    travel time, e.g. 'About 10 minutes by car'.
  */
  nearby: [], // { group: 'Restaurants', name: '...', note: '' }

  /* Images for the four philosophy columns, in order. */
  philosophy: [
    ph('bed-linen', 'Comfort', 'A linen-covered bed on a low timber base with scattered cushions'),
    ph('coffee', 'Warmth', 'Three people raising coffee cups over a wooden table'),
    ph('lemons', 'Authenticity', 'A woven basket of lemons on a dark surface', 'Hayley Maxwell / Unsplash'),
    ph('pillows', 'Attention to detail', 'Striped and rust-coloured cushions against a timber headboard')
  ],

  experiences: [
    Object.assign(ph('nyanga', 'Nyanga, Zimbabwe', 'Mist over forested hills in Nyanga, Zimbabwe', 'Trust "Tru" Katsande / Unsplash'), { title: 'Nature', text: 'Walks, hills and open space near the property, listed once the location is confirmed.' }),
    Object.assign(ph('lemons', 'Market basket', 'A woven basket of lemons on a dark surface', 'Hayley Maxwell / Unsplash'), { title: 'Culture', text: 'Galleries, markets and craft that are worth your time, recommended by your host.' }),
    Object.assign(ph('coffee', 'Coffee', 'Three people raising coffee cups over a wooden table'), { title: 'Food', text: 'Where to eat nearby, from long lunches to a quick dinner after a flight.' }),
    Object.assign(ph('cafe', 'Somewhere to meet', 'A café with timber tables, hanging baskets and plants under a glass roof'), { title: 'Business', text: 'How to reach the business district and getting around for meetings.' })
  ]
};
