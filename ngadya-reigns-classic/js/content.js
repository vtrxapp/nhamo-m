/* ==========================================================================
   Ngadya Reigns Group: editable site content
   --------------------------------------------------------------------------
   Edit this file to change sectors, opportunities, insights and contact
   details. No build step: save and refresh.

   Images: every sector, opportunity and insight has an `image` field.
   Leave it empty ('') to show the generated chevron artwork, or set it to a
   path such as 'assets/img/agriculture.webp' (with `alt` and `credit`) to
   show a photo. Use photos you own or have a licence for.
   ========================================================================== */
window.NR = {

  site: {
    name: 'Ngadya Reigns Group',
    // Enquiry forms open an email to this address.
    email: 'ngadyargroup@outlook.com',
    phone: '+263 79 100 1926',          // Harare
    phoneCapeTown: '+27 73 820 4035',
    whatsapp: '263791001926',          // international format without +, e.g. '2637xxxxxxxx'
    address: 'Harare, Zimbabwe'
  },

  /* Sectors of focus. The order here is the order on the site. */
  sectors: [
    {
      id: 'trading', name: 'General Trading & Wholesale',
      summary: 'General trading, wholesale and supply of goods to individuals, businesses, organisations and institutions.',
      tags: ['Wholesale', 'Supply', 'Distribution'],
      image: 'assets/img/sectors/trading.jpg', alt: 'Aisle of stacked pallets in a warehouse', alt: '', credit: ''
    },
    {
      id: 'construction', name: 'Construction & Building Services',
      summary: 'Construction and building services, from repairs and renovations to larger building work.',
      tags: ['Building', 'Renovations', 'Projects'],
      image: 'assets/img/sectors/construction.jpg', alt: 'Site team on a large concrete slab', alt: '', credit: ''
    },
    {
      id: 'logistics', name: 'Transport & Logistics',
      summary: 'Transport and logistics that move goods locally and across borders.',
      tags: ['Haulage', 'Warehousing', 'Cross-border freight'],
      image: 'assets/img/sectors/logistics.jpg', alt: 'Truck on a mountain road', alt: '', credit: ''
    },
    {
      id: 'import-export', name: 'Import & Export',
      summary: 'Importing and exporting goods between local, regional and international markets.',
      tags: ['Sourcing', 'Trade partnerships', 'Market access'],
      image: 'assets/img/sectors/import-export.jpg', alt: 'Container ship being loaded under port cranes', alt: '', credit: ''
    },
    {
      id: 'it', name: 'IT & Computer Services',
      summary: 'IT and computer services, equipment and support.',
      tags: ['IT support', 'Computers', 'Digital services'],
      image: 'assets/img/sectors/it.jpg', alt: 'Cabling in server racks', alt: '', credit: ''
    },
    {
      id: 'property', name: 'Property Management & Real Estate',
      summary: 'Property management and real estate services for residential and commercial property.',
      tags: ['Property management', 'Residential', 'Commercial'],
      image: 'assets/img/sectors/property.jpg', alt: 'Office towers seen from the street', alt: '', credit: ''
    },
    {
      id: 'agriculture', name: 'Agriculture & Farming',
      summary: 'Agriculture and farming, and the supply of produce and farm needs.',
      tags: ['Farming', 'Produce', 'Value chain'],
      image: 'assets/img/sectors/agriculture.jpg', alt: 'Farmers gathering the harvest in a field', alt: '', credit: ''
    },
    {
      id: 'cleaning', name: 'Cleaning & Maintenance Services',
      summary: 'Cleaning and maintenance for homes, offices, facilities and institutions.',
      tags: ['Cleaning', 'Facilities', 'Maintenance'],
      image: 'assets/img/sectors/cleaning.jpg', alt: 'Cleaners vacuuming and wiping down a kitchen', alt: '', credit: ''
    },
    {
      id: 'consultancy', name: 'Marketing & Business Consultancy',
      summary: 'Marketing and business consultancy that helps organisations plan, promote and grow.',
      tags: ['Marketing', 'Advisory', 'Business services'],
      image: 'assets/img/sectors/consultancy.jpg', alt: 'Team planning with notes on a wall', alt: '', credit: ''
    },
    {
      id: 'vehicles', name: 'Motor Vehicle Sales & Trading',
      summary: 'Motor vehicle sales and trading, including sourcing vehicles to order.',
      tags: ['Vehicle sales', 'Vehicle imports', 'Fleet'],
      image: 'assets/img/sectors/vehicles.jpg', alt: 'Saloon car on a highway', alt: '', credit: ''
    },
    {
      id: 'mining', name: 'Civil Maintenance & Mining',
      summary: 'Civil maintenance and mining, with the services, plant and supplies that support them.',
      tags: ['Civil works', 'Mining services', 'Plant & equipment'],
      image: 'assets/img/sectors/mining.jpg', alt: 'Excavators and trucks in an open-cast mine', alt: '', credit: ''
    }
  ],

  /* Ways to buy from, supply or work with the group. These are general, not
     listings. `route` picks the enquiry form each card opens (business,
     supplier, project or partner). To publish a real, authorised listing, add
     an entry that also has `ref`, `country` and `region`: the card then shows
     those details and the country filter appears. */
  opportunities: [
    {
      name: 'Wholesale and general goods',
      sector: 'trading', type: 'Goods', route: 'business',
      summary: 'Businesses, organisations and institutions looking for one reliable source of goods and supplies.',
      image: 'assets/img/sectors/trading.jpg', alt: 'Aisle of stacked pallets in a warehouse'
    },
    {
      name: 'Farm produce and agribusiness',
      sector: 'agriculture', type: 'Supply', route: 'supplier',
      summary: 'Growers and producers looking for buyers and new markets for what they produce.',
      image: 'assets/img/sectors/agriculture.jpg', alt: 'Farmers gathering the harvest in a field'
    },
    {
      name: 'Regional haulage and logistics',
      sector: 'logistics', type: 'Partnership', route: 'partner',
      summary: 'Transport operators who want to work with us on regional trade routes.',
      image: 'assets/img/sectors/logistics.jpg', alt: 'Truck on a mountain road'
    },
    {
      name: 'Property management',
      sector: 'property', type: 'Services', route: 'business',
      summary: 'Property owners who need residential or commercial property managed and maintained.',
      image: 'assets/img/sectors/property.jpg', alt: 'Office towers seen from the street'
    },
    {
      name: 'IT equipment and support',
      sector: 'it', type: 'Services', route: 'business',
      summary: 'Businesses and institutions that need computers, equipment and day-to-day IT support.',
      image: 'assets/img/sectors/it.jpg', alt: 'Cabling in server racks'
    },
    {
      name: 'Mining services and equipment',
      sector: 'mining', type: 'Supply', route: 'supplier',
      summary: 'Contractors and suppliers of plant, equipment and services for mining and civil works.',
      image: 'assets/img/sectors/mining.jpg', alt: 'Excavators and trucks in an open-cast mine'
    }
  ],

  /* Topics the group follows. For a published article, add `date` and `read`. */
  insights: [
    {
      id: 'i1', featured: true, category: 'Market perspectives',
      title: 'Trading across African markets',
      excerpt: 'Long-term partnership, local knowledge and building relationships before transactions.',
      image: 'assets/img/sectors/consultancy.jpg', alt: 'Team planning with notes on a wall'
    },
    {
      id: 'i2', category: 'Zimbabwean business',
      title: 'Zimbabwe\'s business landscape',
      excerpt: 'The sectors, regions and business owners shaping trade across the country.',
      image: 'assets/img/sectors/property.jpg', alt: 'Office towers seen from the street'
    },
    {
      id: 'i3', category: 'Agriculture',
      title: 'From field to market',
      excerpt: 'The gaps in the agricultural value chain, and the kind of partners who can help close them.',
      image: 'assets/img/sectors/agriculture.jpg', alt: 'Farmers gathering the harvest in a field'
    },
    {
      id: 'i4', category: 'Infrastructure',
      title: 'Trade corridors across SADC',
      excerpt: 'How regional corridors shape transport, warehousing and cross-border trade.',
      image: 'assets/img/sectors/logistics.jpg', alt: 'Truck on a mountain road'
    },
    {
      id: 'i5', category: 'Trade and supply',
      title: 'Choosing the right supplier',
      excerpt: 'The questions worth asking before placing an order, from quality and price to delivery.',
      image: 'assets/img/sectors/import-export.jpg', alt: 'Container ship being loaded under port cranes'
    },
    {
      id: 'i6', category: 'Emerging industries',
      title: 'African technology services',
      excerpt: 'The IT and digital businesses growing alongside traditional industries.',
      image: 'assets/img/sectors/it.jpg', alt: 'Cabling in server racks'
    }
  ]
};
