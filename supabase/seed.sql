-- Shree Rajasthan Caterers — Initial Seed Data
-- Safe to re-run (uses upsert/conditional inserts).

insert into public.business_info (
  id,
  business_name,
  tagline,
  contact_person,
  phone,
  whatsapp_number,
  instagram_url,
  established_year,
  verified_address,
  google_maps_embed_url,
  about_story,
  chef_bio
)
values (
  1,
  'Shree Rajasthan Caterers',
  'Authentic Taste • VVIP Service',
  'Vaishnav Shubham',
  '+91 87339 19893',
  '+918733919893',
  'https://www.instagram.com/chef_shravankumar/',
  '1972',
  null,
  null,
  'Serving delicious memories since 1972, Shree Rajasthan Caterers blends traditional Rajasthani and Indian culinary heritage with attentive VVIP hospitality for weddings, family milestones, and executive gatherings.',
  'Chef Shravan Kumar (@chef_shravankumar) represents the culinary craft behind Shree Rajasthan Caterers, curating custom menus that honor authentic Indian flavors and refined presentation.'
)
on conflict (id) do nothing;

insert into public.services (slug, title, subtitle, description, highlights, image_url, is_featured, sort_order)
values
  (
    'wedding-catering',
    'Wedding Catering',
    'Haldi • Mehendi • Sangeet • Wedding Feast',
    'Bespoke multi-day wedding dining designed with royal Rajasthani warmth, live culinary stations, and dedicated VVIP hospitality.',
    '["Custom Veg & Non-Veg Spreads", "Live Chaat & Tandoor Counters", "Royal Thali & Buffet Service", "Dedicated Event Supervisors"]'::jsonb,
    '/images/event-buffet.jpg',
    true,
    1
  ),
  (
    'wedding-receptions',
    'Wedding Receptions',
    'Grand Evening Banquets & Gala Dinners',
    'Refined reception buffets, curated welcome mocktails, and synchronized table service for memorable evening celebrations.',
    '["Grand Buffet Styling", "Artisan Dessert Counters", "Welcome Drink Service", "White-Glove Hospitality"]'::jsonb,
    '/images/anniversary-standard.jpg',
    true,
    2
  ),
  (
    'birthday-parties',
    'Birthday Parties',
    'Kids Milestones & Adult Soirees',
    'Cheerful, crowd-pleasing menus featuring live snack bars, gourmet starters, and comforting main courses for every age group.',
    '["Live Snack & Chaat Corners", "Kid-Friendly Favorites", "Customisable Courses", "Full Setup & Cleanup"]'::jsonb,
    '/images/family-celebration.jpg',
    false,
    3
  ),
  (
    'anniversary-celebrations',
    'Anniversary Celebrations',
    'Silver • Golden • Family Dinners',
    'Thoughtfully balanced menus crafted for multi-generational dining—pairing nostalgic family classics with contemporary favorites.',
    '["All-Age Menu Balance", "Traditional Mithai Displays", "Flexible Spice Profiles", "Warm Table Attention"]'::jsonb,
    '/images/artisan-sweets.jpg',
    true,
    4
  ),
  (
    'corporate-catering',
    'Corporate Catering',
    'Conferences • Launches • Executive Lunches',
    'Punctual, impeccably presented corporate dining with clear vegetarian and non-vegetarian labeling for teams and VIP guests.',
    '["On-Time Setup", "Clear Veg & Non-Veg Labeling", "Executive Buffet Layouts", "Fresh Beverage Service"]'::jsonb,
    '/images/cat-2.jpg',
    false,
    5
  ),
  (
    'private-events',
    'Private Events',
    'Housewarmings • Engagements • Pooja Feasts',
    'Intimate home and boutique venue catering tailored around your family traditions, dietary preferences, and guest comfort.',
    '["Pure Veg & Jain Options", "Home-Friendly Kitchen Setup", "Attentive Serving Staff", "Complete Post-Event Cleanup"]'::jsonb,
    '/images/hero-feast.jpg',
    false,
    6
  ),
  (
    'outdoor-catering',
    'Outdoor Catering',
    'Palace Lawns • Farmhouse Weddings • Courtyards',
    'Full-scale outdoor kitchen logistics with glowing live counters, insulated chafing service, and seamless open-air execution.',
    '["On-Site Live Kitchens", "Marigold & Brass Counter Styling", "High-Volume Guest Flow", "Weather-Ready Logistics"]'::jsonb,
    '/images/live-counters.jpg',
    true,
    7
  ),
  (
    'special-occasions',
    'Special Occasions',
    'Festive Gatherings • Baby Showers • Cultural Galas',
    'Seasonal festive menus and custom celebration spreads crafted fresh for life''s cherished traditions.',
    '["Festive Sweet Platters", "Custom Regional Menus", "Live Beverage Bars", "Tailored Guest Counts"]'::jsonb,
    '/images/buf-10.jpg',
    false,
    8
  )
