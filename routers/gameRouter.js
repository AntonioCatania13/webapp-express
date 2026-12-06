import express from 'express'
import { destroy, index, show, store, update } from '../controllers/gameController.js';

const router = express.Router();

//index g.
router.get('/', index);

//show s.
router.get('/:id', show);

//store c.
router.post('/', store);

//update m.
router.patch('/:id', update);

//destroy
router.delete('/:id', destroy);

export default router;