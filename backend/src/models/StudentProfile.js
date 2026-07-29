import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    college: {
      type: String,
      trim: true,
      default: null,
    },
    course: {
      type: String,
      trim: true,
      default: null,
    },
    year: {
      type: Number,
      min: 1,
      max: 6,
      default: null,
    },
    semester: {
      type: Number,
      min: 1,
      max: 12,
      default: null,
    },
    dateOfBirth: {
      type: Date,
      default: null,
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other', null],
      default: null,
    },
    address: {
      type: String,
      trim: true,
      default: null,
    },
    city: {
      type: String,
      trim: true,
      default: null,
    },
    state: {
      type: String,
      trim: true,
      default: null,
    },
    country: {
      type: String,
      trim: true,
      default: null,
    },
    monthlyPocketMoney: {
      type: Number,
      min: 0,
      default: null,
    },
    educationType: {
      type: String,
      trim: true,
      default: null,
    },
    guardianName: {
      type: String,
      trim: true,
      default: null,
    },
    guardianPhone: {
      type: String,
      trim: true,
      default: null,
    },
    financialGoal: {
      type: String,
      trim: true,
      default: null,
    },
    learningLevel: {
      type: String,
      trim: true,
      default: null,
    },
    profileCompletion: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
  },
  { timestamps: true },
);

studentProfileSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    delete returnedObject.__v;
    return returnedObject;
  },
});

export const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);