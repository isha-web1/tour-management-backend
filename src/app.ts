import express, { Request, Response } from 'express';

const app = express()


app.get('/', (req : Request, res : Response) => {
    res.send('Tourister web application running!');
});

export default app;