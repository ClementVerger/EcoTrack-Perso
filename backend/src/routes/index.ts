import { Router } from 'express';
import healthRoutes from '../modules/health/health.routes.js';
import reportsRoutes from '../modules/reports/reports.routes.js';
import authRoutes from '../modules/auth/auth.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/api/auth', authRoutes);
router.use('/api/v1/reports', reportsRoutes);

export default router;
