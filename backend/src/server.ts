import app from './app.js';
import { config } from './config/index.js';

app.listen(config.PORT, () => {
  console.info(`[EcoTrack] Server running on port ${config.PORT} (${config.NODE_ENV})`);
});
