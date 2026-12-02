import mongoose from "mongoose";
import { env } from "./env.js";

// Connect Express backend to MongoDB Atlas
export async function connectDB() {
  try {
    if (!env.mongoUri) {
      throw new Error("MONGODB_URI is missing in .env file");
    }

    // Connect to MongoDB database
    await mongoose.connect(env.mongoUri);

    console.log(`MongoDB connected successfully: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);

    // Pass the error to server startup
    throw error;
  }
}
