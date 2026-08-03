import mongoose from 'mongoose';

const businessProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    businessName: {
      type: String,
      trim: true,
      default: null,
    },
    businessType: {
      type: String,
      trim: true,
      default: null,
    },
    annualRevenue: {
      type: Number,
      min: 0,
      default: null,
    },
    gstNumber: {
      type: String,
      trim: true,
      default: null,
    },
    cashFlow: {
      type: Number,
      min: 0,
      default: null,
    },
    businessGoals: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { timestamps: true },
);

businessProfileSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    delete returnedObject.__v;
    return returnedObject;
  },
});

export const BusinessProfile = mongoose.model('BusinessProfile', businessProfileSchema);
