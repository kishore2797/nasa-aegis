import { Router } from 'express';
import { getTargets, scanForTargets } from '../data/simulator.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(getTargets());
});

router.post('/scan', (req, res) => {
  const newTargets = scanForTargets();
  res.status(201).json({ message: 'Scan complete', targets: newTargets });
});

export default router;
