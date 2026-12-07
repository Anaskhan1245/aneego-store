// =========================================================================
// ANEEGO STORE CONFIGURATION & 20-BAG PRODUCT CATALOG (PLAYWAY TO BOSS)
// Naya product add karne ke liye neeche PRODUCTS list me ek block
// copy-paste karo aur images/ folder me apni photo daal do!
// =========================================================================

window.ANEEGO_CONFIG = {
  brandName: "AneeGo",
  founderName: "Anas Khan",
  whatsappNumber: "917505384167",
  displayPhone: "+91 75053 84167",
  email: "aneego1245@gmail.com",
  supplyArea: "Pan-India Bulk & Custom Supply",
  dealProductId: "ag-coach-10"
};

window.ANEEGO_CATEGORIES = [
  { id: "Playway & Kids", label: "Playway & Kids", subtitle: "Ages 2–6 • ₹189+", image: "images/bag-01-playway-yellow.jpg" },
  { id: "Local & School", label: "Local & School", subtitle: "Budget • ₹179+", image: "images/bag-07-school-navy.jpg" },
  { id: "Coaching Bags", label: "Coaching Bags", subtitle: "Institute Bulk • ₹299+", image: "images/bag-10-coaching-teal.jpg" },
  { id: "College Packs", label: "College Packs", subtitle: "Trendy • ₹549+", image: "images/bag-11-college-beige.jpg" },
  { id: "Travel & Gym", label: "Travel & Gym", subtitle: "Duffel & 45L • ₹499+", image: "images/bag-14-travel-olive.jpg" },
  { id: "Office & Boss", label: "Office & Boss", subtitle: "Executive • ₹699+", image: "images/bag-18-boss-leather.jpg" }
];

