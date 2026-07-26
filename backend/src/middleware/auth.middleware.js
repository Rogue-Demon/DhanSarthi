import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const unauthorized = (message) => {
  const error = new Error(message);
  error.statusCode = 401;
  return error;
};

export const authenticateUser = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) return next(unauthorized('Authentication is required.'));

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) return next(unauthorized('Authentication is no longer valid.'));

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(unauthorized('Authentication is no longer valid.'));
    }
    return next(error);
  }
};
