import pino from 'pino';
import pinoHttp from 'pino-http';

export const logger = pino({
  name: '${{ values.name }}',
  level: process.env.LOG_LEVEL ?? 'info',
});

export const httpLogger = pinoHttp({
  logger,
  autoLogging: {
    ignore: req => req.url === '/health',
  },
});
