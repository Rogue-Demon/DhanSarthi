import { User } from '../models/User.js';
import { authCookieOptions, generateToken } from '../utils/generateToken.js';
import { findOrCreateProfile } from '../services/profile.service.js';

const publicUser = (user) => user.toJSON();

export const register = async (req, res) => {
  const { fullName, email, phone, password, role } = req.body;
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error('An account with this email already exists.');
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({ fullName, email, phone, password, role });

  // Automatically create a profile for the new user
  await findOrCreateProfile(user._id, role, {});

  const token = generateToken(user);

  res
    .status(201)
    .cookie('token', token, authCookieOptions)
    .json({ success: true, message: 'Registration successful.', data: { user: publicUser(user) } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  const validPassword = user && await user.comparePassword(password);

  if (!validPassword) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(user);
  res
    .status(200)
    .cookie('token', token, authCookieOptions)
    .json({ success: true, message: 'Login successful.', data: { user: publicUser(user) } });
};

export const logout = (req, res) => {
  const { maxAge, ...clearCookieOptions } = authCookieOptions;
  res
    .clearCookie('token', clearCookieOptions)
    .status(200)
    .json({ success: true, message: 'Logged out successfully.', data: {} });
};

export const getCurrentUser = (req, res) => {
  res.status(200).json({ success: true, message: 'Current user retrieved.', data: { user: publicUser(req.user) } });
};

export const updateCurrentUser = async (req, res) => {
  const { _id } = req.user;
  const { fullName, phone, profileImage } = req.body;

  const updateData = {};
  if (fullName !== undefined) updateData.fullName = fullName;
  if (phone !== undefined) updateData.phone = phone;
  if (profileImage !== undefined) updateData.profileImage = profileImage;

  const user = await User.findByIdAndUpdate(_id, { $set: updateData }, { new: true, runValidators: true });

  res.status(200).json({
    success: true,
    message: 'Account updated successfully.',
    data: { user: publicUser(user) },
  });
};