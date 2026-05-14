const compression = require('compression');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const express = require('express');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const helmet = require('helmet');
const hpp = require('hpp');
const morgan = require('morgan');
const passport = require('passport');
const configurePassport = require('./config/passport');
const sanitizeInput = require('./middleware/sanitizeInput');
const requireDb = require('./middleware/requireDb');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const cartRoutes = require('./routes/cartRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const couponRoutes = require('./routes/couponRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const promotionRoutes = require('./routes/promotionRoutes');

const app = express();
const explicitOrigins = [process.env.CLIENT_URL, process.env.ADMIN_URL].filter(Boolean);
const isProduction = process.env.NODE_ENV === 'production';
const configuredRateLimit = Number.parseInt(process.env.RATE_LIMIT_MAX || '', 10);
const generalRateLimitMax = Number.isFinite(configuredRateLimit)
  ? configuredRateLimit
  : isProduction
    ? 220
    : 1200;

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (explicitOrigins.includes(origin)) return true;
  return /^https?:\/\/(127\.0\.0\.1|localhost):\d+$/i.test(origin);
}

function skipGeneralRateLimit(req) {
  if (req.method === 'OPTIONS') return true;
  if (req.path === '/health') return true;
  if (req.path === '/api/auth/google' || req.path === '/api/auth/google/callback') return true;
  return false;
}

configurePassport();

app.set('trust proxy', 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);
app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS']
  })
);
app.use(compression());
app.use(morgan(isProduction ? 'combined' : 'dev'));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());
app.use(mongoSanitize());
app.use(sanitizeInput);
app.use(hpp({ whitelist: ['price', 'rating', 'createdAt'] }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: generalRateLimitMax,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skip: skipGeneralRateLimit,
    message: {
      success: false,
      message: 'Too many requests. Please wait a moment and try again.'
    }
  })
);
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'dev-session-secret-change-me',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 1000 * 60 * 60 * 24 * 7
    }
  })
);
app.use(passport.initialize());
app.use(passport.session());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'glow-purity-api' });
});

app.use('/api', requireDb);

app.get('/api', (req, res) => {
  res.json({
    success: true,
    service: 'glow-purity-api',
    routes: {
      auth: '/api/auth',
      products: '/api/products',
      categories: '/api/categories',
      orders: '/api/orders',
      cart: '/api/cart',
      wishlist: '/api/wishlist',
      users: '/api/users',
      admin: '/api/admin',
      reviews: '/api/reviews',
      coupons: '/api/coupons',
      promotions: '/api/promotions',
      uploads: '/api/uploads'
    }
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/promotions', promotionRoutes);
app.use('/api/uploads', uploadRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
