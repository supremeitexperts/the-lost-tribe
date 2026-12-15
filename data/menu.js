// app/data/menu.js

// --- Home: "From the Kitchen" PREVIEW (3 items, use LOCAL jpegs) ---
export const MENU_PREVIEW = [
  {
    title: "Biryani & Pulao",
    desc: "Lamb shank pulao, kachi biryani, beef tehari & more.",
    img: "/images/menu2/lamb-shank.jpg",
  },
  {
    title: "Tribe BBQ",
    desc: "Malai boti, tikka boti, seekh kabab & mix grill feasts.",
    img: "/images/menu2/mix-grill.jpg",
  },
  {
    title: "Karahi & Desi Curries",
    desc: "Goat, chicken & beef karahi, haleem, butter chicken & more.",
    img: "/images/menu2/karahi-mutton.jpg",
  },
];

// --- Home: "Signature Dishes" (use different images than preview) ---
export const FEATURED_DISHES = [
  {
    title: "Lamb Shank Pulao",
    desc: "Our signature: fall-off-the-bone lamb shank on Kabuli pulao.",
    img: "/images/menu2/lamb-shank.jpg",
  },
  {
    title: "Mix Grill Platter",
    desc: "Malai boti, tikka boti, seekh kabab & tandoori chicken. Serves 2–4.",
    img: "/images/menu2/mix-grill.jpg",
  },
  {
    title: "Kachi Biryani",
    desc: "Meat and rice slow-cooked together dum-style in a sealed pot.",
    img: "/images/menu2/kachi-biryani.jpg",
  },
];

// --- Home: "Ambience" gallery (used by <AmbienceGallery/>) ---
export const AMBIENCE_IMAGES = [
  { alt: "Dining room with painted ceiling", img: "/images/venue/venue-1.jpg" },
  { alt: "A table full of Tribe favorites", img: "/images/venue/venue-2.jpg" },
  { alt: "Truck-art booth", img: "/images/venue/venue-3.jpg" },
  { alt: "Charpai seating out front at night", img: "/images/venue/venue-4.jpg" },
];

