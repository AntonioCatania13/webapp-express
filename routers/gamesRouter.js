import express from 'express'
import prisma from '../lib/prismaClient.js';
import { index } from '../controllers/routersController.js';

const games = express.Router();

//index g.
games.get('/', index);

//show s.
games.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    res.send(`gioco specifico id: ${id}`);
});

//store c.
games.post('/', (req, res) => {
    res.send('creazione di un nuovo gioco');
});

//update m.
games.patch('/:id', (req,res) => {
    const id = Number(req.params.id);
    res.send(`modifica di un gioco specifico id: ${id}`);
});

//destroy
games.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    res.send(`eliminazione di un specifico gioco id: ${id}`);
});

export default games;