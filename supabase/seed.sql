-- Shree Rajasthan Caterers — Initial Seed Data
-- Uses verified brand identity only; sample menu items are marked is_sample = true for owner customisation.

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
  'Authentic Taste · VVIP Service',
  null,
  '+91 87339 19893',
  '+918733919893',
  'https://www.instagram.com/chef_shravankumar/',
  '1972',
  null,
  null,
  'Serving with pride since 1972, Shree Rajasthan Caterers blends traditional Rajasthani culinary heritage with thoughtful presentation and warm VVIP hospitality for weddings, private celebrations, and corporate gatherings.',
  'Follow @chef_shravankumar on Instagram to explore catering presentations, festive spreads, and royal event setups from Shree Rajasthan Caterers.'
)
on conflict (id) do nothing;

insert into public.services (slug, title, subtitle, description, highlights, image_url, is_featured, sort_order)
values
  (
    'wedding-catering',
    'Wedding Catering',
    '01 · Royal Weddings',
    'Bespoke multi-day wedding dining crafted with authentic Rajasthani heritage, live culinary counters, and attentive VVIP hospitality.',
    '["Custom Veg & Non-Veg Menus", "Live Culinary Stations", "Royal Thali & Buffet Styling", "Dedicated Hospitality Team"]'::jsonb,
    '/images/event-buffet.jpg',
    true,
    1
  ),
  (
    'reception-catering',
    'Reception Catering',
    '02 · Grand Receptions',
    'Refined reception banquets, curated welcome beverages, and seamless buffet flow designed for memorable evening celebrations.',
    '["Elegant Buffet Presentation", "Artisan Dessert Displays", "Welcome Drink Service", "Attentive Guest Care"]'::jsonb,
    '/images/anniversary-standard.jpg',
    true,
    2
  ),
  (
    'private-parties',
    'Private Parties',
    '03 · Intimate Gatherings',
    'Warm, thoughtfully paced catering for home celebrations, engagements, and family dinners tailored to your guest preferences.',
    '["Tailored Home Menus", "Pure Veg & Custom Options", "Polished Table Service", "Clean Setup & Wrap-Up"]'::jsonb,
    '/images/family-celebration.jpg',
    true,
    3
  ),
  (
    'birthday-anniversary-events',
    'Birthday & Anniversary Events',
    '04 · Milestone Moments',
    'Joyful celebration menus built for multi-generational guests—balancing comforting classics with vibrant starters and mithai.',
    '["All-Age Menu Balance", "Live Chaat & Snack Bars", "Festive Sweet Platters", "Flexible Spice Profiles"]'::jsonb,
    '/images/artisan-sweets.jpg',
    true,
    4
  ),
  (
    'corporate-events',
    'Corporate Events',
    '05 · Executive Hospitality',
    'Punctual, impeccably presented corporate dining for conferences, launches, and leadership lunches with clear dietary labeling.',
    '["On-Time Execution", "Clear Dietary Labels", "Refined Buffet Presentation", "Curated Refreshments"]'::jsonb,
    '/images/cat-2.jpg',
    true,
    5
  ),
  (
    'outdoor-catering',
    'Outdoor Catering',
    '06 · Courtyards & Lawns',
    'Full-scale open-air kitchen logistics featuring live counters, traditional brass accents, and smooth guest movement.',
    '["On-Site Live Kitchens", "Marigold & Brass Styling", "High-Capacity Flow", "Seamless Outdoor Setup"]'::jsonb,
    '/images/live-counters.jpg',
    true,
    6
  ),
  (
    'special-celebrations',
    'Special Celebrations',
    '07 · Festive & Cultural',
    'Custom celebratory spreads crafted for poojas, festive gatherings, and cultural occasions with genuine warmth.',
    '["Traditional Festive Dishes", "Custom Regional Menus", "Dedicated Beverage Bars", "Tailored Guest Counts"]'::jsonb,
    '/images/hero-feast.jpg',
    true,
    7
  )
on conflict (slug) do nothing;

