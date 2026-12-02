import mongoose from "mongoose";

// Define the structure of all application users
const userSchema = new mongoose.Schema(
  {
    // User's full name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Every user must have a unique email
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Password will be stored as a bcrypt hash, not plain text
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    // Define the user's role
    role: {
      type: String,
      enum: ["admin", "teacher", "student", "parent"],
      required: true,
    },

    // Student's assigned class
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SchoolClass",
      default: null,
    },

    // Parent accounts linked to this student
    parentIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Admin can deactivate an account
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Create User model from the schema
const User = mongoose.model("User", userSchema);

export default User;
