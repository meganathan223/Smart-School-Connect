import mongoose from "mongoose";

const homeworkSchema = new mongoose.Schema(
  {
    // Homework title
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    // Homework instructions
    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Class receiving this homework
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SchoolClass",
      required: true,
    },

    // Teacher who created the homework
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Homework submission deadline
    dueDate: {
      type: Date,
      required: true,
    },

    // Homework publication status
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  },
);

const Homework = mongoose.model("Homework", homeworkSchema);

export default Homework;
