import prisma from "../lib/prismaClient.js";

export async function index(req, res) {

    const limit = req.query.limit;

    const game = await prisma.game.findMany({
        take: limit ? Number(limit) : undefined,
    });
    
    res.json(game);
}