import { body } from 'express-validator';
import { USER_ROLES } from '../models/User.js';

const passwordRule = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,20}$/;

export const registerValidator = [
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is required.')
    .isLength({ min: 2, max: 50 }).withMessage('Full name must be between 2 and 50 characters.')
    .matches(/^[A-Za-z ]+$/).withMessage('Full name can contain alphabets and spaces only.'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Enter a valid email address.')
    .normalizeEmail(),
  body('phone')
    .trim()
    .matches(/^\d{10}$/).withMessage('Phone number must contain exactly 10 digits.'),
  body('password')
    .matches(passwordRule).withMessage('Password must be 8-20 characters and include uppercase, lowercase, number, and special character.'),
  body('role')
    .notEmpty().withMessage('Role is required.')
    .isIn(USER_ROLES).withMessage('Role must be student, working-professional, or business.'),
];

export const loginValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required.')
    .isEmail().withMessage('Enter a valid email address.')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required.'),
];
