import mongoose from "mongoose";

// Define the structure of a school class
const schoolClassSchema = new mongoose.Schema(
  {
    // Example: Grade 8
    className: {
      type: String,
      required: true,
      trim: true,
    },

    // Example: Section A
    section: {
      type: String,
      required: true,
      trim: true,
    },

    // Example: 2026-2027
    academicYear: {
      type: String,
      required: true,
    },

    // Teacher assigned to this class
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Class active or inactive
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate classes in the same academic year
schoolClassSchema.index(
  {
    className: 1,
    section: 1,
    academicYear: 1,
  },
  {
    unique: true,
  },
);

const SchoolClass = mongoose.model("SchoolClass", schoolClassSchema);

export default SchoolClass;