window.ANEEGO_PRODUCTS = [
  // --- 1. PLAYWAY & KIDS (3 Bags) ---
  {
    id: "ag-kids-01",
    name: "AneeGo Sunny Playway Mini Bag",
    category: "Playway & Kids",
    badge: "PLAYWAY",
    price: 189,
    mrp: 329,
    moq: "Min. 50 pcs (Play School Bulk) / 1 Sample",
    fabric: "Soft Lightweight 600D • Dual Bottle Mesh",
    image: "images/bag-01-playway-yellow.jpg",
    description: "Bright sunshine-yellow and teal mini backpack crafted for playway and nursery kids (ages 2–5). Ultra-lightweight with soft padded straps and custom play-school logo space."
  },
  {
    id: "ag-kids-02",
    name: "AneeGo Pastel Blossom Nursery Pack",
    category: "Playway & Kids",
    badge: "KIDS NEW",
    price: 199,
    mrp: 349,
    moq: "Min. 50 pcs (KG / Playway) / 1 Sample",
    fabric: "Soft-Touch Polyester • Easy-Pull Zippers",
    image: "images/bag-02-playway-pink.jpg",
    description: "Adorable pastel pink and lavender kindergarten backpack designed for tiny shoulders with smooth child-safe zippers, lunch-box front pocket, and embossed AneeGo mark."
  },
  {
    id: "ag-kids-03",
    name: "AneeGo SkyHopper Junior Kids Bag",
    category: "Playway & Kids",
    badge: "POPULAR",
    price: 229,
    mrp: 399,
    moq: "Min. 50 pcs (Nursery Bulk) / 1 Sample",
    fabric: "Water-Resistant Twill • Breathable Mesh",
    image: "images/bag-03-playway-sky.jpg",
    description: "Cheerful sky-blue and navy nursery backpack with two roomy compartments, sturdy bottom base, and cushioned shoulder padding for comfortable daily preschool wear."
  },

  // --- 2. LOCAL BUDGET & SCHOOL BAGS (4 Bags) ---
  {
    id: "ag-local-04",
    name: "AneeGo ValueLite Local Tuition Bag",
    category: "Local & School",
    badge: "BUDGET",
    price: 179,
    mrp: 299,
    moq: "Min. 100 pcs (Wholesale Economy)",
    fabric: "Lightweight Heather Fabric • Everyday Use",
    image: "images/bag-04-local-grey.jpg",
    description: "Our most affordable high-volume economy backpack for local tuition centers, NGOs, and budget school distribution — durable stitching at unbeatable factory pricing."
  },
  {
    id: "ag-local-05",
    name: "AneeGo Active Red-Black School Pack",
    category: "Local & School",
    badge: "ECONOMY",
    price: 239,
    mrp: 399,
    moq: "Min. 100 pcs (Local / School Bulk)",
    fabric: "600D Coated Polyester • Bottle Holder",
    image: "images/bag-05-local-red.jpg",
    description: "High-demand crimson-red and black everyday school & tuition backpack with twin front pockets, reinforced top grab handle, and side mesh bottle sleeve."
  },
  {
    id: "ag-school-06",
    name: "AneeGo Scholar Maroon Uniform Bag",
    category: "Local & School",
    badge: "SCHOOL",
    price: 319,
    mrp: 529,
    moq: "Min. 50 pcs (Custom School Logo)",
    fabric: "900D Heavy Polyester • Double Zip",
    image: "images/bag-06-school-maroon.jpg",
    description: "Structured maroon and navy private-school uniform backpack engineered for heavy textbooks with reinforced shoulder seams and clean logo branding zone."
  },
  {
    id: "ag-school-07",
    name: "AneeGo Classic Navy School Pack",
    category: "Local & School",
    badge: "BESTSELLER",
    price: 349,
    mrp: 549,
    moq: "Min. 50 pcs (Bulk) / 1 pc Sample",
    fabric: "900D Waterproof Polyester • Padded Back",
    image: "images/bag-07-school-navy.jpg",
    description: "All-weather royal-navy structured school backpack with 2 spacious compartments, front organizer pocket, and durable rain-resistant finish."
  },

  // --- 3. COACHING INSTITUTE BAGS (3 Bags) ---
  {
    id: "ag-coach-08",
    name: "AneeGo Spark Black-Orange Coaching Bag",
    category: "Coaching Bags",
    badge: "VALUE",
    price: 299,
    mrp: 499,
    moq: "Min. 100 pcs (Coaching Logo Print)",
    fabric: "900D Matty • Multi-Pocket Organizer",
    image: "images/bag-08-coaching-orange.jpg",
    description: "Sporty matte-black coaching backpack with bold burnt-orange piping, multiple front pockets for notes/calculators, and strong load-bearing straps."
  },
  {
    id: "ag-coach-09",
    name: "AneeGo Ranker Royal-Blue Study Pack",
    category: "Coaching Bags",
    badge: "NEET / JEE",
    price: 359,
    mrp: 599,
    moq: "Min. 50 pcs (Custom Institute Print)",
    fabric: "1200D Heavy Polyester • 3 Compartments",
    image: "images/bag-09-coaching-blue.jpg",
    description: "Built for NEET, JEE, SSC & UPSC coaching institutes. Holds thick study modules effortlessly with 3 spacious compartments and dual bottle pockets."
  },
  {
    id: "ag-coach-10",
    name: "AneeGo Pro Teal-Zip Institute Bag",
    category: "Coaching Bags",
    badge: "DEAL",
    price: 389,
    mrp: 649,
    moq: "Min. 50 pcs (Custom Logo Included)",
    fabric: "1680D Water-Resistant • Teal Accent Zip",
    image: "images/bag-10-coaching-teal.jpg",
    description: "Signature matte-charcoal coaching backpack with electric-teal front zipper, ergonomic padded back support, and high-visibility institute branding panel."
  },

  // --- 4. COLLEGE PACKS (2 Bags) ---
  {
    id: "ag-college-11",
    name: "AneeGo Sand Aesthetic College Pack",
    category: "College Packs",
    badge: "TRENDING",
    price: 549,
    mrp: 899,
    moq: "Min. 25 pcs / Single Sample Available",
    fabric: "Matte PU-Coated Oxford • 15.6\" Sleeve",
    image: "images/bag-11-college-beige.jpg",
    description: "Minimalist warm-beige aesthetic backpack trending among college students. Features smooth dark-brown zippers, laptop divider, and water-repellent surface."
  },
  {
    id: "ag-college-12",
    name: "AneeGo Urban Slate Roll-Top Pack",
    category: "College Packs",
    badge: "NEW",
    price: 649,
    mrp: 1099,
    moq: "Min. 25 pcs / Single Sample Available",
    fabric: "Waterproof Matte Tarpaulin • Buckle Lock",
    image: "images/bag-12-college-rolltop.jpg",
    description: "Modern streetwear slate-grey roll-top college backpack with expandable top volume, vertical quick-access zip, and rainproof construction."
  },

  // --- 5. TRAVEL & GYM BAGS (3 Bags) ---
  {
    id: "ag-gym-13",
    name: "AneeGo Pulse Gym & Sports Duffel",
    category: "Travel & Gym",
    badge: "GYM / SPORTS",
    price: 499,
    mrp: 849,
    moq: "Min. 30 pcs (Gym / Academy Branding)",
    fabric: "Heavy Tear-Resistant Nylon • Shoe Pocket",
    image: "images/bag-13-gym-duffel.jpg",
    description: "Sporty black and electric-teal cylindrical duffel bag for gyms, sports academies, and weekend travel with detachable padded shoulder strap."
  },
  {
    id: "ag-travel-14",
    name: "AneeGo Nomad 35L Olive Travel Pack",
    category: "Travel & Gym",
    badge: "35L TRAVEL",
    price: 949,
    mrp: 1599,
    moq: "Min. 20 pcs / Single Sample Available",
    fabric: "1680D Waterproof Olive • Side Buckles",
    image: "images/bag-14-travel-olive.jpg",
    description: "Spacious dark-olive 35L travel backpack with compression side buckles, heavy #10 rust-free zippers, and ergonomic cushioned shoulder straps."
  },
  {
    id: "ag-travel-15",
    name: "AneeGo Summit 45L Heavy Rucksack",
    category: "Travel & Gym",
    badge: "45L TREK",
    price: 1199,
    mrp: 1999,
    moq: "Min. 15 pcs / Single Sample Available",
    fabric: "Ballistic Ripstop Nylon • Waist Support",
    image: "images/bag-15-travel-rucksack.jpg",
    description: "Rugged 45-liter navy-charcoal trekking and outstation travel rucksack featuring padded hip belt, top lid pocket, and heavy-duty load lifters."
  },

  // --- 6. OFFICE, EXECUTIVE & BOSS BAGS (5 Bags) ---
  {
    id: "ag-office-16",
    name: "AneeGo Swift Office Laptop Messenger",
    category: "Office & Boss",
    badge: "OFFICE",
    price: 699,
    mrp: 1199,
    moq: "Min. 25 pcs (Corporate Welcome Kits)",
    fabric: "Water-Resistant Ballistic Fabric • 15.6\"",
    image: "images/bag-16-office-messenger.jpg",
    description: "Sleek charcoal laptop messenger bag for corporate staff, bankers, and field executives with padded top handles and detachable shoulder strap."
  },
  {
    id: "ag-office-17",
    name: "AneeGo Executive Anti-Theft Laptop Bag",
    category: "Office & Boss",
    badge: "CORPORATE",
    price: 799,
    mrp: 1399,
    moq: "Min. 25 pcs (IT & Startup Onboarding)",
    fabric: "Matte Ballistic Nylon • Side Carry Handle",
    image: "images/bag-17-office-laptop.jpg",
    description: "Architectural slim matte-black corporate laptop backpack with hidden anti-theft zippers, shockproof 15.6\" sleeve, and convertible side handle."
  },
  {
    id: "ag-boss-18",
    name: "AneeGo Sovereign Leatherette Boss Pack",
    category: "Office & Boss",
    badge: "BOSS SERIES",
    price: 1399,
    mrp: 2499,
    moq: "Min. 10 pcs / Single Piece Available",
    fabric: "Premium Cognac Vegan Leather • Metal Zips",
    image: "images/bag-18-boss-leather.jpg",
    description: "Rich cognac-brown executive leather-finish backpack built for managers, directors, and luxury corporate gifting with brushed gunmetal hardware."
  },
  {
    id: "ag-boss-19",
    name: "AneeGo Apex CEO Hard-Shell Briefpack",
    category: "Office & Boss",
    badge: "CEO EDITION",
    price: 1699,
    mrp: 2999,
    moq: "Min. 10 pcs / Single Piece Available",
    fabric: "Weatherproof EVA Hard-Shell • USB Port",
    image: "images/bag-19-boss-hardshell.jpg",
    description: "Ultra-premium geometric matte-black hard-shell executive backpack offering crush-proof laptop protection, built-in USB charging port, and leather handle."
  },
  {
    id: "ag-boss-20",
    name: "AneeGo Flagship Boss Cabin Business Pack",
    category: "Office & Boss",
    badge: "FLAGSHIP BOSS",
    price: 1899,
    mrp: 3499,
    moq: "Min. 10 pcs / Single Piece Available",
    fabric: "Ballistic Nylon + Leather Trim • Trolley Belt",
    image: "images/bag-20-boss-cabin.jpg",
    description: "Our top-of-the-line CEO cabin travel & boardroom backpack — opens 180-degree like a suitcase with dedicated laptop vault, leather accents, and luggage strap."
  }
];
