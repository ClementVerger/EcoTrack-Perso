import { Router } from 'express';
import * as authController from './auth.controller.js';
import { validate } from '../../shared/middlewares/validate.js';
import { loginSchema } from './auth.validator.js';

const router = Router();

router.post('/login', validate(loginSchema, 'body'), authController.login);

export default router;
