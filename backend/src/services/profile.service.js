import { BusinessProfile } from '../models/BusinessProfile.js';
import { ProfessionalProfile } from '../models/ProfessionalProfile.js';
import { StudentProfile } from '../models/StudentProfile.js';

const profileModels = {
  student: StudentProfile,
  'working-professional': ProfessionalProfile,
  business: BusinessProfile,
};

/**
 * Fields allowed per role for student profile.
 */
const STUDENT_ALLOWED_FIELDS = [
  'college',
  'course',
  'year',
  'semester',
  'dateOfBirth',
  'gender',
  'address',
  'city',
  'state',
  'country',
  'monthlyPocketMoney',
  'educationType',
  'guardianName',
  'guardianPhone',
  'financialGoal',
  'learningLevel',
];

/**
 * Fields allowed per role for working professional profile.
 */
const PROFESSIONAL_ALLOWED_FIELDS = [
  'company',
  'designation',
  'industry',
  'experienceYears',
  'salaryRange',
  'city',
  'state',
  'country',
];

/**
 * Fields allowed per role for business profile.
 */
const BUSINESS_ALLOWED_FIELDS = [
  'businessName',
  'businessType',
  'industry',
  'registrationType',
  'annualTurnover',
  'city',
  'state',
  'country',
  'gstNumber',
];

const ROLE_ALLOWED_FIELDS = {
  student: STUDENT_ALLOWED_FIELDS,
  'working-professional': PROFESSIONAL_ALLOWED_FIELDS,
  business: BUSINESS_ALLOWED_FIELDS,
};

export const getProfileModel = (role) => {
  const model = profileModels[role];
  if (!model) {
    const error = new Error('Invalid user role.');
    error.statusCode = 400;
    throw error;
  }
  return model;
};

/**
 * Calculate profile completion percentage for a student profile.
 * Each tracked field contributes equally to the total.
 */
const STUDENT_PROFILE_FIELDS = [
  'college',
  'course',
  'year',
  'semester',
  'dateOfBirth',
  'gender',
  'address',
  'city',
  'state',
  'country',
  'monthlyPocketMoney',
  'educationType',
  'guardianName',
  'guardianPhone',
  'financialGoal',
  'learningLevel',
];

export const calculateProfileCompletion = (profileData) => {
  if (!profileData || typeof profileData !== 'object') return 0;

  const filledFields = STUDENT_PROFILE_FIELDS.filter((field) => {
    const value = profileData[field];
    return value !== null && value !== undefined && value !== '';
  });

  return Math.round((filledFields.length / STUDENT_PROFILE_FIELDS.length) * 100);
};

export const findOrCreateProfile = async (userId, role, profileData) => {
  const Model = getProfileModel(role);
  let profile = await Model.findOne({ userId });
  if (!profile) {
    profile = await Model.create({ userId, ...profileData });
  } else {
    Object.assign(profile, profileData);
    await profile.save();
  }
  return profile;
};

export const findProfileByUserId = async (userId, role) => {
  const Model = getProfileModel(role);
  return Model.findOne({ userId });
};

/**
 * Filter incoming data to only include fields that are valid for the given role.
 */
const filterFieldsByRole = (role, data) => {
  const allowed = ROLE_ALLOWED_FIELDS[role];
  if (!allowed) return {};

  const filtered = {};
  for (const field of allowed) {
    if (data[field] !== undefined) {
      filtered[field] = data[field];
    }
  }
  return filtered;
};

export const updateProfileByUserId = async (userId, role, profileData) => {
  const Model = getProfileModel(role);

  // Only keep fields that are valid for this role
  const sanitized = filterFieldsByRole(role, profileData);

  // Calculate profile completion for student profiles
  if (role === 'student') {
    sanitized.profileCompletion = calculateProfileCompletion(sanitized);
  }

  const profile = await Model.findOneAndUpdate(
    { userId },
    { $set: sanitized },
    { new: true, runValidators: true, upsert: true },
  );
  return profile;
};