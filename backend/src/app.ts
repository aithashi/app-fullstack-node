import express, { Request, Response } from 'express';
import taskRoutes from './routes/taskRoute';
const app = express();

app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/tasks', taskRoutes);

export default app;