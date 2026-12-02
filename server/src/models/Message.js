import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    // Teacher who creates the message
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Class related to this message
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SchoolClass",
      required: true,
    },

    // Parents who should receive the message
    recipients: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Message subject
    subject: {
      type: String,
      required: true,
      trim: true,
    },

    // Message content
    body: {
      type: String,
      required: true,
      trim: true,
    },

    // Message status
    status: {
      type: String,
      enum: ["draft", "sent"],
      default: "draft",
    },

    sentAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
