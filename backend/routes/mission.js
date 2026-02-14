import { Router } from 'express';
import { getMissionStatus, getMissionSummary, getDecisionLog, setRoverMode } from '../data/simulator.js';

const router = Router();

router.get('/status', (req, res) => {
  res.json(getMissionStatus());
});

router.get('/summary', (req, res) => {
  res.json(getMissionSummary());
});

router.get('/decisions', (req, res) => {
  res.json(getDecisionLog());
});

router.put('/mode', (req, res) => {
  const { mode } = req.body;
  const result = setRoverMode(mode);
  if (result.error) {
    return res.status(400).json(result);
  }
  res.json(result);
});

export default router;
