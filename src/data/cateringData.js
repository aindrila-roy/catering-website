export const MENU_CATEGORIES = [
  'Rajasthani Special',
  'Vegetarian',
  'Non-Vegetarian',
  'Starters',
  'Main Course',
  'Desserts',
  'Beverages',
];

export const GALLERY_CATEGORIES = [
  'All',
  'Food Gallery',
  'Wedding Buffet',
  'Catering Arrangements',
  'Event Photography',
];

export const EVENT_TYPE_OPTIONS = [
  'Wedding Catering',
  'Wedding Reception',
  'Birthday Party',
  'Anniversary Celebration',
  'Corporate Catering',
  'Private Event',
  'Outdoor Catering',
  'Special Occasion',
];

export const DIET_PREFERENCE_OPTIONS = [
  'Both Veg & Non-Veg',
  'Pure Vegetarian',
  'Non-Vegetarian',
];

export const BUDGET_RANGE_OPTIONS = [
  'Prefer to discuss on call',
  'Intimate / Custom Gathering',
  'Mid-Scale Celebration',
  'Grand VVIP Banquet',
];

export const DEFAULT_BUSINESS_INFO = {
  id: 1,
  business_name: 'Shree Rajasthan Caterers',
  tagline: 'Authentic Taste • VVIP Service',
  contact_person: 'Vaishnav Shubham',
  phone: '+91 87339 19893',
  whatsapp_number: '+918733919893',
  instagram_url: 'https://www.instagram.com/chef_shravankumar/',
  established_year: '1972',
  verified_address: null,
  google_maps_embed_url: null,
  about_story:
    'Serving delicious memories since 1972, Shree Rajasthan Caterers brings together royal Rajasthani culinary traditions, carefully sourced ingredients, and attentive VVIP service for weddings, family milestones, and corporate hospitality.',
  chef_bio:
    'Chef Shravan Kumar (@chef_shravankumar) leads the culinary presentation showcased by Shree Rajasthan Caterers, blending authentic regional recipes with thoughtful hospitality for grand celebrations and intimate gatherings alike.',
};

export const DEFAULT_SERVICES = [
  {
    id: 'svc-wedding-catering',
    slug: 'wedding-catering',
    title: 'Wedding Catering',
    subtitle: 'Haldi • Mehendi • Sangeet • Wedding Feast',
    description:
      'Bespoke multi-day wedding dining crafted with royal Rajasthani warmth, glowing live stations, and attentive VVIP hospitality.',
    highlights: [
      'Custom Veg & Non-Veg Spreads',
      'Live Chaat & Tandoor Counters',
      'Royal Thali & Buffet Service',
      'Dedicated Event Supervisors',
    ],
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    sort_order: 1,
  },
  {
    id: 'svc-wedding-receptions',
    slug: 'wedding-receptions',
    title: 'Wedding Receptions',
    subtitle: 'Grand Evening Banquets & Gala Dinners',
    description:
      'Refined reception buffets, curated welcome drinks, and synchronized table service designed for unforgettable evening banquets.',
    highlights: [
      'Grand Buffet Styling',
      'Artisan Mithai & Desserts',
      'Welcome Mocktail Service',
      'White-Glove Hospitality',
    ],
    image_url: '/images/anniversary-standard.jpg',
    is_featured: true,
    sort_order: 2,
  },
  {
    id: 'svc-birthday-parties',
    slug: 'birthday-parties',
    title: 'Birthday Parties',
    subtitle: 'Milestone Birthdays & Family Soirees',
    description:
      'Joyful, crowd-pleasing menus featuring crisp live starters, snack bars, and comforting mains enjoyed by every generation.',
    highlights: [
      'Live Snack & Chaat Corners',
      'All-Age Menu Favorites',
      'Customisable Courses',
      'Complete Setup & Cleanup',
    ],
    image_url: '/images/family-celebration.jpg',
    is_featured: false,
    sort_order: 3,
  },
  {
    id: 'svc-anniversary-celebrations',
    slug: 'anniversary-celebrations',
    title: 'Anniversary Celebrations',
    subtitle: 'Silver • Golden • Family Milestone Dinners',
    description:
      'Warm, comforting meals crafted for multi-generational dining—pairing nostalgic family classics with festive presentation.',
    highlights: [
      'Multi-Generational Favorites',
      'Traditional Mithai Platters',
      'Flexible Spice Levels',
      'Warm Table Attention',
    ],
    image_url: '/images/artisan-sweets.jpg',
    is_featured: true,
    sort_order: 4,
  },
  {
    id: 'svc-corporate-catering',
    slug: 'corporate-catering',
    title: 'Corporate Catering',
    subtitle: 'Conferences • Launches • Executive Lunches',
    description:
      'Punctual, impeccably organized corporate dining with clear vegetarian and non-vegetarian labeling for teams and VIP guests.',
    highlights: [
      'Punctual Buffet Setup',
      'Clear Dietary Labeling',
      'Executive Hospitality',
      'Fresh Beverage Counters',
    ],
    image_url: '/images/cat-2.jpg',
    is_featured: false,
    sort_order: 5,
  },
  {
    id: 'svc-private-events',
    slug: 'private-events',
    title: 'Private Events',
    subtitle: 'Housewarmings • Engagements • Family Gatherings',
    description:
      'Intimate home and boutique venue catering tailored around your family traditions, dietary preferences, and guest comfort.',
    highlights: [
      'Pure Veg & Custom Options',
      'Home-Friendly Setup',
      'Attentive Serving Staff',
      'Post-Event Cleanup Included',
    ],
    image_url: '/images/hero-feast.jpg',
    is_featured: false,
    sort_order: 6,
  },
  {
    id: 'svc-outdoor-catering',
    slug: 'outdoor-catering',
    title: 'Outdoor Catering',
    subtitle: 'Palace Lawns • Farmhouse Venues • Courtyards',
    description:
      'Full-scale open-air catering with glowing live counters, insulated service ware, and smooth high-volume guest flow.',
    highlights: [
      'On-Site Live Kitchens',
      'Marigold & Brass Styling',
      'Smooth Guest Flow',
      'Outdoor Logistics Team',
    ],
    image_url: '/images/live-counters.jpg',
    is_featured: true,
    sort_order: 7,
  },
  {
    id: 'svc-special-occasions',
    slug: 'special-occasions',
    title: 'Special Occasions',
    subtitle: 'Festive Feasts • Baby Showers • Cultural Galas',
    description:
      'Seasonal celebratory spreads and custom regional menus prepared fresh for life’s cherished traditions.',
    highlights: [
      'Festive Sweet Displays',
      'Regional Specialties',
      'Live Beverage Stations',
      'Custom Guest Counts',
    ],
    image_url: '/images/buf-10.jpg',
    is_featured: false,
    sort_order: 8,
  },
];

