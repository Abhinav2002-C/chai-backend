import 'dotenv/config';
import express from 'express';
import { connectMongoDB } from './src/db/database.js';

const app = express();
const PORT = process.env.PORT ?? 8000;


connectMongoDB(process.env.MONGODB_URI).then(() =>
    console.log('MongoDB connected')
);

app.listen(PORT ,() =>console.log(`Server is running on  http://localhost:${PORT}`));
