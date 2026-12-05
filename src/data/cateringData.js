export const MENU_CATEGORIES = [
  'Vegetarian',
  'Non-Vegetarian',
  'Rajasthani Specialities',
  'Starters',
  'Main Course',
  'Desserts',
  'Beverages',
];

export const GALLERY_CATEGORIES = [
  'All',
  'Weddings',
  'Food Presentation',
  'Buffet Setups',
  'Private Events',
  'Corporate Events',
];

export const EVENT_TYPE_OPTIONS = [
  'Wedding',
  'Reception',
  'Birthday',
  'Anniversary',
  'Corporate Event',
  'Private Party',
  'Outdoor Event',
  'Other',
];

export const DIET_PREFERENCE_OPTIONS = [
  'Both Veg & Non-Veg',
  'Pure Vegetarian',
  'Non-Vegetarian',
];

export const BUDGET_RANGE_OPTIONS = [
  'Prefer to discuss on WhatsApp / call',
  'Intimate Gathering',
  'Mid-Scale Celebration',
  'Grand VVIP Celebration',
];

export const WHY_CHOOSE_US = [
  {
    title: 'Authentic Taste',
    description:
      'Time-honored Rajasthani and Indian recipes prepared with carefully balanced spices and fresh ingredients.',
    icon: 'utensils',
  },
  {
    title: 'Thoughtful Food Presentation',
    description:
      'Refined buffet styling, traditional copper and brass accents, and crisp culinary counters tailored to your venue.',
    icon: 'sparkles',
  },
  {
    title: 'Personalised Event Planning',
    description:
      'Every menu and service flow is thoughtfully planned around your occasion, guest count, and preferences.',
    icon: 'calendar',
  },
  {
    title: 'Professional Service',
    description:
      'Disciplined kitchen execution and courteous, uniformed hospitality staff focused on seamless timing.',
    icon: 'shield',
  },
  {
    title: 'Attention to Detail',
    description:
      'From welcome refreshments to final desserts, every course is monitored for warmth, hygiene, and consistency.',
    icon: 'award',
  },
  {
    title: 'Hospitality for Every Guest',
    description:
      'Warm, attentive VVIP care that ensures elders, families, and dignitaries feel genuinely looked after.',
    icon: 'heart',
  },
];

export const DEFAULT_BUSINESS_INFO = {
  id: 1,
  business_name: 'Shree Rajasthan Caterers',
  tagline: 'Authentic Taste · VVIP Service',
  contact_person: null,
  phone: '+91 87339 19893',
  whatsapp_number: '+918733919893',
  instagram_url: 'https://www.instagram.com/chef_shravankumar/',
  established_year: '1972',
  verified_address: null,
  google_maps_embed_url: null,
  about_story:
    'Creating memorable celebrations through exceptional food, thoughtful presentation and warm hospitality. Serving with pride since 1972, Shree Rajasthan Caterers brings royal Indian culinary tradition and attentive VVIP service to weddings, private gatherings, and corporate events.',
  chef_bio:
    'Connect with Chef Shravan Kumar (@chef_shravankumar) on Instagram for culinary glimpses, festive spreads, and event presentations by Shree Rajasthan Caterers.',
};

