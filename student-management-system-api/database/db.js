import dotenv from 'dotenv';
import mongoose from "mongoose";
dotenv.config();

const DBLINKkEY = process.env.DBLINKkEY;

console.log('DBLINKkEY', DBLINKkEY);

const connectToDB = async () => {
  try {
    await mongoose.connect(`${DBLINKkEY}`);
    console.log('MongoDB is connected successully');
  } catch (e) {
    console.error('MongoDB connection Failed:', e);
    process.exit(1);
  }
}

export default connectToDB;