on conflict (slug) do nothing;

insert into public.packages (name, tagline, description, inclusions, ideal_for, sort_order)
select * from (
  values
    (
      'Classic Celebration',
      'Refined & Warm Hospitality',
      'An elegant, well-balanced catering format crafted for intimate family gatherings, housewarmings, and executive lunches.',
      '["Welcome beverage station", "Curated starter selection", "Signature main course spread", "Assorted Indian breads & aromatic rice", "Traditional Indian desserts", "Trained service staff & setup"]'::jsonb,
      'Intimate gatherings, birthdays & private dinners',
      1
    ),
    (
      'Signature Royal',
      'Our Most Requested Wedding Format',
      'A rich multi-course culinary showcase pairing Rajasthani specialties with crowd-favorite live counters and warm VVIP service.',
      '["Signature welcome drinks & mocktail bar", "Multiple live chaat & tandoor stations", "Rajasthani Special & multi-cuisine mains", "Separate Veg & Non-Veg kitchen prep options", "Artisan mithai & warm dessert counter", "Dedicated event captain & uniformed stewards"]'::jsonb,
      'Weddings, receptions & milestone anniversaries',
      2
    ),
    (
      'Grand VVIP Darbar',
      'Bespoke Palace-Scale Dining',
      'Fully customised multi-day banquet curation designed around your guest list, regional rituals, and elevated culinary theatre.',
      '["Bespoke menu planning consultation", "Extensive live culinary theatre counters", "Dedicated VVIP table & butler-style service", "Customised Rajasthani heritage thali or buffet", "Curated dessert lounge & masala chai bar", "End-to-end kitchen logistics & supervision"]'::jsonb,
      'Destination weddings, grand receptions & VIP galas',
      3
    )
) as v(name, tagline, description, inclusions, ideal_for, sort_order)
where not exists (select 1 from public.packages);