export const DEFAULT_SERVICES = [
  {
    id: 'svc-wedding-catering',
    slug: 'wedding-catering',
    number: '01',
    title: 'Wedding Catering',
    subtitle: '01 · Royal Weddings',
    description:
      'Bespoke wedding feasts combining traditional Rajasthani warmth, live culinary counters, and attentive VVIP hospitality.',
    highlights: [
      'Customisable Veg & Non-Veg Spreads',
      'Live Chaat & Tandoor Stations',
      'Royal Thali & Buffet Styling',
      'Dedicated Event Hospitality Team',
    ],
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    sort_order: 1,
  },
  {
    id: 'svc-reception-catering',
    slug: 'reception-catering',
    number: '02',
    title: 'Reception Catering',
    subtitle: '02 · Grand Receptions',
    description:
      'Refined evening reception banquets with curated welcome beverages, artisan mithai displays, and smooth buffet flow.',
    highlights: [
      'Grand Banquet Presentation',
      'Artisan Dessert Counters',
      'Welcome Refreshment Service',
      'Coordinated Guest Flow',
    ],
    image_url: '/images/anniversary-standard.jpg',
    is_featured: true,
    sort_order: 2,
  },
  {
    id: 'svc-private-parties',
    slug: 'private-parties',
    number: '03',
    title: 'Private Parties',
    subtitle: '03 · Intimate Gatherings',
    description:
      'Warm, thoughtfully paced catering for housewarmings, engagements, and private family dinners hosted with care.',
    highlights: [
      'Tailored Home & Villa Menus',
      'Pure Veg & Custom Preferences',
      'Courteous Serving Staff',
      'Complete Setup & Wrap-Up',
    ],
    image_url: '/images/family-celebration.jpg',
    is_featured: true,
    sort_order: 3,
  },
  {
    id: 'svc-birthday-anniversary',
    slug: 'birthday-anniversary-events',
    number: '04',
    title: 'Birthday & Anniversary Events',
    subtitle: '04 · Milestone Moments',
    description:
      'Joyful celebration menus crafted for multi-generational guests—pairing classic favorites with vibrant starters and sweets.',
    highlights: [
      'All-Age Menu Balance',
      'Live Snack & Chaat Corners',
      'Traditional Mithai Platters',
      'Flexible Spice Levels',
    ],
    image_url: '/images/artisan-sweets.jpg',
    is_featured: true,
    sort_order: 4,
  },
  {
    id: 'svc-corporate-events',
    slug: 'corporate-events',
    number: '05',
    title: 'Corporate Events',
    subtitle: '05 · Executive Hospitality',
    description:
      'Punctual, impeccably organized corporate dining for conferences, launches, and leadership gatherings.',
    highlights: [
      'On-Time Setup & Execution',
      'Clear Dietary Labeling',
      'Refined Executive Buffets',
      'Dedicated Beverage Service',
    ],
    image_url: '/images/cat-2.jpg',
    is_featured: true,
    sort_order: 5,
  },
  {
    id: 'svc-outdoor-catering',
    slug: 'outdoor-catering',
    number: '06',
    title: 'Outdoor Catering',
    subtitle: '06 · Courtyards & Lawns',
    description:
      'Full-scale open-air catering with glowing live counters, brass and marigold styling, and reliable outdoor logistics.',
    highlights: [
      'On-Site Live Kitchens',
      'Marigold & Brass Counter Styling',
      'High-Capacity Guest Flow',
      'Seamless Lawn & Courtyard Setup',
    ],
    image_url: '/images/live-counters.jpg',
    is_featured: true,
    sort_order: 6,
  },
  {
    id: 'svc-special-celebrations',
    slug: 'special-celebrations',
    number: '07',
    title: 'Special Celebrations',
    subtitle: '07 · Festive & Cultural',
    description:
      'Custom celebratory dining crafted for poojas, festive evenings, and cherished family traditions.',
    highlights: [
      'Festive Traditional Menus',
      'Custom Regional Selections',
      'Fresh Beverage Bars',
      'Adaptable Guest Counts',
    ],
    image_url: '/images/hero-feast.jpg',
    is_featured: true,
    sort_order: 7,
  },
];

