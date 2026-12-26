import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRouter from './routes/health.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', healthRouter);

app.get('/', (req, res) => {
  res.send('P.K. Giri Labs API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
