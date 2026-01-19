import express from "express";
import Game from "../models/Game.js";

const router = express.Router();

const APPLICATION_URL = process.env.APPLICATION_URL || 'http://localhost';
const PORT = process.env.PORT || 8000;

router.options('/', (req, res) => {
    res.set('Allow', 'GET,POST,OPTIONS');
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Origin, Content-Type, Accept');
    res.status(204).send();
});

/**
 * SEED DATABASE
 * POST /games/seed
 */
router.post('/seed', async (req, res) => {
    try {
        const amount = parseInt(req.body.amount, 10) || 10;

        await Game.deleteMany({});

        const games = [];
        for (let i = 0; i < amount; i++) {
            games.push({
                title: `Game ${i + 1}`,
                made_by: `Developer ${i + 1}`,
                genre: 'Action',
                platform: 'PC',
            });
        }

        await Game.insertMany(games);

        res.status(201).json({
            message: `Seeded ${amount} games`
        });
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

/**
 * GET ALL GAMES
 */
router.get('/', async (req, res) => {
    try {
        const games = await Game.find({});

        res.json({
            items: games,
            _links: {
                self: {
                    href: `${APPLICATION_URL}:${PORT}/games`,
                },
                collection: {
                    href: `${APPLICATION_URL}:${PORT}/games`,
                }
            }
        });
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

export default router;
