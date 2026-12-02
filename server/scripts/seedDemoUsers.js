import "dotenv/config";

import mongoose from "mongoose";
import bcrypt from "bcrypt";

import User from "../src/models/User.js";
import SchoolClass from "../src/models/SchoolClass.js";

// Create or update a demo user
async function createDemoUser(userData, hashedPassword) {
  const email = userData.email.toLowerCase();

  // Check whether this demo account already exists
  let user = await User.findOne({ email });

  // Never silently change an existing account's role
  if (user && user.role !== userData.role) {
    throw new Error(`Role mismatch for ${email}. Expected ${userData.role}.`);
  }

  // Create account if it doesn't exist
  if (!user) {
    user = new User({
      ...userData,
      password: hashedPassword,
    });
  } else {
    // Refresh local demo account details and password
    user.name = userData.name;
    user.password = hashedPassword;
    user.isActive = true;
  }

  await user.save();

  console.log(`${userData.role} account ready: ${email}`);

  return user;
}

// Main seed function
async function seedDemoUsers() {
  const mongoUri = process.env.MONGODB_URI;
  const demoPassword = process.env.DEMO_PASSWORD;

  // Prevent accidentally running demo seed in production
  if (process.env.NODE_ENV === "production") {
    throw new Error("Demo seed script cannot run in production");
  }

  // Check required environment variables
  if (!mongoUri || !demoPassword) {
    throw new Error("MONGODB_URI and DEMO_PASSWORD must be configured in .env");
  }

  if (demoPassword.length < 8 || demoPassword.length > 72) {
    throw new Error("DEMO_PASSWORD must contain 8 to 72 characters");
  }

  // Connect to MongoDB
  await mongoose.connect(mongoUri);

  console.log("Connected to MongoDB");

  // Hash the shared development password
  const hashedPassword = await bcrypt.hash(demoPassword, 12);

  // Create all four demo accounts
  const admin = await createDemoUser(
    {
      name: "Demo Admin",
      email: "admin@school.com",
      role: "admin",
    },
    hashedPassword,
  );

  const teacher = await createDemoUser(
    {
      name: "Demo Teacher",
      email: "teacher@school.com",
      role: "teacher",
    },
    hashedPassword,
  );

  const student = await createDemoUser(
    {
      name: "Demo Student",
      email: "student@school.com",
      role: "student",
    },
    hashedPassword,
  );

  const parent = await createDemoUser(
    {
      name: "Demo Parent",
      email: "parent@school.com",
      role: "parent",
    },
    hashedPassword,
  );

  // Create demo class if it doesn't already exist
  const classDetails = {
    className: "Grade 8",
    section: "A",
    academicYear: "2026-2027",
  };

  let schoolClass = await SchoolClass.findOne(classDetails);

  if (!schoolClass) {
    schoolClass = await SchoolClass.create(classDetails);
  }

  // Assign teacher to the class
  schoolClass.teacherId = teacher._id;
  schoolClass.isActive = true;

  await schoolClass.save();

  // Link student to the class and parent
  student.classId = schoolClass._id;
  student.parentIds = [parent._id];

  await student.save();

  console.log("\nDemo setup completed successfully!");

  console.log("Grade 8 - Section A created.");
  console.log("Teacher assigned to the class.");
  console.log("Student linked to the class and parent.");
}

// Run seed script and disconnect database
seedDemoUsers()
  .catch((error) => {
    console.error("Demo setup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
