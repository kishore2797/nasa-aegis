import { Router } from 'express';
import { getScienceData, getDownlinkPriorities, collectScienceData } from '../data/simulator.js';

const router = Router();

router.get('/data', (req, res) => {
  res.json(getScienceData());
});

router.get('/priorities', (req, res) => {
  res.json(getDownlinkPriorities());
});

router.post('/collect/:targetId', (req, res) => {
  const { targetId } = req.params;
  const result = collectScienceData(targetId);
  if (result.error) {
    return res.status(400).json(result);
  }
  res.status(201).json(result);
});

export default router;