insert into public.menu_items (name, description, category, dietary_type, image_url, is_featured, sort_order)
select * from (
  values
    ('Dal Baati Churma', 'Traditional baked wheat baatis served with five-lentil panchmel dal, ghee, and aromatic dry-fruit churma.', 'Rajasthani Special', 'Veg', '/images/real-biryani.jpg', true, 1),
    ('Gatte Ki Sabzi', 'Gram-flour dumplings simmered in a tangy spiced yogurt gravy tempered with royal cumin and asafoetida.', 'Rajasthani Special', 'Veg', '/images/hero-feast.jpg', false, 2),
    ('Ker Sangri', 'Heritage desert beans and berries slow-cooked with dry red chilies, amchur, and warm Rajasthani spices.', 'Rajasthani Special', 'Veg', '/images/real-biryani.jpg', false, 3),
    ('Rajasthani Laal Maas', 'Slow-braised mutton cooked with fiery Mathania red chilies, garlic, and whole aromatic spices.', 'Non-Vegetarian', 'Non-Veg', '/images/event-buffet.jpg', true, 4),
    ('Paneer Tikka Shashlik', 'Charcoal-grilled cottage cheese cubes marinated in hung curd, saffron, and Kashmiri spices.', 'Starters', 'Veg', '/images/gallery-people-1.jpg', true, 5),
    ('Jodhpuri Mirchi Vada & Chaat Platter', 'Crisp spiced chili fritters paired with live street chaat, chutneys, and curd.', 'Starters', 'Veg', '/images/live-counters.jpg', false, 6),
    ('Murgh Malai Kebab', 'Tender chicken morsels marinated with cream, cardamom, and cheese, finished in the clay tandoor.', 'Starters', 'Non-Veg', '/images/gallery-people-1.jpg', false, 7),
    ('Paneer Lababdar', 'Cottage cheese simmered in a velvety tomato-cashew gravy finished with kasuri methi.', 'Vegetarian', 'Veg', '/images/event-buffet.jpg', true, 8),
    ('Dal Makhani', 'Whole black lentils slow-simmered overnight with tomatoes, butter, and gentle cream.', 'Main Course', 'Veg', '/images/event-buffet.jpg', false, 9),
    ('Saffron Chicken Dum Biryani', 'Aged basmati rice layered with spiced chicken, caramelized onions, mint, and saffron.', 'Main Course', 'Non-Veg', '/images/real-biryani.jpg', true, 10),
    ('Vegetable Zafrani Pulao', 'Fragrant basmati rice cooked with seasonal vegetables, saffron strands, and roasted cashews.', 'Vegetarian', 'Veg', '/images/real-biryani.jpg', false, 11),
    ('Gajar & Moong Dal Halwa', 'Slow-roasted winter delicacy prepared in pure ghee and garnished with pistachios and almonds.', 'Desserts', 'Veg', '/images/artisan-sweets.jpg', true, 12),
    ('Warm Gulab Jamun', 'Golden khoya dumplings steeped in saffron-cardamom syrup, served warm.', 'Desserts', 'Veg', '/images/real-sweets.jpg', false, 13),
    ('Kesar Badam Thandai & Mocktail Bar', 'Chilled saffron-almond milk alongside fresh seasonal fruit coolers and herbal infusions.', 'Beverages', 'Veg', '/images/live-counters.jpg', true, 14),
    ('Royal Masala Chai & Filter Coffee', 'Freshly brewed spiced tea and aromatic coffee served hot throughout the celebration.', 'Beverages', 'Veg', '/images/anniversary-standard.jpg', false, 15)
) as m(name, description, category, dietary_type, image_url, is_featured, sort_order)
where not exists (select 1 from public.menu_items);

insert into public.gallery_images (title, caption, category, image_url, sort_order)
select * from (
  values
    ('Royal Courtyard Chaat & Mocktail Counter', 'Marigold-adorned live culinary station with hammered copper handis', 'Catering Arrangements', '/images/live-counters.jpg', 1),
    ('Signature Wedding Buffet Spread', 'Brass-footed ceramic chafing dishes with aromatic curries, naan & accompaniments', 'Wedding Buffet', '/images/event-buffet.jpg', 2),
    ('Copper Thali Presentation', 'Traditional Indian thali service with saffron rice, curries, raita and sweets', 'Food Gallery', '/images/real-biryani.jpg', 3),
    ('Artisan Rajasthani Mithai Platter', 'Saffron halwa, barfi and silver-leaf gulab jamun plated on copper', 'Food Gallery', '/images/artisan-sweets.jpg', 4),
    ('Grand Reception Dessert & Sweet Hall', 'Multi-tier celebration hall spread with kaju katli, laddu and hot gulab jamun', 'Wedding Buffet', '/images/anniversary-standard.jpg', 5),
    ('Family Celebration Grazing Table', 'Intimate celebration spread with samosas, skewers, curries and fresh salads', 'Event Photography', '/images/family-celebration.jpg', 6),
    ('Festive Brass-Lamp Feast', 'Traditional banana-leaf feast with brass diya, marigold garlands and kheer', 'Catering Arrangements', '/images/hero-feast.jpg', 7),
    ('Evening Tandoor Skewers', 'Freshly prepared skewers at a glowing evening live counter', 'Event Photography', '/images/gallery-people-1.jpg', 8)
) as g(title, caption, category, image_url, sort_order)
where not exists (select 1 from public.gallery_images);
