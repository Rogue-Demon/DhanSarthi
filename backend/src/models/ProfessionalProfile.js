import mongoose from 'mongoose';

const professionalProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    company: {
      type: String,
      trim: true,
      default: null,
    },
    designation: {
      type: String,
      trim: true,
      default: null,
    },
    industry: {
      type: String,
      trim: true,
      default: null,
    },
    monthlyIncome: {
      type: Number,
      min: 0,
      default: null,
    },
    monthlyExpense: {
      type: Number,
      min: 0,
      default: null,
    },
    riskProfile: {
      type: String,
      enum: ['conservative', 'moderate', 'aggressive'],
      default: 'moderate',
    },
    financialGoals: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { timestamps: true },
);

professionalProfileSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    delete returnedObject.__v;
    return returnedObject;
  },
});

export const ProfessionalProfile = mongoose.model('ProfessionalProfile', professionalProfileSchema);
