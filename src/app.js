import express from 'express';
import cookieParser from 'cookie-parser';

import usersRouter from './router/users.router.js';
import petsRouter from './router/pets.router.js';
import adoptionsRouter from './router/adoption.router.js';

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);

export default app;