export const DEFAULT_MENU_ITEMS = [
  {
    id: 'menu-1',
    name: 'Dal Baati Churma',
    description:
      'Traditional baked wheat baatis served with five-lentil panchmel dal, pure ghee, and aromatic dry-fruit churma.',
    category: 'Rajasthani Special',
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: true,
    sort_order: 1,
  },
  {
    id: 'menu-2',
    name: 'Gatte Ki Sabzi',
    description:
      'Steamed gram-flour dumplings simmered in a tangy spiced yogurt gravy tempered with cumin and asafoetida.',
    category: 'Rajasthani Special',
    dietary_type: 'Veg',
    image_url: '/images/hero-feast.jpg',
    is_featured: false,
    sort_order: 2,
  },
  {
    id: 'menu-3',
    name: 'Ker Sangri',
    description:
      'Heritage Rajasthani desert berries and beans slow-cooked with dry red chilies, amchur, and aromatic spices.',
    category: 'Rajasthani Special',
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: false,
    sort_order: 3,
  },
  {
    id: 'menu-4',
    name: 'Rajasthani Laal Maas',
    description:
      'Slow-braised mutton cooked with fiery Mathania red chilies, garlic, and whole roasted spices.',
    category: 'Non-Vegetarian',
    dietary_type: 'Non-Veg',
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    sort_order: 4,
  },
  {
    id: 'menu-5',
    name: 'Paneer Tikka Shashlik',
    description:
      'Charcoal-grilled cottage cheese cubes marinated in hung curd, saffron, and Kashmiri spices.',
    category: 'Starters',
    dietary_type: 'Veg',
    image_url: '/images/gallery-people-1.jpg',
    is_featured: true,
    sort_order: 5,
  },
  {
    id: 'menu-6',
    name: 'Jodhpuri Mirchi Vada & Live Chaat',
    description:
      'Crisp stuffed chili fritters alongside live street chaat, tangy chutneys, and whipped yogurt.',
    category: 'Starters',
    dietary_type: 'Veg',
    image_url: '/images/live-counters.jpg',
    is_featured: false,
    sort_order: 6,
  },
  {
    id: 'menu-7',
    name: 'Murgh Malai Kebab',
    description:
      'Tender chicken morsels marinated with cream, cardamom, and cheese, finished in the clay tandoor.',
    category: 'Starters',
    dietary_type: 'Non-Veg',
    image_url: '/images/gallery-people-1.jpg',
    is_featured: false,
    sort_order: 7,
  },
  {
    id: 'menu-8',
    name: 'Paneer Lababdar',
    description:
      'Soft cottage cheese simmered in a rich tomato-cashew gravy finished with kasuri methi.',
    category: 'Vegetarian',
    dietary_type: 'Veg',
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    sort_order: 8,
  },
  {
    id: 'menu-9',
    name: 'Dal Makhani',
    description:
      'Whole black lentils slow-simmered overnight with tomatoes, butter, and subtle cream.',
    category: 'Main Course',
    dietary_type: 'Veg',
    image_url: '/images/event-buffet.jpg',
    is_featured: false,
    sort_order: 9,
  },
  {
    id: 'menu-10',
    name: 'Saffron Chicken Dum Biryani',
    description:
      'Aged basmati rice layered with spiced chicken, caramelized onions, fresh mint, and saffron.',
    category: 'Main Course',
    dietary_type: 'Non-Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: true,
    sort_order: 10,
  },
  {
    id: 'menu-11',
    name: 'Vegetable Zafrani Pulao',
    description:
      'Fragrant basmati rice cooked with seasonal vegetables, saffron strands, and roasted cashews.',
    category: 'Vegetarian',
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: false,
    sort_order: 11,
  },
  {
    id: 'menu-12',
    name: 'Moong Dal & Gajar Halwa',
    description:
      'Slow-roasted festive halwa prepared in pure ghee and garnished with pistachios and almonds.',
    category: 'Desserts',
    dietary_type: 'Veg',
    image_url: '/images/artisan-sweets.jpg',
    is_featured: true,
    sort_order: 12,
  },
  {
    id: 'menu-13',
    name: 'Warm Gulab Jamun',
    description:
      'Golden khoya dumplings steeped in saffron-cardamom syrup, served warm.',
    category: 'Desserts',
    dietary_type: 'Veg',
    image_url: '/images/real-sweets.jpg',
    is_featured: false,
    sort_order: 13,
  },
  {
    id: 'menu-14',
    name: 'Kesar Badam Thandai & Mocktail Bar',
    description:
      'Chilled saffron-almond milk served alongside fresh seasonal fruit coolers and herbal infusions.',
    category: 'Beverages',
    dietary_type: 'Veg',
    image_url: '/images/live-counters.jpg',
    is_featured: true,
    sort_order: 14,
  },
  {
    id: 'menu-15',
    name: 'Royal Masala Chai & Brewed Coffee',
    description:
      'Freshly brewed spiced masala tea and aromatic coffee served hot throughout your celebration.',
    category: 'Beverages',
    dietary_type: 'Veg',
    image_url: '/images/anniversary-standard.jpg',
    is_featured: false,
    sort_order: 15,
  },
];

