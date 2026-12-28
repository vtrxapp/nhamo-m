/* ==========================================================================
   Ngadya Reigns Investments: editable site content
   --------------------------------------------------------------------------
   Edit this file to change sectors, opportunities, insights and contact
   details. No build step: save and refresh.

   Images: every sector, opportunity and insight has an `image` field.
   Leave it empty ('') to show the generated line artwork, or set it to a
   path such as 'assets/img/agriculture.webp' (with `alt` and `credit`) to
   show a photo. Use photos you own or have a licence for.
   ========================================================================== */
window.NR = {

  site: {
    name: 'Ngadya Reigns Investments',
    // PLACEHOLDERS: fill these in before launch. While `email` is empty,
    // the contact forms run in preview mode and send nothing.
    email: 'ngadyarinvestments@outlook.com',
    phone: '+263 79 100 1926',          // Harare
    phoneCapeTown: '+27 73 820 4035',
    whatsapp: '263791001926',          // international format without +, e.g. '2637xxxxxxxx'
    address: 'Harare, Zimbabwe'
  },

  /* "Where we work": the three cities, listed beside the particle image
     (home, About and Contact). Choosing a city re-forms the image. `image`
     is the picture the particles are drawn from: monochrome maps drawn from
     Natural Earth data (public domain). A photo of each city can replace
     them; high-contrast black and white pictures work best. */
  places: [
    {
      id: 'harare', name: 'Harare, Zimbabwe',
      text: 'Where the firm was founded, and our home market. Where we meet business owners, visit projects and build the relationships every introduction depends on.',
      image: 'assets/img/particles/harare.png', alt: 'Map of Zimbabwe with Harare marked'
    },
    {
      id: 'cape-town', name: 'Cape Town, South Africa',
      text: 'Our South African area of operation, close to the region\u2019s deepest capital market and to businesses and investors across Southern Africa.',
      image: 'assets/img/particles/cape-town.png', alt: 'Map of South Africa with Cape Town marked'
    },
    {
      id: 'london', name: 'London, United Kingdom',
      text: 'Our link to UK, European and diaspora investors looking for a trusted way into African opportunity.',
      image: 'assets/img/particles/london.png', alt: 'Map of the United Kingdom with London marked'
    }
  ],

  /* Sectors of focus. The order here is the order on the site. */
  sectors: [
    {
      id: 'trading', name: 'General Trading & Wholesale',
      summary: 'Distribution, supply and wholesale businesses that move goods to market across Zimbabwe, South Africa and the region.',
      tags: ['Distribution', 'Supply contracts', 'Wholesale networks'],
      image: 'assets/img/sectors/trading.jpg', alt: 'Aisle of stacked pallets in a warehouse', credit: ''
    },
    {
      id: 'construction', name: 'Construction & Building Services',
      summary: 'Contractors, building-services firms and developments that need capital, partners or project introductions.',
      tags: ['Contractors', 'Building services', 'Developments'],
      image: 'assets/img/sectors/construction.jpg', alt: 'Site team on a large concrete slab', credit: ''
    },
    {
      id: 'logistics', name: 'Transport & Logistics',
      summary: 'Haulage, freight, warehousing and last-mile operators connecting producers, borders and buyers.',
      tags: ['Haulage', 'Warehousing', 'Cross-border freight'],
      image: 'assets/img/sectors/logistics.jpg', alt: 'Truck on a mountain road', credit: ''
    },
    {
      id: 'import-export', name: 'Import & Export',
      summary: 'Businesses trading goods between Zimbabwe, South Africa, the UK and wider markets, and the trade finance and partnerships behind them.',
      tags: ['Trade partnerships', 'Sourcing', 'Market access'],
      image: 'assets/img/sectors/import-export.jpg', alt: 'Container ship being loaded under port cranes', credit: ''
    },
    {
      id: 'it', name: 'IT & Computer Services',
      summary: 'Technology services, software and digital businesses building Africa\'s next layer of infrastructure.',
      tags: ['Software', 'Managed IT', 'Digital services'],
      image: 'assets/img/sectors/it.jpg', alt: 'Cabling in server racks', credit: ''
    },
    {
      id: 'property', name: 'Property Management & Real Estate',
      summary: 'Residential, commercial and mixed-use property, and the managers who keep it performing.',
      tags: ['Commercial', 'Residential', 'Property management'],
      image: 'assets/img/sectors/property.jpg', alt: 'Office towers seen from the street', credit: ''
    },
    {
      id: 'agriculture', name: 'Agriculture & Farming',
      summary: 'Farms, agro-processors and agribusinesses across the value chain, from field to packhouse to market.',
      tags: ['Primary production', 'Agro-processing', 'Value chains'],
      image: 'assets/img/sectors/agriculture.jpg', alt: 'Young maize plants in a field', credit: ''
    },
    {
      id: 'cleaning', name: 'Cleaning & Maintenance Services',
      summary: 'Facilities, cleaning and maintenance companies with contracted, recurring service revenue.',
      tags: ['Facilities', 'Contract services', 'Maintenance'],
      image: 'assets/img/sectors/cleaning.jpg', alt: 'Person in protective gear cleaning a window', credit: ''
    },
    {
      id: 'consultancy', name: 'Marketing & Business Consultancy',
      summary: 'Advisory, marketing and business-services firms that help companies grow, and partners who scale with them.',
      tags: ['Advisory', 'Marketing', 'Business services'],
      image: 'assets/img/sectors/consultancy.jpg', alt: 'Team planning with notes on a wall', credit: ''
    },
    {
      id: 'vehicles', name: 'Car Sales & Vehicle Trading',
      summary: 'Dealerships, vehicle importers and fleet traders, and the stock finance and partners they rely on.',
      tags: ['Dealerships', 'Vehicle imports', 'Fleet'],
      image: 'assets/img/sectors/vehicles.jpg', alt: 'Saloon car on a highway', credit: ''
    },
    {
      id: 'mining', name: 'Civil Maintenance & Mining',
      summary: 'Mining operations, mining services and civil maintenance contractors supporting the resource sectors of Zimbabwe and South Africa.',
      tags: ['Mining services', 'Civil works', 'Plant & equipment'],
      image: 'assets/img/sectors/mining.jpg', alt: 'Excavators and trucks in an open-cast mine', credit: ''
    }
  ],

  /* SAMPLE opportunities. These are illustrative placeholders, not real
     businesses or live deals. Replace them only with opportunities the owner
     has authorised you to publish. Leave `capital` as 'Disclosed on enquiry'
     unless a figure is authorised. */
  opportunities: [
    {
      ref: 'SAMPLE-001', sample: true,
      name: 'Horticulture packhouse expansion',
      country: 'Zimbabwe', region: 'Mashonaland East',
      sector: 'agriculture', type: 'Expansion capital',
      summary: 'An established grower seeking a capital partner to expand cold-chain and packing capacity for export markets.',
      capital: 'Disclosed on enquiry', image: 'assets/img/sectors/agriculture.jpg', alt: 'Young maize plants in a field'
    },
    {
      ref: 'SAMPLE-002', sample: true,
      name: 'Regional cross-border haulage fleet',
      country: 'Zimbabwe', region: 'Harare',
      sector: 'logistics', type: 'Strategic partnership',
      summary: 'A haulage operator looking for a strategic partner to add capacity on regional trade corridors.',
      capital: 'Disclosed on enquiry', image: 'assets/img/sectors/logistics.jpg', alt: 'Truck on a mountain road'
    },
    {
      ref: 'SAMPLE-003', sample: true,
      name: 'Mixed-use commercial development',
      country: 'Zimbabwe', region: 'Bulawayo',
      sector: 'property', type: 'Project co-investment',
      summary: 'A developer with an identified site seeking co-investors for a retail and office development.',
      capital: 'Disclosed on enquiry', image: 'assets/img/sectors/property.jpg', alt: 'Office towers seen from the street'
    },
    {
      ref: 'SAMPLE-004', sample: true,
      name: 'Mining services equipment partner',
      country: 'Zambia', region: 'Copperbelt',
      sector: 'mining', type: 'Joint venture',
      summary: 'A mining-services contractor seeking a joint-venture partner for plant and equipment.',
      capital: 'Disclosed on enquiry', image: 'assets/img/sectors/mining.jpg', alt: 'Excavators and trucks in an open-cast mine'
    },
    {
      ref: 'SAMPLE-005', sample: true,
      name: 'Managed IT services platform',
      country: 'Botswana', region: 'Gaborone',
      sector: 'it', type: 'Growth capital',
      summary: 'A managed-services provider with recurring contracts seeking growth capital to enter new markets.',
      capital: 'Disclosed on enquiry', image: 'assets/img/sectors/it.jpg', alt: 'Cabling in server racks'
    },
    {
      ref: 'SAMPLE-006', sample: true,
      name: 'Wholesale distribution network',
      country: 'Mozambique', region: 'Beira',
      sector: 'trading', type: 'Acquisition opportunity',
      summary: 'Owners of a wholesale distribution business open to a partial sale to a strategic buyer.',
      capital: 'Disclosed on enquiry', image: 'assets/img/sectors/trading.jpg', alt: 'Aisle of stacked pallets in a warehouse'
    }
  ],

  /* SAMPLE insights. Placeholder articles to show the layout. */
  insights: [
    {
      id: 'i1', sample: true, featured: true,
      category: 'Market perspectives',
      title: 'Why patient capital matters in African markets',
      excerpt: 'A perspective on long-term partnership, local knowledge and building relationships before transactions.',
      date: '12 January 2027 (sample)', read: '6 min read', image: 'assets/img/sectors/consultancy.jpg', alt: 'Team planning with notes on a wall'
    },
    {
      id: 'i2', sample: true, category: 'Zimbabwean business',
      title: 'Notes on Zimbabwe\'s business landscape',
      excerpt: 'Observations on the sectors, regions and business owners we meet across the country.',
      date: '26 January 2027 (sample)', read: '5 min read', image: 'assets/img/sectors/property.jpg', alt: 'Office towers seen from the street'
    },
    {
      id: 'i3', sample: true, category: 'Agriculture',
      title: 'From field to market: the agribusiness value chain',
      excerpt: 'Where the gaps in the agricultural value chain sit, and what kind of partners can help close them.',
      date: '9 February 2027 (sample)', read: '7 min read', image: 'assets/img/sectors/agriculture.jpg', alt: 'Young maize plants in a field'
    },
    {
      id: 'i4', sample: true, category: 'Infrastructure',
      title: 'Corridors, not just roads: logistics across SADC',
      excerpt: 'How regional trade corridors shape opportunity for transport, warehousing and cross-border trade.',
      date: '23 February 2027 (sample)', read: '6 min read', image: 'assets/img/sectors/logistics.jpg', alt: 'Truck on a mountain road'
    },
    {
      id: 'i5', sample: true, category: 'Investment research',
      title: 'What investors ask first about an African opportunity',
      excerpt: 'The questions that come up before any serious conversation, and how business owners can prepare.',
      date: '9 March 2027 (sample)', read: '4 min read', image: 'assets/img/sectors/import-export.jpg', alt: 'Container ship being loaded under port cranes'
    },
    {
      id: 'i6', sample: true, category: 'Emerging industries',
      title: 'The quiet rise of African technology services',
      excerpt: 'A look at the IT and digital-services businesses growing alongside traditional industries.',
      date: '23 March 2027 (sample)', read: '5 min read', image: 'assets/img/sectors/it.jpg', alt: 'Cabling in server racks'
    }
  ]
};
