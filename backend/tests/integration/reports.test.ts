import request from 'supertest';
import app from '../../src/app';

jest.mock('../../src/modules/reports/reports.repository', () => ({
  createReport: jest.fn(),
  findReportById: jest.fn(),
  findReports: jest.fn(),
}));

jest.mock('../../src/config/database', () => ({
  pool: {},
  checkDatabaseConnection: jest.fn().mockResolvedValue(true),
}));

import * as reportsRepository from '../../src/modules/reports/reports.repository';

const mockCreate = reportsRepository.createReport as jest.MockedFunction<
  typeof reportsRepository.createReport
>;
const mockFindById = reportsRepository.findReportById as jest.MockedFunction<
  typeof reportsRepository.findReportById
>;
const mockFindMany = reportsRepository.findReports as jest.MockedFunction<
  typeof reportsRepository.findReports
>;

const sampleRow = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  type: 'full_container' as const,
  status: 'pending' as const,
  description: 'Container is overflowing on Main Street',
  latitude: 48.8566,
  longitude: 2.3522,
  image_url: null,
  container_id: null,
  created_by: 'placeholder-user-id',
  assigned_to: null,
  created_at: new Date('2026-01-15T10:00:00Z'),
  updated_at: new Date('2026-01-15T10:00:00Z'),
};

describe('POST /api/v1/reports', () => {
  afterEach(() => jest.resetAllMocks());

  it('should create a report with valid payload', async () => {
    mockCreate.mockResolvedValue(sampleRow);

    const res = await request(app).post('/api/v1/reports').send({
      type: 'full_container',
      description: 'Container is overflowing on Main Street',
      latitude: 48.8566,
      longitude: 2.3522,
    });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('success');
    expect(res.body.data.id).toBe(sampleRow.id);
    expect(res.body.data.type).toBe('full_container');
    expect(res.body.data.createdBy).toBe('placeholder-user-id');
  });

  it('should return 400 for missing required fields', async () => {
    const res = await request(app).post('/api/v1/reports').send({ type: 'full_container' });

    expect(res.status).toBe(400);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toBe('Validation failed');
    expect(res.body.errors).toBeDefined();
  });

  it('should return 400 for invalid report type', async () => {
    const res = await request(app).post('/api/v1/reports').send({
      type: 'invalid_type',
      description: 'Some long enough description here',
      latitude: 48.8566,
      longitude: 2.3522,
    });

    expect(res.status).toBe(400);
    expect(res.body.status).toBe('error');
  });

  it('should return 400 for description too short', async () => {
    const res = await request(app).post('/api/v1/reports').send({
      type: 'full_container',
      description: 'short',
      latitude: 48.8566,
      longitude: 2.3522,
    });

    expect(res.status).toBe(400);
  });

  it('should return 400 for latitude out of range', async () => {
    const res = await request(app).post('/api/v1/reports').send({
      type: 'anomaly',
      description: 'A valid description that is long enough',
      latitude: 100,
      longitude: 2.3522,
    });

    expect(res.status).toBe(400);
  });
});

describe('GET /api/v1/reports/:id', () => {
  afterEach(() => jest.resetAllMocks());

  it('should return a report when found', async () => {
    mockFindById.mockResolvedValue(sampleRow);

    const res = await request(app).get(`/api/v1/reports/${sampleRow.id}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(res.body.data.id).toBe(sampleRow.id);
  });

  it('should return 404 when report not found', async () => {
    mockFindById.mockResolvedValue(null);

    const res = await request(app).get('/api/v1/reports/123e4567-e89b-12d3-a456-426614174000');

    expect(res.status).toBe(404);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toBe('Report not found');
  });

  it('should return 400 for invalid UUID param', async () => {
    const res = await request(app).get('/api/v1/reports/not-a-uuid');

    expect(res.status).toBe(400);
    expect(res.body.status).toBe('error');
  });
});

describe('GET /api/v1/reports', () => {
  afterEach(() => jest.resetAllMocks());

  it('should return paginated reports', async () => {
    mockFindMany.mockResolvedValue({ rows: [sampleRow], total: 1 });

    const res = await request(app).get('/api/v1/reports');

    expect(res.status).toBe(200);
    expect(res.body.data.items).toHaveLength(1);
    expect(res.body.data.total).toBe(1);
    expect(res.body.data.page).toBe(1);
  });

  it('should accept query filters', async () => {
    mockFindMany.mockResolvedValue({ rows: [], total: 0 });

    const res = await request(app).get('/api/v1/reports?type=anomaly&page=2&limit=10');

    expect(res.status).toBe(200);
    expect(mockFindMany).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2, limit: 10, type: 'anomaly' }),
    );
  });

  it('should return 400 for invalid limit value', async () => {
    const res = await request(app).get('/api/v1/reports?limit=999');

    expect(res.status).toBe(400);
  });
});
