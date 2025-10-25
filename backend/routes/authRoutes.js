import express from 'express';
import dotenv from 'dotenv';
import { signup, login } from '../controllers/authController.js';

dotenv.config();
const router = express.Router();

// Signup
router.post('/signup',signup)

// Login
router.post('/login',login)

export default router;
