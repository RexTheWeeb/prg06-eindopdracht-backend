import mongoose from "mongoose";

const APPLICATION_URL = process.env.APPLICATION_URL || 'http://localhost';
const PORT = process.env.PORT || 8000;

const gameSchema = new mongoose.Schema(
    {
        title: String,
        made_by: String,
        genre: String,
        platform: String,
    },
    {
        toJSON: {
            virtuals: true,
            versionKey: false,
            transform: (doc, ret) => {
                ret._links = {
                    self: {
                        href: `${APPLICATION_URL}:${PORT}/games/${ret._id}`,
                    },
                    collection: {
                        href: `${APPLICATION_URL}:${PORT}/games`,
                    }
                };
                delete ret._id;
            },
        },
    }
);

const Game = mongoose.model('Game', gameSchema);
export default Game;
