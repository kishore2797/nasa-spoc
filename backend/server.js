import express from 'express';
import cors from 'cors';
import spocRoutes from './routes/spoc.js';
import { classify } from './data/spoc.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/spoc', spocRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'SPOC API' }));

classify('IMG-init');

app.listen(process.env.PORT || 3007, () => console.log('🌍 SPOC API :3007'));
