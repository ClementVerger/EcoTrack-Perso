import { Request, Response } from 'express';
import * as reportsService from './reports.service.js';
import type { CreateReportInput, ListReportsQuery } from './reports.validator.js';
import type { ApiResponse, PaginatedResponse } from '../../shared/types/index.js';
import type { ReportOutput } from './reports.dto.js';
import { validatedQuery, validatedParams } from '../../shared/middlewares/validate.js';

export async function createReport(req: Request, res: Response): Promise<void> {
  const input = req.body as CreateReportInput;
  // TODO: Replace with req.user.id when auth middleware is implemented
  const createdBy = 'placeholder-user-id';

  const report = await reportsService.createReport(input, createdBy);

  const body: ApiResponse<ReportOutput> = {
    status: 'success',
    data: report,
  };
  res.status(201).json(body);
}

export async function getReportById(req: Request, res: Response): Promise<void> {
  const { id } = validatedParams<{ id: string }>(req);

  const report = await reportsService.getReportById(id);

  const body: ApiResponse<ReportOutput> = {
    status: 'success',
    data: report,
  };
  res.status(200).json(body);
}

export async function listReports(req: Request, res: Response): Promise<void> {
  const query = validatedQuery<ListReportsQuery>(req);

  const result = await reportsService.listReports(query);

  const body: ApiResponse<PaginatedResponse<ReportOutput>> = {
    status: 'success',
    data: result,
  };
  res.status(200).json(body);
}
