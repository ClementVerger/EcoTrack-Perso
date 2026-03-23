import { z } from 'zod';

// --- Schemas for request validation ---

export const createReportSchema = z.object({
  type: z.enum(['full_container', 'anomaly']),
  description: z.string().min(10).max(1000),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  containerId: z.string().uuid().optional(),
});

export type CreateReportInput = z.infer<typeof createReportSchema>;

export const reportIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const listReportsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  type: z.enum(['full_container', 'anomaly']).optional(),
  status: z.enum(['pending', 'assigned', 'in_progress', 'resolved', 'rejected']).optional(),
});

export type ListReportsQuery = z.infer<typeof listReportsQuerySchema>;
