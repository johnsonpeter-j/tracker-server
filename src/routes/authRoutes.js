import { Router } from 'express';
import {
  signIn,
  signUp,
  forgotPassword,
  verifyToken
} from '../controllers/authController.js';

const router = Router();

router.post('/sign-in', signIn);
router.post('/sign-up', signUp);
router.post('/forgot-password', forgotPassword);
router.post('/verify-token', verifyToken);

export default router;





