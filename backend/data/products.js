export const initialProducts = [
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    category: 'iPhone',
    price: 119900,
    originalPrice: 129900,
    tagline: 'Titanium. Supercharged by A19 Pro.',
    description: 'The ultimate iPhone experience. Forged in grade 5 titanium with an all-new Ceramic Shield 2 front and the groundbreaking A19 Pro chip with hardware-accelerated ray tracing.',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1000&q=80'
    ],
   colors: [
  { name: 'Cosmic Orange', hex: '#F26A21' },
  { name: 'Deep Blue', hex: '#1D3557' },
  { name: 'Silver', hex: '#D9D9D9' }
],
    storageOptions: ['128GB', '256GB', '512GB', '1TB'],
    specifications: {
      'Display': '6.3-inch Super Retina XDR with ProMotion up to 120Hz',
      'Chip': 'A19 Pro chip with 6-core GPU & Neural Accelerators',
      'Camera': 'Pro camera system (48MP Fusion, 48MP Ultra Wide, 12MP 5x Telephoto)',
      'Battery': 'Up to 29 hours video playback',
      'Material': 'Titanium design with textured matte glass back',
      'Connector': 'USB-C supporting USB 3 speeds up to 10Gb/s'
    },
    stock: 25,
    rating: 4.9,
    numReviews: 312,
    featured: true,
    isHero: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    category: 'iPhone',
    price: 144900,
    originalPrice: 154900,
    tagline: 'Titanium powerhouse with 6.9-inch display.',
    description: 'Immerse yourself in our largest, most breathtaking Super Retina XDR display, maximized battery endurance, and an unmatched 5x optical telephoto zoom system.',
    image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
  { name: 'Cosmic Orange', hex: '#F56A00' },
  { name: 'Deep Blue', hex: '#1E3A5F' },
  { name: 'Silver', hex: '#D9D9DE' }
],
    storageOptions: ['256GB', '512GB', '1TB'],
    specifications: {
      'Display': '6.9-inch Super Retina XDR with ProMotion',
      'Chip': 'A19 Pro chip with 6-core GPU',
      'Camera': '48MP Main | 48MP Ultra Wide | 12MP 5x Telephoto',
      'Battery': 'Up to 33 hours video playback',
      'Weight': '227 grams'
    },
    stock: 18,
    rating: 5.0,
    numReviews: 245,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    category: 'iPhone',
    price: 79900,
    originalPrice: 84900,
    tagline: 'Total powerhouse. Vibrant aluminum.',
    description: 'Packed with Apple Intelligence, ultra-fast A19 chip, 48MP 2-in-1 camera with 2x optical quality telephoto, and Action button.',
    image: 'https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
  { name: 'Black', hex: '#1D1D1F' },
  { name: 'White', hex: '#F5F5F7' },
  { name: 'Mist Blue', hex: '#AFC7D8' },
  { name: 'Sage', hex: '#A8B5A0' },
  { name: 'Lavender', hex: '#C7B8D9' }
],
    storageOptions: ['128GB', '256GB', '512GB'],
    specifications: {
      'Display': '6.1-inch Super Retina XDR display',
      'Chip': 'A19 Bionic chip with 5-core GPU',
      'Camera': 'Advanced dual-camera system (48MP Fusion, 12MP Ultra Wide)',
      'Battery': 'Up to 22 hours video playback',
      'Design': 'Aerospace-grade aluminum with infused glass'
    },
    stock: 35,
    rating: 4.8,
    numReviews: 189,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'iphone-air',
    name: 'iPhone Air',
    category: 'iPhone',
    price: 89900,
    originalPrice: 94900,
    tagline: 'Impossibly thin. Unbelievably capable.',
    description: 'The ultra-sleek, featherweight iPhone redefining modern ergonomics. Precision engineered with titanium alloy chassis and all-day battery efficiency.',
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Sky Silver', hex: '#d8dee9' },
      { name: 'Space Gray', hex: '#4c566a' },
      { name: 'Starlight', hex: '#eceff4' }
    ],
    storageOptions: ['128GB', '256GB', '512GB'],
    specifications: {
      'Thickness': '5.6 mm ultra-slim profile',
      'Display': '6.55-inch OLED Dynamic Island 120Hz',
      'Chip': 'A19 Energy-Optimized chip',
      'Camera': '48MP Single Fusion Lens with computational zoom',
      'Weight': '145 grams'
    },
    stock: 20,
    rating: 4.7,
    numReviews: 98,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'macbook-air-m3',
    name: 'MacBook Air M3',
    category: 'Mac',
    price: 114900,
    originalPrice: 124900,
    tagline: 'Lean. Mean. M3 machine.',
    description: 'Incredible speed and battery life in an impossibly thin design. Striking Liquid Retina display, MagSafe charging, and silent fanless architecture.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Midnight', hex: '#2c3440' },
      { name: 'Starlight', hex: '#e3dcd1' },
      { name: 'Space Gray', hex: '#7d7e80' },
      { name: 'Silver', hex: '#e0e0e0' }
    ],
    storageOptions: ['256GB SSD', '512GB SSD', '1TB SSD', '2TB SSD'],
    ramOptions: ['16GB Unified Memory', '24GB Unified Memory'],
    processorOptions: ['Apple M3 chip (8-core CPU, 10-core GPU)'],
    specifications: {
      'Display': '13.6-inch or 15.3-inch Liquid Retina with True Tone',
      'Processor': 'Apple M3 chip with 16-core Neural Engine',
      'Memory': 'Unified high-bandwidth memory architecture',
      'Battery': 'Up to 18 hours Apple TV app movie playback',
      'Audio': 'Four-speaker sound system with Spatial Audio',
      'Weight': '1.24 kg (2.7 lb)'
    },
    stock: 30,
    rating: 4.9,
    numReviews: 410,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'macbook-pro-16',
    name: 'MacBook Pro 16"',
    category: 'Mac',
    price: 249900,
    originalPrice: 269900,
    tagline: 'Mind-blowing. Head-turning. M4 Max.',
    description: 'The pinnacle of pro laptop engineering. Liquid Retina XDR with 1600 nits peak brightness, extreme sustained performance, and expansive port selection.',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Space Black', hex: '#202124' },
      { name: 'Silver', hex: '#e5e5e7' }
    ],
    storageOptions: ['512GB SSD', '1TB SSD', '2TB SSD', '4TB SSD'],
    ramOptions: ['36GB Unified Memory', '48GB Unified Memory', '128GB Unified Memory'],
    processorOptions: ['Apple M4 Pro (14-core CPU, 20-core GPU)', 'Apple M4 Max (16-core CPU, 40-core GPU)'],
    specifications: {
      'Display': '16.2-inch Liquid Retina XDR display (3456 x 2234)',
      'Ports': '3x Thunderbolt 5, HDMI, SDXC card slot, MagSafe 3',
      'Battery': 'Up to 24 hours battery life',
      'Cooling': 'Advanced thermal architecture for extreme sustained workloads'
    },
    stock: 12,
    rating: 5.0,
    numReviews: 178,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'imac-24',
    name: 'iMac 24"',
    category: 'Mac',
    price: 134900,
    originalPrice: 144900,
    tagline: 'Colour. Power. All in one.',
    description: 'Transform any workspace with the vibrant, ultra-slim all-in-one desktop powered by M4 and featuring a stunning 4.5K Retina display.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Blue', hex: '#466f91' },
      { name: 'Green', hex: '#638c73' },
      { name: 'Pink', hex: '#cc6a74' },
      { name: 'Silver', hex: '#dedede' },
      { name: 'Orange', hex: '#dc6d48' }
    ],
    storageOptions: ['256GB SSD', '512GB SSD', '1TB SSD'],
    ramOptions: ['16GB Unified Memory', '24GB Unified Memory', '32GB Unified Memory'],
    specifications: {
      'Display': '24-inch 4.5K Retina display (4480 x 2520) 500 nits',
      'Camera': '12MP Center Stage camera with Desk View',
      'Audio': 'Six-speaker sound system with force-cancelling woofers'
    },
    stock: 15,
    rating: 4.8,
    numReviews: 124,
    featured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'ipad-pro-m4',
    name: 'iPad Pro M4',
    category: 'iPad',
    price: 99900,
    originalPrice: 109900,
    tagline: 'Thinpossible. Ultra Retina XDR.',
    description: 'The thinnest product Apple has ever created. Powered by the breakthrough M4 chip with tandem OLED technology for groundbreaking visual contrast.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Space Black', hex: '#242527' },
      { name: 'Silver', hex: '#e3e4e6' }
    ],
    storageOptions: ['256GB', '512GB', '1TB', '2TB'],
    specifications: {
      'Display': '11-inch or 13-inch Ultra Retina XDR Tandem OLED',
      'Chip': 'Apple M4 chip (9-core CPU or 10-core CPU)',
      'Accessories': 'Supports Apple Pencil Pro and Magic Keyboard',
      'Thickness': '5.1 mm (13-inch model)'
    },
    stock: 22,
    rating: 4.9,
    numReviews: 210,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'ipad-air-m2',
    name: 'iPad Air M2',
    category: 'iPad',
    price: 59900,
    originalPrice: 64900,
    tagline: 'Fresh Air. Supercharged by M2.',
    description: 'Endless versatility in two sizes. Liquid Retina display, landscape 12MP front camera with Center Stage, and Wi-Fi 6E connectivity.',
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Blue', hex: '#879ba9' },
      { name: 'Purple', hex: '#bfb8c9' },
      { name: 'Starlight', hex: '#dfd7c9' },
      { name: 'Space Gray', hex: '#77797e' }
    ],
    storageOptions: ['128GB', '256GB', '512GB', '1TB'],
    specifications: {
      'Display': '11-inch Liquid Retina display with P3 wide color',
      'Chip': 'Apple M2 chip with 8-core CPU and 10-core GPU',
      'Front Camera': 'Landscape 12MP Ultra Wide with Center Stage'
    },
    stock: 28,
    rating: 4.8,
    numReviews: 165,
    featured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    category: 'Watch',
    price: 89900,
    originalPrice: 94900,
    tagline: 'Rugged. Capable. Built for endurance.',
    description: 'Crafted with aerospace-grade black titanium, 3000-nit Always-On display, precision dual-frequency GPS, and up to 72 hours in Low Power Mode.',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Black Titanium', hex: '#2b2b2b' },
      { name: 'Natural Titanium', hex: '#a6a19a' }
    ],
    storageOptions: ['64GB Cellular + GPS'],
    specifications: {
      'Case': '49mm aerospace-grade titanium case',
      'Display': '3000 nits peak sapphire crystal brightness',
      'Sensors': 'ECG, Blood Oxygen, Depth gauge to 40m, Water temperature',
      'Battery': 'Up to 36 hours regular use, 72 hours Low Power Mode'
    },
    stock: 20,
    rating: 4.9,
    numReviews: 180,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'apple-watch-series-10',
    name: 'Apple Watch Series 10',
    category: 'Watch',
    price: 46900,
    originalPrice: 49900,
    tagline: 'Thinscredible. Largest display ever.',
    description: 'Our thinnest watch ever with our biggest, most advanced wide-angle OLED display. Fast charging to 80% in approximately 30 minutes.',
    image: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Jet Black', hex: '#111111' },
      { name: 'Rose Gold', hex: '#e3b7af' },
      { name: 'Silver', hex: '#dcdcdc' }
    ],
    storageOptions: ['42mm GPS', '46mm GPS', '46mm GPS + Cellular'],
    specifications: {
      'Display': 'Wide-angle OLED Always-On display',
      'Thickness': '9.7mm ultra-thin casing',
      'Health': 'Sleep apnea notifications, ECG, cycle tracking'
    },
    stock: 35,
    rating: 4.7,
    numReviews: 142,
    featured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro (2nd Gen)',
    category: 'AirPods',
    price: 24900,
    originalPrice: 26900,
    tagline: 'Adaptive Audio. Hearing Health built in.',
    description: 'Up to 2x more Active Noise Cancellation, Transparency mode, Personalized Spatial Audio, and clinically validated Hearing Aid capabilities.',
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Gloss White', hex: '#fdfdfd' }
    ],
    storageOptions: ['MagSafe Case (USB-C)'],
    specifications: {
      'Audio Tech': 'Apple-designed H2 chip, custom high-excursion driver',
      'Noise Control': 'Active Noise Cancellation, Adaptive Audio, Conversation Awareness',
      'Battery': 'Up to 6 hours listening with ANC enabled, 30 hours with case',
      'Resistance': 'IP54 dust, sweat, and water resistant'
    },
    stock: 45,
    rating: 4.9,
    numReviews: 530,
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'airpods-max',
    name: 'AirPods Max (USB-C)',
    category: 'AirPods',
    price: 59900,
    originalPrice: 64900,
    tagline: 'Computational audio. Symphony of design.',
    description: 'Over-ear listening redefined. Custom acoustic design paired with Apple H1 chips and advanced software for computational audio fidelity.',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Midnight', hex: '#1e242b' },
      { name: 'Starlight', hex: '#e8e2d5' },
      { name: 'Blue', hex: '#485e75' },
      { name: 'Purple', hex: '#877c8e' },
      { name: 'Orange', hex: '#c56a4b' }
    ],
    storageOptions: ['Smart Case + USB-C'],
    specifications: {
      'Drivers': 'Apple-designed dynamic driver',
      'Connectivity': 'USB-C charging and lossless audio support',
      'Battery': 'Up to 20 hours with Active Noise Cancellation'
    },
    stock: 14,
    rating: 4.8,
    numReviews: 215,
    featured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'magsafe-duo-charger',
    name: 'MagSafe Duo Charger',
    category: 'Accessories',
    price: 14900,
    originalPrice: 15900,
    tagline: 'Conveniently charge your iPhone and Apple Watch.',
    description: 'Seamlessly folds together so you can easily take it with you wherever you go. Charges compatible iPhone, Apple Watch, and AirPods wireless charging cases.',
    image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'White', hex: '#fbfbfb' }
    ],
    specifications: {
      'Compatibility': 'iPhone 12 through iPhone 17 models, all Apple Watch models',
      'Power Output': 'Up to 14W fast wireless charging',
      'Design': 'Folds flat for compact travel portability'
    },
    stock: 50,
    rating: 4.6,
    numReviews: 92,
    featured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'apple-pencil-pro',
    name: 'Apple Pencil Pro',
    category: 'Accessories',
    price: 11900,
    originalPrice: 12900,
    tagline: 'Engineered for limitless creativity.',
    description: 'Features barrel roll, squeeze gesture, haptic feedback, and Find My support to bring your creative imagination into reality with pixel-perfect precision.',
    image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=1000&q=80'
    ],
    colors: [
      { name: 'Matte White', hex: '#fafafa' },
      { name: 'Black', hex:'#090909'}
    ],
    specifications: {
      'Sensors': 'Pressure sensitivity, tilt recognition, squeeze sensor, gyroscope',
      'Pairing': 'Attaches, charges, and pairs magnetically to iPad',
      'Compatibility': 'iPad Pro M4 and iPad Air M2 models'
    },
    stock: 40,
    rating: 4.9,
    numReviews: 167,
    featured: false,
    createdAt: new Date().toISOString()
  },

  {
  id: 'apple-vision-pro',
  name: 'Apple Vision Pro',
  category: 'Accessories',
  price: 349900,
  originalPrice: 369900,
  tagline: 'Welcome to spatial computing.',
  description:
    'Apple Vision Pro blends digital content with your physical space, creating an immersive spatial computing experience.',
  image:
    'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1000&q=80',
  images: [
    'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1000&q=80',
  ],
  colors: [
    {
      name: 'White',
      hex: '#F5F5F7',
    },
    
  ],
  storageOptions: ['256GB'],
  specifications: {
    Display: 'Micro-OLED displays',
    Chip: 'Apple M2 chip with R1 chip',
    Audio: 'Spatial Audio',
    Design: 'Aluminium alloy frame with glass front',
    'Operating System': 'visionOS',
  },
  stock: 10,
  rating: 4.9,
  numReviews: 86,
  featured: true,
  createdAt: new Date().toISOString(),
},
];


