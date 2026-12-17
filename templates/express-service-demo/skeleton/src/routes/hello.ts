import { Router } from 'express';

export const helloRouter = Router();

helloRouter.get('/hello', (req, res) => {
  const name = typeof req.query.name === 'string' ? req.query.name : 'world';
  res.status(200).json({
    message: `Hello, ${name}!`,
    service: '${{ values.name }}',
  });
});
