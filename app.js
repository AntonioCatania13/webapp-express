import express from 'express' //imp. server come, dove
import cors from 'cors'
import gameRouter from './routers/gameRouter.js';
import categoryRouter from './routers/categoryRouter.js'
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express()
const port = process.env.APP_PORT;

//abilitazione p.
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}))

//rotta
app.get('/', (req, res) => {
    res.send('start server');
});
app.use('/games', gameRouter);
app.use('/categories', categoryRouter);


//gestori di errore
//app.use(notFound, errorHandler);
app.use(errorHandler);//sv.
app.use(notFound)//en.po.
//start server
app.listen(port, () => {
    console.log(`start server http://localhost:${port}`);
    
});
