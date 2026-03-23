// Domain types for reports

export type ReportType = 'full_container' | 'anomaly';

export type ReportStatus = 'pending' | 'assigned' | 'in_progress' | 'resolved' | 'rejected';

// Database row shape (snake_case — matches PostgreSQL columns)
export interface ReportRow {
  id: string;
  type: ReportType;
  status: ReportStatus;
  description: string;
  latitude: number;
  longitude: number;
  image_url: string | null;
  container_id: string | null;
  created_by: string;
  assigned_to: string | null;
  created_at: Date;
  updated_at: Date;
}

// API output shape (camelCase — exposed to clients)
export interface ReportOutput {
  id: string;
  type: ReportType;
  status: ReportStatus;
  description: string;
  latitude: number;
  longitude: number;
  imageUrl: string | null;
  containerId: string | null;
  createdBy: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
}

// Map database row → API output
export function toReportOutput(row: ReportRow): ReportOutput {
  return {
    id: row.id,
    type: row.type,
    status: row.status,
    description: row.description,
    latitude: row.latitude,
    longitude: row.longitude,
    imageUrl: row.image_url,
    containerId: row.container_id,
    createdBy: row.created_by,
    assignedTo: row.assigned_to,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}
