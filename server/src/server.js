import app from "./app.js";

import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

// Start backend after database connects
async function startServer() {
  try {
    // First connect to MongoDB
    await connectDB();

    // Then start Express server
    app.listen(env.port, () => {
      console.log(`Server started: running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);

    // Stop application if initial database connection fails
    process.exit(1);
  }
}

// Start the application
startServer();
