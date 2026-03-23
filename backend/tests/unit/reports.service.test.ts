import * as reportsService from '../../src/modules/reports/reports.service';
import { NotFoundError } from '../../src/shared/errors';

jest.mock('../../src/modules/reports/reports.repository', () => ({
  createReport: jest.fn(),
  findReportById: jest.fn(),
  findReports: jest.fn(),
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
  created_by: 'user-1',
  assigned_to: null,
  created_at: new Date('2026-01-15T10:00:00Z'),
  updated_at: new Date('2026-01-15T10:00:00Z'),
};

describe('reports.service', () => {
  afterEach(() => jest.resetAllMocks());

  describe('createReport', () => {
    it('should create a report and return output DTO', async () => {
      mockCreate.mockResolvedValue(sampleRow);

      const result = await reportsService.createReport(
        {
          type: 'full_container',
          description: 'Container is overflowing on Main Street',
          latitude: 48.8566,
          longitude: 2.3522,
        },
        'user-1',
      );

      expect(mockCreate).toHaveBeenCalledWith(
        {
          type: 'full_container',
          description: 'Container is overflowing on Main Street',
          latitude: 48.8566,
          longitude: 2.3522,
        },
        'user-1',
      );
      expect(result.id).toBe(sampleRow.id);
      expect(result.type).toBe('full_container');
      expect(result.status).toBe('pending');
      expect(result.createdBy).toBe('user-1');
      expect(result.imageUrl).toBeNull();
      expect(result.createdAt).toBe('2026-01-15T10:00:00.000Z');
    });
  });

  describe('getReportById', () => {
    it('should return report output when found', async () => {
      mockFindById.mockResolvedValue(sampleRow);

      const result = await reportsService.getReportById(sampleRow.id);

      expect(result.id).toBe(sampleRow.id);
      expect(result.description).toBe(sampleRow.description);
    });

    it('should throw NotFoundError when report does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(reportsService.getReportById('nonexistent-id')).rejects.toThrow(NotFoundError);
    });
  });

  describe('listReports', () => {
    it('should return paginated report outputs', async () => {
      mockFindMany.mockResolvedValue({ rows: [sampleRow], total: 1 });

      const result = await reportsService.listReports({ page: 1, limit: 20 });

      expect(result.items).toHaveLength(1);
      expect(result.total).toBe(1);
      expect(result.page).toBe(1);
      expect(result.limit).toBe(20);
      expect(result.totalPages).toBe(1);
      expect(result.items[0].id).toBe(sampleRow.id);
    });

    it('should compute correct totalPages', async () => {
      mockFindMany.mockResolvedValue({ rows: [], total: 45 });

      const result = await reportsService.listReports({ page: 1, limit: 20 });

      expect(result.totalPages).toBe(3);
    });
  });
});
