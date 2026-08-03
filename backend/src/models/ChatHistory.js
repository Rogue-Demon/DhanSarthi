import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const chatHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    messages: [messageSchema],
  },
  { timestamps: true }
);

chatHistorySchema.set('toJSON', {
  transform: (document, returnedObject) => {
    delete returnedObject.__v;
    return returnedObject;
  },
});

export const ChatHistory = mongoose.model('ChatHistory', chatHistorySchema);