export const DEFAULT_GALLERY_IMAGES = [
  {
    id: 'gal-1',
    title: 'Royal Courtyard Chaat & Mocktail Counter',
    caption: 'Marigold-adorned live culinary station with hammered copper handis',
    category: 'Catering Arrangements',
    image_url: '/images/live-counters.jpg',
    sort_order: 1,
  },
  {
    id: 'gal-2',
    title: 'Signature Wedding Buffet Spread',
    caption: 'Brass-accented chafing dishes with aromatic curries, naan and chutneys',
    category: 'Wedding Buffet',
    image_url: '/images/event-buffet.jpg',
    sort_order: 2,
  },
  {
    id: 'gal-3',
    title: 'Copper Thali Presentation',
    caption: 'Traditional Indian thali service with saffron rice, curries, raita and sweet',
    category: 'Food Gallery',
    image_url: '/images/real-biryani.jpg',
    sort_order: 3,
  },
  {
    id: 'gal-4',
    title: 'Artisan Rajasthani Mithai Platter',
    caption: 'Saffron halwa, barfi and silver-leaf gulab jamun plated on hammered copper',
    category: 'Food Gallery',
    image_url: '/images/artisan-sweets.jpg',
    sort_order: 4,
  },
  {
    id: 'gal-5',
    title: 'Grand Reception Banquet & Sweet Hall',
    caption: 'Celebration hall spread with kaju katli, laddu and warm gulab jamun',
    category: 'Wedding Buffet',
    image_url: '/images/anniversary-standard.jpg',
    sort_order: 5,
  },
  {
    id: 'gal-6',
    title: 'Family Celebration Buffet Table',
    caption: 'Warm gathering spread with samosas, skewers, curries and fresh salads',
    category: 'Event Photography',
    image_url: '/images/family-celebration.jpg',
    sort_order: 6,
  },
  {
    id: 'gal-7',
    title: 'Festive Brass-Lamp Feast',
    caption: 'Traditional feast styling with brass diya, marigold garlands and kheer',
    category: 'Catering Arrangements',
    image_url: '/images/hero-feast.jpg',
    sort_order: 7,
  },
  {
    id: 'gal-8',
    title: 'Evening Tandoor Skewers',
    caption: 'Freshly prepared skewers served at an evening live counter',
    category: 'Event Photography',
    image_url: '/images/gallery-people-1.jpg',
    sort_order: 8,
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
    ideal_for: 'Intimate gatherings, birthdays & private dinners',
    sort_order: 1,
  },
  {
    id: 'pkg-signature',
    name: 'Signature Royal',
    tagline: 'Most Requested Wedding Format',
    description:
      'A rich multi-course culinary showcase pairing Rajasthani specialties with crowd-favorite live counters and warm VVIP service.',
    inclusions: [
      'Signature welcome drinks & mocktail bar',
      'Multiple live chaat & tandoor stations',
      'Rajasthani Special & multi-cuisine mains',
      'Separate Veg & Non-Veg kitchen prep options',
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
      'Dedicated VVIP table & butler-style service',
      'Customised Rajasthani heritage thali or buffet',
      'Curated dessert lounge & masala chai bar',
      'End-to-end kitchen logistics & supervision',
    ],
    ideal_for: 'Destination weddings, grand receptions & VIP galas',
    sort_order: 3,
  },
];