// Menu from the printed in-store menu (Menu v2), December 2026.
export const MENU_SECTIONS = [
  {
    id: "royal-mandi",
    title: "THE ROYAL MANDI",
    items: [
      { name: "Baby Goat Mandi", price: "$20 / lb", desc: "Baby goat slow-roasted through the night, served Arabic-style on fragrant mandi rice. Minimum 5 lbs or 1 whole baby goat leg. Order 2 days ahead or call (610) 862-6680.", img: "/images/menu2/baby-goat-leg.jpg" },
      { name: "Whole Baby Goat", price: "$700", desc: "The ultimate feast: a whole baby goat roasted overnight until tender, served Arabic-style on mandi rice and made for sharing. Order 2 days ahead.", img: "/images/menu2/whole-baby-goat.jpg" },
    ],
  },
  {
    id: "tlt-savory",
    title: "TLT SAVORY",
    items: [
      { name: "Lamb Shank Pulao", price: "$24.99", desc: "Our signature: a fall-off-the-bone lamb shank on qabuli rice with kishmish (raisins) & boiled carrot. 1.48 lb with bone · 89 g protein.", img: "/images/menu2/lamb-shank.jpg" },
      { name: "Kachi Biryani", price: "$24.99", desc: "Marinated meat and rice slow-cooked together dum style in a sealed pot. 0.77 lb with bone · 54 g protein.", img: "/images/menu2/kachi-biryani.jpg" },
      { name: "Goat Biryani", price: "$22.99", desc: "Tender halal goat layered with fragrant spiced rice, fried onions & fresh herbs. 0.77 lb with bone · 54 g protein.", img: "/images/menu2/goat-biryani.jpg" },
      { name: "Chicken Biryani", price: "$16.99", desc: "Our best-selling biryani: spiced halal chicken layered with fragrant long-grain rice & fried onions. 1.43 lb with bone · 98 g protein.", img: "/images/menu2/chicken-biryani.jpg" },
      { name: "Beef Biryani", price: "$19.99", desc: "Slow-cooked halal beef layered with aromatic spiced rice and caramelized onions. 0.77 lb meat · 70 g protein.", img: "/images/menu2/beef-biryani.jpg" },
      { name: "Veggie Biryani", price: "$16.99", desc: "Fragrant spiced rice layered with garden vegetables, herbs & fried onions. Vegetarian.", img: "/images/menu2/veggie-biryani.jpg" },
      { name: "Beef Tihari", price: "$19.99", desc: "Bengali-style beef & rice, cooked together in mustard-oil spiced rice. 0.77 lb meat · 70 g protein.", img: "/images/menu2/beef-tihari.jpg" },
      { name: "Roast Pulao (Murgh Pulao)", price: "$15.99", desc: "Bengali-style roast chicken with buttery, aromatic pulao. 0.55 lb with bone · 38 g protein.", img: "/images/menu2/roast-pulao.jpg" },
      { name: "Chicken Over Rice", price: "$12.99", desc: "Grilled chicken over basmati with salad, white sauce & hot sauce. 0.88 lb meat · 80 g protein.", img: "/images/menu2/chicken-over-rice.jpg" },
    ],
  },
  {
    id: "tribe-karahi",
    title: "TRIBE KARAHI",
    items: [
      { name: "Goat Karahi", price: "Half $29.99 · Full $39.99", desc: "Cooked to order in the iron karahi with tomato, ginger, green chilli & fresh spices. 0.77 / 1.54 lb with bone · 54 / 108 g protein.", img: "/images/menu2/karahi-mutton.jpg" },
      { name: "Chicken Karahi", price: "Half $20.99 · Full $30.99", desc: "Cooked to order in the iron karahi with tomato, ginger, garlic & green chilli. 1.43 / 2.87 lb with bone · 98 / 196 g protein.", img: "/images/menu2/karahi-chicken.jpg" },
      { name: "Beef Karahi", price: "Half $24.99 · Full $34.99", desc: "Cooked to order in the iron karahi for a rich, bold gravy. 0.77 / 1.54 lb meat · 70 / 140 g protein.", img: "/images/menu2/karahi-beef.jpg" },
    ],
  },
  {
    id: "tribe-bbq",
    title: "TRIBE BBQ",
    items: [
      { name: "Chicken Tikka Boti (8 pc)", price: "$13.99", desc: "Smoky boneless chicken tikka, straight from the charcoal grill. 0.88 lb meat · 90 g protein.", img: "/images/menu2/bbq-tikka.jpg" },
      { name: "Chicken Malai Boti (8 pc)", price: "$13.99", desc: "Boneless chicken in a creamy, mild malai marinade, charred over open fire. 0.88 lb meat · 90 g protein.", img: "/images/menu2/bbq-malai.jpg" },
      { name: "Chicken Seekh Kabab", price: "1 skewer $4.99 · 3 pc $13.99", desc: "Spiced minced chicken, hand-pressed and grilled over charcoal. 0.33 / 0.99 lb meat · 26 / 78 g protein.", img: "/images/menu2/bbq-seekh.jpg" },
      { name: "Chicken Chapli Kabab (3 pc)", price: "$13.99", desc: "Peshawari-style flat chicken kababs packed with herbs and crushed spices. 0.99 lb meat · 78 g protein.", img: "/images/menu1/Chicken Chapli Kabab.jpg" },
      { name: "Tandoori Chicken (2 pc)", price: "$12.99", desc: "Bone-in chicken marinated in yogurt & tandoori spices, fire-grilled until smoky. 1.10 lb with bone · 75 g protein.", img: "/images/menu2/bbq-tandoori.jpg" },
      { name: "Tandoori Chicken (Full, 4 pc)", price: "$23.99", desc: "A full order of bone-in tandoori chicken, charred over real charcoal. 2.20 lb with bone · 150 g protein.", img: "/images/menu2/bbq-tandoori.jpg" },
    ],
  },
  {
    id: "feasts-of-the-tribe",
    title: "FEASTS OF THE TRIBE",
    items: [
      { name: "Mix Grill Platter (Serves 2–4)", price: "$49.99", desc: "8 pc Malai Boti, 8 pc Chicken Tikka Boti, 3 pc Chicken Seekh Kabab & 2 pc Tandoori Chicken. Served with 1 naan & a small boiled-egg rice. 3.86 lb meat · 334 g protein.", img: "/images/menu2/mix-grill.jpg" },
      { name: "Jumbo Mix Grill (Serves 4–6)", price: "$79.99", desc: "12 pc Malai Boti, 12 pc Chicken Tikka Boti, 4 pc Chicken Seekh Kabab, 3 pc Tandoori Chicken & 3 pc Chicken Chapli Kabab. Served with 2 naan & boiled-egg rice. 6.61 lb meat · 565 g protein.", img: "/images/menu2/mix-grill.jpg" },
    ],
  },
  {
    id: "desi-menu",
    title: "DESI MENU",
    items: [
      { name: "Butter Chicken", price: "$19.99", desc: "Grilled halal chicken in a creamy tomato-butter sauce. 0.55 lb meat · 56 g protein.", img: "/images/menu2/butter-chicken.jpg" },
      { name: "Chicken Tikka Masala", price: "$19.99", desc: "Smoky grilled chicken tikka in a creamy, spiced tomato masala. 0.55 lb meat · 56 g protein.", img: "/images/menu2/tikka-masala.jpg" },
      { name: "Chilli Chicken", price: "$19.99", desc: "Crispy chicken in a fiery chilli sauce with peppers & onions. Served with boiled rice. 0.99 lb meat · 101 g protein.", img: "/images/menu2/chilli-chicken.jpg" },
      { name: "Haleem", price: "$19.99", desc: "Chicken, beef or mutton slow-cooked with wheat & lentils, topped with fried onions & ginger. 0.55 lb meat · 50–56 g protein.", img: "/images/menu2/haleem.jpg" },
      { name: "Palak Gosht", price: "$19.99", desc: "Chicken, beef or mutton slow-cooked with fresh spinach, garlic, ginger & warm spices.", img: "/images/menu2/palak-gosht.jpg" },
      { name: "Shahi Paneer", price: "$16.99", desc: "Soft paneer in a royal, creamy cashew-tomato gravy. Vegetarian.", img: "/images/menu2/shahi-paneer.jpg" },
      { name: "Palak Paneer", price: "$16.99", desc: "Fresh paneer in silky spiced spinach, finished with cream. Vegetarian.", img: "/images/menu2/palak-paneer.jpg" },
      { name: "Lahori Channa Masala", price: "$16.99", desc: "Chickpeas slow-cooked Lahori-style in a tangy onion-tomato masala. Vegetarian.", img: "/images/menu2/channa.jpg" },
      { name: "Daal Makhni", price: "$16.99", desc: "Black lentils simmered low and slow with butter & cream. Vegetarian.", img: "/images/menu2/daal-makhni.jpg" },
      { name: "Daal Tarka", price: "$16.99", desc: "Yellow lentils finished with a sizzling garlic, cumin & red chilli tarka. Vegetarian.", img: "/images/menu2/daal-tarka.jpg" },
    ],
  },
  {
    id: "fish-specials",
    title: "TRIBE SPECIAL FISH",
    items: [
      { name: "Mrigal Fried", price: "½ lb $8 · 1 lb $15", desc: "Bengali-style mrigal marinated in turmeric, chilli & mustard oil, fried crispy and golden. Add boiled vegetables +$5.", img: "/images/menu2/mrigal-fried.jpg" },
      { name: "Mrigal Grilled", price: "½ lb $12 · 1 lb $22", desc: "Bengali-style mrigal marinated in turmeric, chilli, garlic & mustard oil, grilled with a smoky char. Add boiled vegetables +$5.", img: "/images/menu2/mrigal-grilled.jpg" },
      { name: "Barramundi (Bhetki · Koral) Fried", price: "½ lb $8 · 1 lb $15", desc: "Barramundi marinated in Bengali spices and fried golden. Add boiled vegetables +$5.", img: "/images/menu2/barramundi.jpg" },
      { name: "Barramundi (Bhetki · Koral) Grilled", price: "½ lb $12 · 1 lb $22", desc: "Barramundi marinated in Bengali spices and grilled. Add boiled vegetables +$5.", img: "/images/menu2/bhetki.jpg" },
      { name: "Hilsa", price: "½ lb $16 · 1 lb $30", desc: "Ilish, the king of Bengali fish, marinated in turmeric, chilli & mustard oil and fried golden.", img: "/images/menu2/hilsa.jpg" },
    ],
  },
  {
    id: "appetizers",
    title: "APPETIZERS",
    items: [
      { name: "Samosa (3 pc)", price: "$5.99", desc: "Crispy golden pastries stuffed with spiced potatoes & peas. Vegetarian.", img: "/images/menu2/samosa.jpg" },
      { name: "Samosa Chaat", price: "$10.99", desc: "Samosa in yogurt, mango chutney, imli & channa. Vegetarian.", img: "/images/menu2/samosa-chaat.jpg" },
      { name: "Chicken Pakora", price: "$15.99", desc: "Gram-flour batter, fried golden, with mint chutney. 0.88 lb meat · 90 g protein.", img: "/images/menu2/chicken-pakora.jpg" },
      { name: "Fish Pakora", price: "$19.99", desc: "Flaky fish in a spiced, crispy Lahori-style batter. 1.10 lb meat · 100 g protein.", img: "/images/menu2/fish-pakora.jpg" },
      { name: "Chicken Tenders (4 pc)", price: "$10.99", desc: "Crispy, juicy halal chicken tenders. 0.55 lb meat · 56 g protein.", img: "/images/menu2/tenders.jpg" },
      { name: "Chicken Nuggets (8 pc)", price: "$12.99", desc: "Served with fries. 0.44 lb meat · 45 g protein.", img: "/images/menu2/nuggets.jpg" },
    ],
  },
  {
    id: "wrap-and-roll",
    title: "WRAP & ROLL",
    items: [
      { name: "Chicken Tikka Boti Roll", price: "$14.99", desc: "Made in fresh naan with lettuce, onion & mint chutney. 0.60 lb meat · 61 g protein.", img: "/images/menu2/tikka-roll.jpg" },
      { name: "Chicken Malai Boti Roll", price: "$14.99", desc: "Made in fresh naan with lettuce, onion & mint chutney. 0.60 lb meat · 61 g protein.", img: "/images/menu2/malai-roll.jpg" },
      { name: "Chicken Seekh Kabab Roll", price: "$12.99", desc: "Made in fresh naan with lettuce, onion & mint chutney. 0.33 lb meat · 26 g protein.", img: "/images/menu2/seekh-roll.jpg" },
      { name: "Paneer Roll", price: "$12.99", desc: "Spiced paneer made in fresh naan with fresh veggies & mint chutney. Vegetarian.", img: "/images/menu2/paneer-roll.jpg" },
      { name: "Gyro", price: "Chicken $9.99 · Lamb $11.99 · Mix $11.99", desc: "Halal chicken, lamb or both in warm pita with fresh veggies & white sauce. 0.77 lb meat · 70–71 g protein.", img: "/images/menu1/Chicken Shawarma.jpg" },
    ],
  },
  {
    id: "burgers",
    title: "BURGERS",
    items: [
      { name: "Hot Chicken Burger", price: "$8.99", desc: "Crispy, spicy fried chicken fillet with lettuce & creamy sauce. 0.28 lb meat · 29 g protein.", img: "/images/menu2/hot-chicken-burger.jpg" },
      { name: "Cheese Burger", price: "$8.99", desc: "Halal beef patty with melted cheese, lettuce & tomato. 0.24 lb meat · 19 g protein.", img: "/images/menu2/cheese-burger.jpg" },
      { name: "Veggie Burger", price: "$8.99", desc: "Crispy vegetable patty with lettuce, tomato & sauce. Vegetarian.", img: "/images/menu2/veggie-burger.jpg" },
    ],
  },
  {
    id: "fries",
    title: "FRIES",
    items: [
      { name: "Masala Fries", price: "$5.99", desc: "Crispy fries tossed in our desi masala spice blend.", img: "/images/menu2/masala-fries.jpg" },
      { name: "Curly Fries", price: "$7.99", desc: "Seasoned, extra-crispy curly fries.", img: "/images/menu2/curly-fries.jpg" },
      { name: "Loaded Fries", price: "$13.99", desc: "Fries piled high with chicken, melted cheese & signature sauces.", img: "/images/menu2/loaded-fries.jpg" },
    ],
  },
  {
    id: "breads",
    title: "BREADS",
    items: [
      { name: "Tandoori Roti", price: "$2.99", desc: "Whole-wheat flatbread baked fresh in the tandoor.", img: "/images/menu2/tandoori-roti.jpg" },
      { name: "Plain Naan", price: "$2.99", desc: "Soft, fluffy naan baked fresh in the tandoor.", img: "/images/menu2/plain-naan.jpg" },
      { name: "Garlic Naan", price: "$3.99", desc: "Fresh tandoor naan brushed with garlic & butter.", img: "/images/menu2/garlic-naan.jpg" },
      { name: "Sesame Naan", price: "$3.99", desc: "Fresh tandoor naan topped with toasted sesame seeds.", img: "/images/menu2/sesame-naan.jpg" },
    ],
  },
  {
    id: "sweets",
    title: "SWEETS",
    items: [
      { name: "Gulab Jamun (3 pc)", price: "$5.00", desc: "Soft milk dumplings in warm sugar syrup.", img: "/images/menu2/gulab-jamun.jpg" },
      { name: "Kheer", price: "$5.00", desc: "Creamy rice pudding with pistachio.", img: "/images/menu2/kheer.jpg" },
    ],
  },
  {
    id: "drinks",
    title: "DRINKS",
    items: [
      { name: "Lassi", price: "$5.99", desc: "Mango · Sweet · Rooh Afza · Salty.", img: "/images/menu2/lassi.jpg" },
      { name: "Doodh Patti Tea", price: "$2.99", desc: "Strong Pakistani milk tea, brewed rich and creamy.", img: "/images/menu2/chai.jpg" },
      { name: "Soft Drinks", price: "$1.99", desc: "Coca-Cola · Diet Coke · Sprite.", img: "/images/menu2/soft-drinks.jpg" },
      { name: "Bottled Water", price: "$1.49", desc: "Chilled bottled water.", img: "/images/menu2/soft-drinks.jpg" },
    ],
  },
];
