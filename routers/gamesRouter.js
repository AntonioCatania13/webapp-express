import express from 'express'
import prisma from '../lib/prismaClient.js';
import { destroy, index, show, store, update } from '../controllers/gameController.js';

const games = express.Router();

//index g.
games.get('/', index);

//show s.
games.get('/:id', show);

//store c.
games.post('/', store);

//update m.
games.patch('/:id', update);

//destroy
games.delete('/:id', destroy);

export default games;