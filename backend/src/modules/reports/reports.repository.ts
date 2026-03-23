import { pool } from '../../config/database.js';
import type { ReportRow } from './reports.dto.js';
import type { CreateReportInput, ListReportsQuery } from './reports.validator.js';

export async function createReport(
  input: CreateReportInput,
  createdBy: string,
): Promise<ReportRow> {
  const { rows } = await pool.query<ReportRow>(
    `INSERT INTO reports (type, description, latitude, longitude, container_id, created_by)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      input.type,
      input.description,
      input.latitude,
      input.longitude,
      input.containerId ?? null,
      createdBy,
    ],
  );
  return rows[0];
}

export async function findReportById(id: string): Promise<ReportRow | null> {
  const { rows } = await pool.query<ReportRow>('SELECT * FROM reports WHERE id = $1', [id]);
  return rows[0] ?? null;
}

export async function findReports(
  query: ListReportsQuery,
): Promise<{ rows: ReportRow[]; total: number }> {
  const conditions: string[] = [];
  const filterParams: unknown[] = [];

  if (query.type) {
    filterParams.push(query.type);
    conditions.push(`type = $${filterParams.length}`);
  }
  if (query.status) {
    filterParams.push(query.status);
    conditions.push(`status = $${filterParams.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const countResult = await pool.query<{ count: string }>(
    `SELECT COUNT(*) AS count FROM reports ${where}`,
    filterParams,
  );
  const total = parseInt(countResult.rows[0].count, 10);

  const offset = (query.page - 1) * query.limit;
  const limitIdx = filterParams.length + 1;
  const offsetIdx = filterParams.length + 2;

  const dataResult = await pool.query<ReportRow>(
    `SELECT * FROM reports ${where} ORDER BY created_at DESC LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
    [...filterParams, query.limit, offset],
  );

  return { rows: dataResult.rows, total };
}
