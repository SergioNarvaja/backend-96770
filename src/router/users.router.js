import { Router } from 'express';
import { usersDao } from '../dao/mongo/index.js';

const router = Router();

router.get('/', async (req, res) => {
  const users = await usersDao.getAll();
  res.json({ status: 'success', payload: users });
});

router.get('/:uid', async (req, res) => {
  const user = await usersDao.getById(req.params.uid);
  if (!user) return res.status(404).json({ status: 'error', error: 'User not found' });
  res.json({ status: 'success', payload: user });
});

export default router;
