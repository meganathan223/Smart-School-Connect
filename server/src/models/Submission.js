import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    // Homework being submitted
    homeworkId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Homework",
      required: true,
    },

    // Student who submitted the homework
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Student's written answer
    answerText: {
      type: String,
      required: true,
      trim: true,
    },

    // Submission status
    status: {
      type: String,
      enum: ["submitted", "reviewed"],
      default: "submitted",
    },

    // Teacher feedback
    feedback: {
      type: String,
      default: "",
    },

    // Teacher who reviewed it
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    submittedAt: {
      type: Date,
      default: Date.now,
    },

    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// One submission per student for each homework
submissionSchema.index(
  {
    homeworkId: 1,
    studentId: 1,
  },
  {
    unique: true,
  },
);

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;
