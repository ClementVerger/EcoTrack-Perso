import { getHealthStatus } from '../../src/modules/health/health.service';

jest.mock('../../src/config/database', () => ({
  checkDatabaseConnection: jest.fn(),
}));

import { checkDatabaseConnection } from '../../src/config/database';

const mockedCheck = checkDatabaseConnection as jest.MockedFunction<typeof checkDatabaseConnection>;

describe('health.service', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('should return ok status when DB is connected', async () => {
    mockedCheck.mockResolvedValue(true);

    const result = await getHealthStatus();

    expect(result.status).toBe('ok');
    expect(result.database).toBe('connected');
    expect(result.uptime).toBeGreaterThanOrEqual(0);
    expect(result.timestamp).toBeDefined();
  });

  it('should return degraded status when DB is disconnected', async () => {
    mockedCheck.mockResolvedValue(false);

    const result = await getHealthStatus();

    expect(result.status).toBe('degraded');
    expect(result.database).toBe('disconnected');
  });
});
