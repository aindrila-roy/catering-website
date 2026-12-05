export const BRAND = {
  name: 'Aurelia Catering',
  shortName: 'Aurelia',
  crest: 'A',
  tagline: 'Great Food, Served With Heart',
  established: '1998',
  address: 'Aurelia Kitchen & Tasting Room • Available for City & Destination Events',
  phones: ['+91 98409 35064', '+91 91713 63371'],
  email: 'celebrations@aureliacatering.com',
};

export const MILESTONE_CARDS = [
  {
    target: 27,
    suffix: '+ Years',
    subtitle: 'Serving families since 1998',
    title: 'Cooking Together',
    image: '/images/real-biryani.jpg',
    alt: 'Warm evening live food counter with friendly service',
  },
  {
    target: 2000,
    suffix: '+ Weddings',
    subtitle: 'Big gatherings & intimate homes',
    title: 'Celebrations Shared',
    image: '/images/real-banquet-table.jpg',
    alt: 'Large banquet hall prepared for a wedding celebration',
  },
];

export const EVENT_TYPES = [
  {
    id: 'weddings',
    title: 'Weddings & Receptions',
    subtitle: 'Weddings • Sangeet • Reception Dinner',
    description:
      'From the first welcome drink to the last late-night sweet, we take care of the food and service so you can enjoy every moment with your guests.',
    image: '/images/buf-10.jpg',
    highlights: ['Veg & Non-Veg Menus', 'Live Food Counters', 'Welcome Drinks', 'Friendly Table Service'],
  },
  {
    id: 'milestones',
    title: 'Milestone Anniversaries',
    subtitle: 'Silver • Golden • Diamond Anniversaries',
    description:
      'Warm, comforting meals made for three generations at the same table—classic family favorites paired with fresh new dishes.',
    image: '/images/real-sweets.jpg',
    highlights: ['All-Age Favorites', 'Custom Sweet Boxes', 'Seated or Buffet Service', 'Flexible Spice Levels'],
  },
  {
    id: 'family',
    title: 'Family Celebrations',
    subtitle: 'Engagement • Baby Showers • Housewarming • Birthdays',
    description:
      'Easy, joyful catering for home parties and neighborhood halls—tasty snacks, hearty mains, and a team that cleans up before they leave.',
    image: '/images/buf-11.jpg',
    highlights: ['Brunch & Dinner Spreads', 'Custom Snack Bars', 'Kid-Friendly Choices', 'Full Cleanup Included'],
  },
  {
    id: 'corporate',
    title: 'Office & Team Gatherings',
    subtitle: 'Conferences • Launches • Team Lunches',
    description:
      'Fresh, on-time meals for busy workdays and company celebrations, with clear vegetarian and non-vegetarian labeling for everyone.',
    image: '/images/cat-1.jpg',
    highlights: ['Clean Buffet Setup', 'On-Time Service', 'Fresh Juice & Mocktails', 'Clear Dietary Labels'],
  },
];

