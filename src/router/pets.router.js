import { Router } from 'express';
import { petsDao } from '../dao/mongo/index.js';

const router = Router();

router.get('/', async (req, res) => {
  const pets = await petsDao.getAll();
  res.json({ status: 'success', payload: pets });
});

router.get('/:pid', async (req, res) => {
  const pet = await petsDao.getById(req.params.pid);
  if (!pet) return res.status(404).json({ status: 'error', error: 'Pet not found' });
  res.json({ status: 'success', payload: pet });
});

export default router;
