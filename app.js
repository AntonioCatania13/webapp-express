import express from 'express' //imp. server come, dove
import gamesRouter from './routers/gamesRouter.js';
import notFound from './middldewares/notFound.js';
import errorHandler from './middldewares/errorHandler.js';

const app = express()
const port = process.env.APP_PORT;

//abilitazione p.
app.use(express.json());

//rotta
app.get('/', (req, res) => {
    res.send('start server');
});
app.use('/games', gamesRouter);


//gestori di errore
//app.use(notFound, errorHandler);
app.use(errorHandler);//sv.
app.use(notFound)//en.po.
//start server
app.listen(port, () => {
    console.log(`start server http://localhost:${port}`);
    
});
