import dotenv from "dotenv";

// Load environment variables
dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 5000,

  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",

  nodeEnv: process.env.NODE_ENV || "development",

  mongoUri: process.env.MONGODB_URI,

  // JWT configuration
  jwtSecret: process.env.JWT_SECRET,

  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",

  // Cookie name used to store JWT
  cookieName: "ssc.token",
};
