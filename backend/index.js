import express from 'express';
import dotenv from 'dotenv';
import iterateRoutes from './routes/iterate.routes.js';
import cors from 'cors';

dotenv.config();
const app = express();
const baseURL = '/api/v1';
const corsOptions = {
    origin: '*',
    credentials: true,
}

app.use(cors(corsOptions));
app.use(express.json());

app.use(`${baseURL}/data`, iterateRoutes);

app.listen(process.env.PORT, () => 
    console.log(`Server is listening on port ${process.env.PORT}`),
);