export const MENU_CATEGORIES = [
  {
    id: 'royal',
    name: 'Royal Indian Classics',
    tag: 'Veg & Non-Veg',
    image: '/images/gallery-people-5.jpg',
    description:
      'Slow-cooked biryanis, smoky kebabs, and rich home-style curries made in separate vegetarian and non-vegetarian kitchens.',
    items: [
      { name: 'Saffron Chicken Dum Biryani', type: 'Non-Veg', note: 'Fragrant basmati rice slow-cooked with tender spiced chicken & raita' },
      { name: 'Vegetable Zafrani Biryani', type: 'Veg', note: 'Seasonal vegetables, saffron, mint & caramelized onions' },
      { name: 'Lucknowi Kebab Platter', type: 'Non-Veg', note: 'Soft, smoky kebabs served hot with mint chutney & paratha' },
      { name: 'Paneer Lababdar & Dal Makhani', type: 'Veg', note: 'Grilled cottage cheese & slow-simmered creamy black lentils' },
      { name: 'Butter Garlic Naan & Kulcha', type: 'Veg', note: 'Hot tandoor breads brushed with fresh butter' },
      { name: 'Mutton Curry / Malai Kofta', type: 'Both', note: 'Rich, comforting classics tailored to your guests' },
    ],
  },
  {
    id: 'live',
    name: 'Live Food Counters',
    tag: 'Cooked Fresh',
    image: '/images/gallery-people-1.jpg',
    description:
      'Friendly chefs cooking hot chaats, tandoor grills, pastas, and fresh juices right in front of your guests.',
    items: [
      { name: 'Charcoal Tandoor & Tikka Grill', type: 'Both', note: 'Chicken tikka, malai broccoli & paneer skewers straight off the grill' },
      { name: 'Street Chaat Corner', type: 'Veg', note: 'Crispy pani puri, palak patta chaat & cool dahi bhalla' },
      { name: 'Fresh Juice & Mocktail Bar', type: 'Veg', note: 'Seasonal fruit coolers, lemonade & refreshing mocktails' },
      { name: 'Hot Pasta & Flatbreads', type: 'Both', note: 'Freshly tossed pasta and thin-crust flatbreads made to order' },
      { name: 'Warm Soup & Bread Station', type: 'Both', note: 'Roasted tomato-basil, sweet corn soup & toasted garlic bread' },
      { name: 'Fresh Cut Fruit Table', type: 'Veg', note: 'Chilled seasonal fruits served fresh with mint & mild spice' },
    ],
  },
  {
    id: 'global',
    name: 'Global Favorites',
    tag: 'Crowd Pleasers',
    image: '/images/buf-14.jpg',
    description:
      'Comforting dishes from Asian, Mediterranean, and European kitchens—easy to mix into any lunch or dinner.',
    items: [
      { name: 'Herb-Roasted Chicken & Gravy', type: 'Non-Veg', note: 'Tender roasted chicken with herb jus & baby potatoes' },
      { name: 'Creamy Mushroom Risotto', type: 'Veg', note: 'Warm Arborio rice finished with mushrooms, herbs & parmesan' },
      { name: 'Thai Green Curry & Rice', type: 'Both', note: 'Fragrant coconut curry made with prawns or crisp vegetables' },
      { name: 'Steamed Dim Sum Basket', type: 'Both', note: 'Hot vegetable, water chestnut & spiced chicken dumplings' },
      { name: 'Hummus, Falafel & Pita', type: 'Veg', note: 'Freshly whipped hummus, warm pita bread & crisp falafel' },
      { name: 'Fresh Garden Salad Bar', type: 'Both', note: 'Crisp greens, roasted veggies, grilled chicken & light dressings' },
    ],
  },
  {
    id: 'desserts',
    name: 'Sweets & Drinks',
    tag: 'Sweet Finishes',
    image: '/images/gallery-people-3.jpg',
    description:
      'Warm gulab jamun, fresh kulfi, pastries, and hot chai or coffee to end the meal on a happy note.',
    items: [
      { name: 'Warm Gulab Jamun', type: 'Veg', note: 'Soft golden milk dumplings topped with roasted pistachios' },
      { name: 'Chocolate Tartlets & Brownies', type: 'Veg', note: 'Rich dark chocolate bites with toasted hazelnuts' },
      { name: 'Saffron Matka Kulfi', type: 'Veg', note: 'Traditional slow-reduced milk kulfi served in earthen pots' },
      { name: 'Ice Cream & Toppings Bar', type: 'Veg', note: 'Classic scoops with hot fudge, nuts & crisp waffle cones' },
      { name: 'Sweet Paan Counter', type: 'Veg', note: 'Hand-folded sweet paan with rose preserve & cardamom' },
      { name: 'Fresh Chai & Coffee Bar', type: 'Veg', note: 'Hot masala chai and freshly brewed coffee served all evening' },
    ],
  },
];

export const QUOTE_PACKAGES = [
  { id: 'intimate', label: 'Classic Gathering', note: 'Balanced Veg & Non-Veg meal + 2 desserts + welcome drink' },
  { id: 'signature', label: 'Signature Celebration', note: 'Full Veg & Non-Veg spread + 4 live counters + mocktail bar' },
  { id: 'royal', label: 'Grand Feast', note: 'Multi-cuisine Veg & Non-Veg + 8 live counters + full table service' },
];
