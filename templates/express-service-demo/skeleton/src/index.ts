import { createApp } from './app';
import { logger } from './middleware/requestLogger';

const port = Number(process.env.PORT ?? '${{ values.port }}');

const app = createApp();

app.listen(port, () => {
  logger.info({ port, service: '${{ values.name }}' }, 'service listening');
});
