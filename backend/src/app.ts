import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { config } from './config/index.js';
import { requestLogger } from './shared/middlewares/requestLogger.js';
import { notFoundHandler } from './shared/middlewares/notFoundHandler.js';
import { errorHandler } from './shared/middlewares/errorHandler.js';
import routes from './routes/index.js';

// Swagger/OpenAPI
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';

const app = express();

// Security
app.use(helmet());
app.use(cors({ origin: config.CORS_ORIGIN }));

// Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Logging
app.use(requestLogger);

// Documentation OpenAPI (Swagger)
const openApiPath = path.join(__dirname, '../docs/openapi.yaml');
const openApiSpec = YAML.load(openApiPath);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

// Routes
app.use(routes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
