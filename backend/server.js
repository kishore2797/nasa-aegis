import express from 'express';
import cors from 'cors';
import missionRoutes from './routes/mission.js';
import targetsRoutes from './routes/targets.js';
import scienceRoutes from './routes/science.js';
import { scanForTargets } from './data/simulator.js';

const app = express();

// Seed initial targets on startup
scanForTargets();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/mission', missionRoutes);
app.use('/api/targets', targetsRoutes);
app.use('/api/science', scienceRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'AEGIS Mission Control API', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🛸 AEGIS Mission Control API running at http://localhost:${PORT}`);
});