// Clearly marked sample menu structure for owner customisation (no fabricated prices or availability claims)
export const DEFAULT_MENU_ITEMS = [
  {
    id: 'menu-1',
    name: 'Paneer Lababdar',
    description:
      'Sample dish (customisable): Cottage cheese simmered in a rich tomato-cashew gravy finished with aromatic herbs.',
    category: 'Vegetarian',
    dietary_type: 'Veg',
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    is_sample: true,
    sort_order: 1,
  },
  {
    id: 'menu-2',
    name: 'Vegetable Zafrani Pulao',
    description:
      'Sample dish (customisable): Fragrant basmati rice cooked with seasonal vegetables, saffron strands, and roasted nuts.',
    category: 'Vegetarian',
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 2,
  },
  {
    id: 'menu-3',
    name: 'Rajasthani Laal Maas',
    description:
      'Sample dish (customisable): Slow-braised mutton prepared with Mathania red chilies, garlic, and whole spices.',
    category: 'Non-Vegetarian',
    dietary_type: 'Non-Veg',
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    is_sample: true,
    sort_order: 3,
  },
  {
    id: 'menu-4',
    name: 'Saffron Chicken Dum Biryani',
    description:
      'Sample dish (customisable): Aged basmati rice layered with spiced chicken, caramelized onions, mint, and saffron.',
    category: 'Non-Vegetarian',
    dietary_type: 'Non-Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 4,
  },
  {
    id: 'menu-5',
    name: 'Dal Baati Churma',
    description:
      'Sample dish (customisable): Traditional baked wheat baatis served with five-lentil panchmel dal, ghee, and dry-fruit churma.',
    category: 'Rajasthani Specialities',
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: true,
    is_sample: true,
    sort_order: 5,
  },
  {
    id: 'menu-6',
    name: 'Gatte Ki Sabzi',
    description:
      'Sample dish (customisable): Steamed gram-flour dumplings simmered in a tangy spiced yogurt gravy tempered with cumin.',
    category: 'Rajasthani Specialities',
    dietary_type: 'Veg',
    image_url: '/images/hero-feast.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 6,
  },
  {
    id: 'menu-7',
    name: 'Ker Sangri',
    description:
      'Sample dish (customisable): Heritage desert beans and berries slow-cooked with dry red chilies and warm Rajasthani spices.',
    category: 'Rajasthani Specialities',
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 7,
  },
  {
    id: 'menu-8',
    name: 'Paneer Tikka Shashlik',
    description:
      'Sample dish (customisable): Charcoal-grilled cottage cheese skewers marinated in hung curd, saffron, and spices.',
    category: 'Starters',
    dietary_type: 'Veg',
    image_url: '/images/gallery-people-1.jpg',
    is_featured: true,
    is_sample: true,
    sort_order: 8,
  },
  {
    id: 'menu-9',
    name: 'Jodhpuri Mirchi Vada & Chaat Counter',
    description:
      'Sample dish (customisable): Crisp spiced chili fritters paired with live street chaat and fresh chutneys.',
    category: 'Starters',
    dietary_type: 'Veg',
    image_url: '/images/live-counters.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 9,
  },
  {
    id: 'menu-10',
    name: 'Murgh Malai Kebab',
    description:
      'Sample dish (customisable): Tender chicken morsels marinated with cream and cardamom, finished in the clay tandoor.',
    category: 'Starters',
    dietary_type: 'Non-Veg',
    image_url: '/images/gallery-people-1.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 10,
  },
  {
    id: 'menu-11',
    name: 'Dal Makhani',
    description:
      'Sample dish (customisable): Whole black lentils slow-simmered overnight with tomatoes, butter, and subtle cream.',
    category: 'Main Course',
    dietary_type: 'Veg',
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    is_sample: true,
    sort_order: 11,
  },
  {
    id: 'menu-12',
    name: 'Assorted Tandoori Breads',
    description:
      'Sample dish (customisable): Freshly baked butter naan, missi roti, and laccha paratha served hot from the tandoor.',
    category: 'Main Course',
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 12,
  },
  {
    id: 'menu-13',
    name: 'Moong Dal & Gajar Halwa',
    description:
      'Sample dish (customisable): Slow-roasted festive halwa prepared in pure ghee and garnished with pistachios and almonds.',
    category: 'Desserts',
    dietary_type: 'Veg',
    image_url: '/images/artisan-sweets.jpg',
    is_featured: true,
    is_sample: true,
    sort_order: 13,
  },
  {
    id: 'menu-14',
    name: 'Warm Gulab Jamun',
    description:
      'Sample dish (customisable): Golden khoya dumplings steeped in saffron-cardamom syrup, served warm.',
    category: 'Desserts',
    dietary_type: 'Veg',
    image_url: '/images/real-sweets.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 14,
  },
  {
    id: 'menu-15',
    name: 'Kesar Badam Thandai & Mocktails',
    description:
      'Sample dish (customisable): Chilled saffron-almond milk served alongside seasonal fruit coolers and refreshing mocktails.',
    category: 'Beverages',
    dietary_type: 'Veg',
    image_url: '/images/live-counters.jpg',
    is_featured: true,
    is_sample: true,
    sort_order: 15,
  },
  {
    id: 'menu-16',
    name: 'Royal Masala Chai & Brewed Coffee',
    description:
      'Sample dish (customisable): Freshly brewed spiced masala tea and aromatic coffee served hot throughout your celebration.',
    category: 'Beverages',
    dietary_type: 'Veg',
    image_url: '/images/anniversary-standard.jpg',
    is_featured: false,
    is_sample: true,
    sort_order: 16,
  },
];

