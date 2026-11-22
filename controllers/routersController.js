import prisma from "../lib/prismaClient.js";
import validateId from "../utils/validateId.js";

export async function index(req, res) {

    const limit = req.query.limit;

    const game = await prisma.game.findMany({
        take: limit ? Number(limit) : undefined,
    });
    
    res.json(game);
}

export async function show(req, res) {
    const id = Number(req.params.id);
    const game = await validateId(res, prisma.game, id, 400, 404, 'invalid id game', 'game not faund')
    // const game = await prisma.game.findUnique({
    //     where: {
    //         id,
    //     }
    // });
    //console.log(validateId());
    
    res.json(game);
    console.log(game);
}

export async function store(req, res) {
    
}