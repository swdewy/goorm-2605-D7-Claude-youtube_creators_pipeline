import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import scriptsRouter from './routes/scripts';
import ideasRouter from './routes/ideas';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/scripts', scriptsRouter);
app.use('/api/ideas', ideasRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