// 10 distinct usable images from public/images/ — zero duplicate repeats
export const DEFAULT_GALLERY_IMAGES = [
  {
    id: 'gal-1',
    title: 'Royal Courtyard Chaat & Mocktail Counter',
    caption: 'Marigold-adorned live culinary counter with hammered copper handis and warm lanterns',
    category: 'Buffet Setups',
    image_url: '/images/live-counters.jpg',
    sort_order: 1,
  },
  {
    id: 'gal-2',
    title: 'Signature Wedding Buffet Spread',
    caption: 'Brass-accented ceramic chafing dishes with aromatic curries, naan and accompaniments',
    category: 'Weddings',
    image_url: '/images/event-buffet.jpg',
    sort_order: 2,
  },
  {
    id: 'gal-3',
    title: 'Traditional Copper Thali Presentation',
    caption: 'Indian thali service with saffron rice, curries, raita, gulab jamun and tandoori naan',
    category: 'Food Presentation',
    image_url: '/images/real-biryani.jpg',
    sort_order: 3,
  },
  {
    id: 'gal-4',
    title: 'Artisan Rajasthani Mithai Platter',
    caption: 'Saffron halwa, barfi and silver-leaf gulab jamun plated on hammered copper',
    category: 'Food Presentation',
    image_url: '/images/artisan-sweets.jpg',
    sort_order: 4,
  },
  {
    id: 'gal-5',
    title: 'Grand Reception Banquet & Sweet Hall',
    caption: 'Banquet hall spread featuring kaju katli, laddu, hot chafing dishes and warm gulab jamun',
    category: 'Weddings',
    image_url: '/images/anniversary-standard.jpg',
    sort_order: 5,
  },
  {
    id: 'gal-6',
    title: 'Intimate Family Celebration Table',
    caption: 'Warm gathering spread with samosas, skewers, curries, naan and fresh salads',
    category: 'Private Events',
    image_url: '/images/family-celebration.jpg',
    sort_order: 6,
  },
  {
    id: 'gal-7',
    title: 'Festive Brass-Lamp Feast',
    caption: 'Traditional celebratory spread styled with brass oil lamp, marigold garlands and kheer',
    category: 'Food Presentation',
    image_url: '/images/hero-feast.jpg',
    sort_order: 7,
  },
  {
    id: 'gal-8',
    title: 'Executive Corporate Buffet Service',
    caption: 'Formal chafing dishes, stacked chinaware, silverware and printed dining menu',
    category: 'Corporate Events',
    image_url: '/images/cat-2.jpg',
    sort_order: 8,
  },
  {
    id: 'gal-9',
    title: 'Candlelit Grazing & Salad Arrangement',
    caption: 'Curated evening buffet spread arranged for private celebrations',
    category: 'Private Events',
    image_url: '/images/buf-10.jpg',
    sort_order: 9,
  },
  {
    id: 'gal-10',
    title: 'Evening Live Grill Skewers',
    caption: 'Freshly prepared skewers served hot at a glowing evening station',
    category: 'Buffet Setups',
    image_url: '/images/gallery-people-1.jpg',
    sort_order: 10,
  },
];

export const DEFAULT_PACKAGES = [
  {
    id: 'pkg-classic',
    name: 'Classic Celebration',
    tagline: 'Refined & Warm Hospitality',
    description:
      'A thoughtful, well-balanced catering format crafted for intimate family gatherings, housewarmings, and executive lunches.',
    inclusions: [
      'Welcome beverage station',
      'Curated starter selection',
      'Signature main course spread',
      'Assorted Indian breads & aromatic rice',
      'Traditional Indian desserts',
      'Trained service staff & complete setup',
    ],
    ideal_for: 'Private parties, birthdays & intimate dinners',
    sort_order: 1,
  },
  {
    id: 'pkg-signature',
    name: 'Signature Royal',
    tagline: 'Most Requested Wedding Format',
    description:
      'A rich multi-course culinary showcase pairing Rajasthani specialities with live counters and attentive VVIP service.',
    inclusions: [
      'Signature welcome drinks & mocktail bar',
      'Multiple live chaat & tandoor stations',
      'Rajasthani Specialities & multi-cuisine mains',
      'Dedicated Veg & Non-Veg preparation care',
      'Artisan mithai & warm dessert counter',
      'Dedicated event captain & uniformed stewards',
    ],
    ideal_for: 'Weddings, receptions & milestone anniversaries',
    sort_order: 2,
  },
  {
    id: 'pkg-vvip',
    name: 'Grand VVIP Darbar',
    tagline: 'Bespoke Palace-Scale Dining',
    description:
      'Fully customised multi-day banquet curation designed around your guest list, regional rituals, and elevated culinary presentation.',
    inclusions: [
      'Bespoke menu planning consultation',
      'Extensive live culinary counters',
      'Dedicated VVIP table & hospitality service',
      'Customised Rajasthani heritage thali or buffet',
      'Curated dessert lounge & masala chai bar',
      'End-to-end kitchen logistics & supervision',
    ],
    ideal_for: 'Destination weddings, grand receptions & VIP galas',
    sort_order: 3,
  },
];
