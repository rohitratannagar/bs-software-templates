import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler } from './middleware/errorHandler';
import { httpLogger } from './middleware/requestLogger';
import { healthRouter } from './routes/health';
import { helloRouter } from './routes/hello';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(httpLogger);

  app.use(healthRouter);
  app.use('/api/v1', helloRouter);

  app.use(errorHandler);

  return app;
}