insert into public.menu_items (name, description, category, dietary_type, image_url, is_featured, is_sample, sort_order)
select * from (
  values
    ('Dal Baati Churma', 'Sample showcase dish: traditional baked wheat baatis paired with panchmel dal and dry-fruit churma.', 'Rajasthani Specialities', 'Veg', '/images/real-biryani.jpg', true, true, 1),
    ('Gatte Ki Sabzi', 'Sample showcase dish: steamed gram-flour dumplings simmered in a spiced yogurt gravy.', 'Rajasthani Specialities', 'Veg', '/images/hero-feast.jpg', false, true, 2),
    ('Ker Sangri', 'Sample showcase dish: heritage desert beans and berries cooked with traditional Rajasthani spices.', 'Rajasthani Specialities', 'Veg', '/images/real-biryani.jpg', false, true, 3),
    ('Paneer Lababdar', 'Sample showcase dish: cottage cheese simmered in a rich tomato-cashew gravy with aromatic herbs.', 'Vegetarian', 'Veg', '/images/event-buffet.jpg', true, true, 4),
    ('Vegetable Zafrani Pulao', 'Sample showcase dish: fragrant basmati rice cooked with saffron, seasonal vegetables, and roasted nuts.', 'Vegetarian', 'Veg', '/images/real-biryani.jpg', false, true, 5),
    ('Rajasthani Laal Maas', 'Sample showcase dish: slow-braised mutton prepared with Mathania red chilies and whole spices.', 'Non-Vegetarian', 'Non-Veg', '/images/event-buffet.jpg', true, true, 6),
    ('Saffron Chicken Dum Biryani', 'Sample showcase dish: aged basmati rice layered with spiced chicken, mint, and saffron.', 'Non-Vegetarian', 'Non-Veg', '/images/real-biryani.jpg', false, true, 7),
    ('Paneer Tikka Shashlik', 'Sample showcase dish: charcoal-grilled cottage cheese skewers marinated in hung curd and spices.', 'Starters', 'Veg', '/images/gallery-people-1.jpg', true, true, 8),
    ('Live Chaat & Mirchi Vada Counter', 'Sample showcase dish: crisp Jodhpuri mirchi vada and live chaat served fresh with chutneys.', 'Starters', 'Veg', '/images/live-counters.jpg', false, true, 9),
    ('Murgh Malai Kebab', 'Sample showcase dish: tender tandoor-roasted chicken morsels marinated with cream and cardamom.', 'Starters', 'Non-Veg', '/images/gallery-people-1.jpg', false, true, 10),
    ('Dal Makhani', 'Sample showcase dish: whole black lentils slow-simmered with butter, tomatoes, and cream.', 'Main Course', 'Veg', '/images/event-buffet.jpg', true, true, 11),
    ('Assorted Tandoori Breads', 'Sample showcase dish: freshly baked butter naan, missi roti, and laccha paratha served hot.', 'Main Course', 'Veg', '/images/real-biryani.jpg', false, true, 12),
    ('Moong Dal & Gajar Halwa', 'Sample showcase dish: slow-roasted festive halwa prepared in pure ghee with pistachios and almonds.', 'Desserts', 'Veg', '/images/artisan-sweets.jpg', true, true, 13),
    ('Warm Gulab Jamun', 'Sample showcase dish: golden khoya dumplings steeped in saffron-cardamom syrup.', 'Desserts', 'Veg', '/images/real-sweets.jpg', false, true, 14),
    ('Kesar Badam Thandai & Mocktails', 'Sample showcase dish: chilled saffron-almond milk served alongside refreshing seasonal coolers.', 'Beverages', 'Veg', '/images/live-counters.jpg', true, true, 15),
    ('Royal Masala Chai & Coffee Bar', 'Sample showcase dish: freshly brewed spiced masala tea and aromatic coffee served throughout the event.', 'Beverages', 'Veg', '/images/anniversary-standard.jpg', false, true, 16)
) as m(name, description, category, dietary_type, image_url, is_featured, is_sample, sort_order)
where not exists (select 1 from public.menu_items);

insert into public.gallery_images (title, caption, category, image_url, sort_order)
select * from (
  values
    ('Royal Courtyard Chaat & Mocktail Counter', 'Live culinary station adorned with marigold garlands and copper vessels', 'Buffet Setups', '/images/live-counters.jpg', 1),
    ('Luxury Wedding Buffet Spread', 'Brass-accented chafing dishes with aromatic curries, naan and accompaniments', 'Weddings', '/images/event-buffet.jpg', 2),
    ('Traditional Copper Thali Presentation', 'Classic Indian thali service with saffron rice, curries, raita and sweets', 'Food Presentation', '/images/real-biryani.jpg', 3),
    ('Artisan Rajasthani Mithai Platter', 'Saffron halwa, barfi and silver-leaf gulab jamun plated on hammered copper', 'Food Presentation', '/images/artisan-sweets.jpg', 4),
    ('Grand Reception Dessert & Sweet Hall', 'Banquet hall spread featuring kaju katli, laddu and warm gulab jamun', 'Weddings', '/images/anniversary-standard.jpg', 5),
    ('Intimate Family Celebration Table', 'Warm gathering spread with samosas, skewers, curries and fresh salads', 'Private Events', '/images/family-celebration.jpg', 6),
    ('Festive Brass-Lamp Feast', 'Traditional celebratory spread with brass diya, marigold garlands and kheer', 'Food Presentation', '/images/hero-feast.jpg', 7),
    ('Executive Corporate Dining Setup', 'Organized chafing service, chinaware and printed dining station', 'Corporate Events', '/images/cat-2.jpg', 8),
    ('Candlelit Grazing & Salad Table', 'Curated evening buffet arrangement for private celebrations', 'Private Events', '/images/buf-10.jpg', 9),
    ('Evening Tandoor Skewers', 'Freshly prepared skewers at a glowing evening live counter', 'Buffet Setups', '/images/gallery-people-1.jpg', 10)
) as g(title, caption, category, image_url, sort_order)
where not exists (select 1 from public.gallery_images);
