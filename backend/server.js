require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const port = process.env.PORT || 5000;

async function boot() {
  await connectDB();
  const server = app.listen(port, () => {
    console.log(`Glow & Purity API listening on port ${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Stop the existing backend process or set PORT to another value.`);
      process.exit(1);
    }

    console.error('Server error:', error);
    process.exit(1);
  });

  process.on('unhandledRejection', (error) => {
    console.error('Unhandled rejection:', error);
    server.close(() => process.exit(1));
  });
}

boot();
