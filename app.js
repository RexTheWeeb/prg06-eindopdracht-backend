import express from 'express';
import mongoose from "mongoose";
import gameRouter from './routes/games.js';

const app = express();
const PORT = process.env.PORT || 8000;
const APPLICATION_URL = process.env.APPLICATION_URL || 'http://localhost';

try {
    await mongoose.connect("mongodb://127.0.0.1:27017/games");
    console.log("MongoDB connected");
} catch (e) {
    console.error("MongoDB connection failed:", e.message);
    process.exit(1); // Stop server if DB fails
}

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use((req, res, next) => {
    if (req.method === 'OPTIONS') return next();
    if (!req.accepts('json')) {
        return res.status(406).json({
            error: 'Not Acceptable. Accept header must include application/json'
        });
    }
    res.type('application/json');
    next();
});

app.get('/', (req, res) => {
    res.json({message: 'Welcome to the Game API'});
});

app.use('/games', gameRouter);

app.listen(PORT, () => {
    console.log(`Server running at ${APPLICATION_URL}:${PORT}`);
});
