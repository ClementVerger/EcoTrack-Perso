import * as reportsRepository from './reports.repository.js';
import { toReportOutput, type ReportOutput } from './reports.dto.js';
import type { CreateReportInput, ListReportsQuery } from './reports.validator.js';
import { NotFoundError } from '../../shared/errors/index.js';
import type { PaginatedResponse } from '../../shared/types/index.js';

export async function createReport(
  input: CreateReportInput,
  createdBy: string,
): Promise<ReportOutput> {
  const row = await reportsRepository.createReport(input, createdBy);
  return toReportOutput(row);
}

export async function getReportById(id: string): Promise<ReportOutput> {
  const row = await reportsRepository.findReportById(id);
  if (!row) {
    throw new NotFoundError('Report');
  }
  return toReportOutput(row);
}

export async function listReports(
  query: ListReportsQuery,
): Promise<PaginatedResponse<ReportOutput>> {
  const { rows, total } = await reportsRepository.findReports(query);
  return {
    items: rows.map(toReportOutput),
    total,
    page: query.page,
    limit: query.limit,
    totalPages: Math.ceil(total / query.limit),
  };
}
