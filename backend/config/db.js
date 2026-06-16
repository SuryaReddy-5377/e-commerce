import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Error: ${error.message}`);
    // Do not exit process here; allow the server to start and handle DB unavailability gracefully.
    // process.exit(1);
  }
};

export default connectDB;