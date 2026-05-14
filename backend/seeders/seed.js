require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');
const User = require('../models/User');

const categoryData = [
  {
    name: 'Cleansers',
    description: 'Milky, cushion-soft cleansing rituals for luminous skin.',
    image: {
      url: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85'
    },
    isFeatured: true,
    sortOrder: 1
  },
  {
    name: 'Serums',
    description: 'High-performance actives with a botanical finish.',
    image: {
      url: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85'
    },
    isFeatured: true,
    sortOrder: 2
  },
  {
    name: 'Moisturizers',
    description: 'Weightless hydration, velvet comfort, glass-skin glow.',
    image: {
      url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85'
    },
    isFeatured: true,
    sortOrder: 3
  },
  {
    name: 'Sunscreens',
    description: 'Daily protection with a no-cast satin finish.',
    image: {
      url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85'
    },
    isFeatured: true,
    sortOrder: 4
  },
  {
    name: 'Body Care',
    description: 'Polished, replenished skin from shoulder to toe.',
    image: {
      url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85'
    },
    isFeatured: true,
    sortOrder: 5
  }
];

const productData = [
  {
    name: 'Pearl Dew Barrier Cream',
    categorySlug: 'moisturizers',
    price: 68,
    oldPrice: 84,
    stock: 62,
    sku: 'GP-MO-001',
    rating: 4.9,
    reviews: 428,
    badge: 'Best Seller',
    isBestSeller: true,
    isNewArrival: false,
    short: 'A silk-rich ceramide cream that restores bounce, radiance, and moisture.',
    description:
      'Powered by vegan ceramides, snow mushroom, and rosewater, this cushion cream seals hydration without heaviness.',
    ingredients: ['Vegan ceramides', 'Snow mushroom', 'Rosewater', 'Squalane'],
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=85'
    ]
  },
  {
    name: 'Botanical C Glow Serum',
    categorySlug: 'serums',
    price: 92,
    stock: 41,
    sku: 'GP-SE-001',
    rating: 4.8,
    reviews: 311,
    badge: 'New',
    isBestSeller: false,
    isNewArrival: true,
    short: 'A brightening serum with stabilized vitamin C and green tea ferment.',
    description:
      'A modern glow concentrate that softens visible dullness while supporting a more even-looking complexion.',
    ingredients: ['Vitamin C', 'Green tea ferment', 'Licorice root', 'Peptides'],
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85'
    ]
  },
  {
    name: 'Velvet Milk Cleanser',
    categorySlug: 'cleansers',
    price: 44,
    stock: 88,
    sku: 'GP-CL-001',
    rating: 4.7,
    reviews: 205,
    badge: 'Gentle',
    isBestSeller: true,
    isNewArrival: false,
    short: 'A non-stripping creamy cleanser for calm, supple skin after every wash.',
    description:
      'Cleanses SPF and makeup while preserving the skin barrier with oat lipid and camellia extract.',
    ingredients: ['Oat lipid', 'Camellia', 'Aloe', 'Amino acids'],
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85'
    ]
  },
  {
    name: 'Rose Quartz Mineral SPF 50',
    categorySlug: 'sunscreens',
    price: 52,
    oldPrice: 60,
    stock: 53,
    sku: 'GP-SP-001',
    rating: 4.8,
    reviews: 267,
    badge: 'SPF 50',
    isBestSeller: true,
    isNewArrival: true,
    short: 'A breathable mineral SPF with a sheer rose-gold luminosity.',
    description:
      'Daily broad-spectrum defense with zinc oxide, botanical antioxidants, and a smooth primer-like finish.',
    ingredients: ['Zinc oxide', 'Green tea', 'Raspberry seed', 'Hyaluronic acid'],
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85'
    ]
  },
  {
    name: 'Cloud Orchid Body Veil',
    categorySlug: 'body-care',
    price: 58,
    stock: 70,
    sku: 'GP-BC-001',
    rating: 4.6,
    reviews: 143,
    badge: 'Body',
    isBestSeller: false,
    isNewArrival: true,
    short: 'A fast-absorbing body cream that leaves a soft botanical sheen.',
    description:
      'Lush hydration for the body, powered by orchid extract, shea butter, and meadowfoam oil.',
    ingredients: ['Orchid extract', 'Shea butter', 'Meadowfoam', 'Panthenol'],
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85'
    ]
  },
  {
    name: 'Satin Skin Renewal Elixir',
    categorySlug: 'serums',
    price: 108,
    stock: 35,
    sku: 'GP-SE-002',
    rating: 4.9,
    reviews: 198,
    badge: 'Luxury',
    isBestSeller: true,
    isNewArrival: false,
    short: 'A night elixir with peptides and bakuchiol for refined radiance.',
    description:
      'A plush treatment oil-serum hybrid that visibly smooths texture while keeping skin calm and replenished.',
    ingredients: ['Bakuchiol', 'Copper peptides', 'Chia oil', 'Bisabolol'],
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1622629797619-c100e3e67e2e?auto=format&fit=crop&w=900&q=85'
    ]
  }
];

async function seed() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required for seeding.');
  await mongoose.connect(process.env.MONGO_URI);

  await Promise.all([
    Category.deleteMany({}),
    Product.deleteMany({})
  ]);

  const categories = await Category.insertMany(categoryData);
  const categoryBySlug = Object.fromEntries(categories.map((category) => [category.slug, category]));

  const products = productData.map((product) => ({
    ...product,
    category: categoryBySlug[product.categorySlug]?._id,
    images: product.gallery.map((url, index) => ({
      url,
      alt: `${product.name} image ${index + 1}`
    }))
  }));

  await Product.insertMany(products);

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@glowpurity.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
  const existingAdmin = await User.findOne({ email: adminEmail }).select('+password');
  if (existingAdmin) {
    existingAdmin.role = 'admin';
    existingAdmin.emailVerified = true;
    await existingAdmin.save({ validateBeforeSave: false });
  } else {
    await User.create({
      name: 'Admin Director',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
      emailVerified: true
    });
  }

  console.log(`Seeded ${categories.length} categories and ${products.length} products.`);
  console.log(`Admin account ready: ${adminEmail}`);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
