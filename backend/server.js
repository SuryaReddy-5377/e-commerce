import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import User from './models/User.js';

const app = express();

app.use(cors());
app.use(express.json());

// This specific cluster allows connections from any IP address globally
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully to Local Instance'))
  .catch(err => console.error('❌ Database Connection Error:', err.message));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Automatic Admin Account Provisioner
const seedAdminAccount = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@store.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Administrator',
        email: 'admin@store.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('🏁 SUCCESS: Admin user automatically seeded! (admin@store.com / admin123)');
    } else {
      console.log('🏁 Verification: Admin account registry found.');
    }
  } catch (err) {
    console.error('Seeding background error:', err.message);
  }
};
setTimeout(seedAdminAccount, 2000);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server listening at http://localhost:${PORT}`));