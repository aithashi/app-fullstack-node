import express, { Request, Response } from 'express';
import cors from 'cors'
import taskRoutes from './routes/taskRoute';


const app = express();

app.use(express.json());
app.use(cors());


app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/tasks', taskRoutes);

export default app;