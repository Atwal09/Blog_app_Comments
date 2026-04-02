const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/posts', require('./routes/comments'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/admin', require('./routes/admin'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'AbhayBlog API is running' });
});

// Seed admin user
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin',
        password: '123456',
        role: 'admin',
        isVerified: true
      });
      console.log('Admin user seeded: email=admin, password=123456');
    } else {
      console.log('Admin user already exists');
    }
  } catch (error) {
    console.error('Admin seed error:', error.message);
  }
};

const PORT = process.env.PORT || 5000;

// Connect to DB and start server
connectDB().then(async () => {
  await seedAdmin();

  // One-time migration: mark existing users as verified
  const unverifiedOld = await User.updateMany(
    { isVerified: { $exists: false } },
    { $set: { isVerified: true } }
  );
  if (unverifiedOld.modifiedCount > 0) {
    console.log(`Migrated ${unverifiedOld.modifiedCount} existing users to verified`);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
