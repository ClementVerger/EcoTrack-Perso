import { Router } from 'express';
import * as reportsController from './reports.controller.js';
import { validate } from '../../shared/middlewares/validate.js';
import {
  createReportSchema,
  reportIdParamSchema,
  listReportsQuerySchema,
} from './reports.validator.js';

const router = Router();

router.post('/', validate(createReportSchema, 'body'), reportsController.createReport);
router.get('/', validate(listReportsQuerySchema, 'query'), reportsController.listReports);
router.get('/:id', validate(reportIdParamSchema, 'params'), reportsController.getReportById);

export default router;
