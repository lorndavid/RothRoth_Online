export const categories = [
  {
    slug: 'cleansers',
    name: 'Cleansers',
    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85',
    copy: 'Milky, cushion-soft cleansing rituals for luminous skin.'
  },
  {
    slug: 'serums',
    name: 'Serums',
    image:
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85',
    copy: 'High-performance actives with a botanical finish.'
  },
  {
    slug: 'moisturizers',
    name: 'Moisturizers',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
    copy: 'Weightless hydration, velvet comfort, glass-skin glow.'
  },
  {
    slug: 'sunscreens',
    name: 'Sunscreens',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
    copy: 'Daily protection with a no-cast satin finish.'
  },
  {
    slug: 'body-care',
    name: 'Body Care',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
    copy: 'Polished, replenished skin from shoulder to toe.'
  }
];

export const products = [
  {
    _id: 'p1',
    name: 'Pearl Dew Barrier Cream',
    slug: 'pearl-dew-barrier-cream',
    category: 'moisturizers',
    price: 68,
    oldPrice: 84,
    rating: 4.9,
    reviews: 428,
    badge: 'Best Seller',
    isBestSeller: true,
    isNew: false,
    stock: 62,
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=85'
    ],
    short:
      'A silk-rich ceramide cream that restores bounce, radiance, and moisture.',
    description:
      'Powered by vegan ceramides, snow mushroom, and rosewater, this cushion cream seals hydration without heaviness.',
    ingredients: ['Vegan ceramides', 'Snow mushroom', 'Rosewater', 'Squalane']
  },
  {
    _id: 'p2',
    name: 'Botanical C Glow Serum',
    slug: 'botanical-c-glow-serum',
    category: 'serums',
    price: 92,
    oldPrice: null,
    rating: 4.8,
    reviews: 311,
    badge: 'New',
    isBestSeller: false,
    isNew: true,
    stock: 41,
    image:
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85'
    ],
    short:
      'A brightening serum with stabilized vitamin C and green tea ferment.',
    description:
      'A modern glow concentrate that softens visible dullness while supporting a more even-looking complexion.',
    ingredients: ['Vitamin C', 'Green tea ferment', 'Licorice root', 'Peptides']
  },
  {
    _id: 'p3',
    name: 'Velvet Milk Cleanser',
    slug: 'velvet-milk-cleanser',
    category: 'cleansers',
    price: 44,
    oldPrice: null,
    rating: 4.7,
    reviews: 205,
    badge: 'Gentle',
    isBestSeller: true,
    isNew: false,
    stock: 88,
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85'
    ],
    short:
      'A non-stripping creamy cleanser for calm, supple skin after every wash.',
    description:
      'Cleanses SPF and makeup while preserving the skin barrier with oat lipid and camellia extract.',
    ingredients: ['Oat lipid', 'Camellia', 'Aloe', 'Amino acids']
  },
  {
    _id: 'p4',
    name: 'Rose Quartz Mineral SPF 50',
    slug: 'rose-quartz-mineral-spf-50',
    category: 'sunscreens',
    price: 52,
    oldPrice: 60,
    rating: 4.8,
    reviews: 267,
    badge: 'SPF 50',
    isBestSeller: true,
    isNew: true,
    stock: 53,
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85'
    ],
    short:
      'A breathable mineral SPF with a sheer rose-gold luminosity.',
    description:
      'Daily broad-spectrum defense with zinc oxide, botanical antioxidants, and a smooth primer-like finish.',
    ingredients: ['Zinc oxide', 'Green tea', 'Raspberry seed', 'Hyaluronic acid']
  },
  {
    _id: 'p5',
    name: 'Cloud Orchid Body Veil',
    slug: 'cloud-orchid-body-veil',
    category: 'body-care',
    price: 58,
    oldPrice: null,
    rating: 4.6,
    reviews: 143,
    badge: 'Body',
    isBestSeller: false,
    isNew: true,
    stock: 70,
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85'
    ],
    short:
      'A fast-absorbing body cream that leaves a soft botanical sheen.',
    description:
      'Lush hydration for the body, powered by orchid extract, shea butter, and meadowfoam oil.',
    ingredients: ['Orchid extract', 'Shea butter', 'Meadowfoam', 'Panthenol']
  },
  {
    _id: 'p6',
    name: 'Satin Skin Renewal Elixir',
    slug: 'satin-skin-renewal-elixir',
    category: 'serums',
    price: 108,
    oldPrice: null,
    rating: 4.9,
    reviews: 198,
    badge: 'Luxury',
    isBestSeller: true,
    isNew: false,
    stock: 35,
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1622629797619-c100e3e67e2e?auto=format&fit=crop&w=900&q=85'
    ],
    short:
      'A night elixir with peptides and bakuchiol for refined radiance.',
    description:
      'A plush treatment oil-serum hybrid that visibly smooths texture while keeping skin calm and replenished.',
    ingredients: ['Bakuchiol', 'Copper peptides', 'Chia oil', 'Bisabolol']
  }
];

export const testimonials = [
  {
    name: 'Sophea L.',
    role: 'Verified customer',
    text: 'The textures feel incredibly expensive and my skin looks calm even after long workdays.',
    rating: 5
  },
  {
    name: 'Maya R.',
    role: 'Beauty editor',
    text: 'Glow & Purity nails the quiet-luxury skincare ritual without sacrificing performance.',
    rating: 5
  },
  {
    name: 'Anika V.',
    role: 'Verified customer',
    text: 'The SPF and barrier cream are now my daily staples. The finish is luminous, never sticky.',
    rating: 5
  }
];

export const gallery = [
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=600&q=85',
  'https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?auto=format&fit=crop&w=600&q=85'
];
