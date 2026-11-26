import prisma from "../lib/prismaClient.js";
import checkInteger from "../utils/checkInteger.js";
import sendError from "../utils/sendError.js";
import validateId from "../utils/validateId.js";
import validateString from "../utils/validateString.js";

export async function index(req, res) {

    const limit = req.query.limit;

    const game = await prisma.game.findMany({
        take: limit ? Number(limit) : undefined,
    });
    
    res.json(game);
}

export async function show(req, res) {
    const id = Number(req.params.id);
    const game = await validateId(res, prisma.game, id, 400, 404, 'invalid game id', 'game not found')
    // const game = await prisma.game.findUnique({
    //     where: {
    //         id,
    //     }
    // });
    //console.log(validateId());
    
    res.json(game);
}

export async function store(req, res) {
    //destruturazione
    const {name, playersMin, playersMax, ageMin, time, description, image, difficulty, categoryId} = req.body;
    //vali.param.ogge.
    if (!validateString(res, name, 400, 'Name must be a text, max 50 characters', 50)) return;
    if (description !== undefined && !validateString(res, description, 400, 'Description must be a text')) return;
    if (image !== undefined && !validateString(res, image, 400, 'Invalid image URL (must start with http: or https:)', 255, true)) return;
    if (!checkInteger(res, playersMin, 400, 'playersMin must be an integer')) return;
    if (!checkInteger(res, playersMax, 400, 'playersMax must be an integer')) return;
    if (playersMax < playersMin) return sendError(res, 400, 'playersMax must be greater than or equal to playersMin');
    if (!checkInteger(res, ageMin, 400, 'ageMin must be an integer')) return;
    if (!checkInteger(res, time, 400, 'time must be an integer')) return;
    if (!checkInteger(res, difficulty, 400, 'difficulty must be an integer between 1 and 5', 1, 5)) return;

    //vali.id
    const category = await validateId(res, prisma.category, categoryId, 400, 404, 'categoryId must be an integer', 'category not found');
    if (!category) return;
    
    //create
    const game = await prisma.game.create({
        data: {
            name: name.trim(), playersMin, playersMax, ageMin, time, description, image, difficulty, categoryId
        }
    });
    res.status(201).json(game);
}

export async function update(req, res) {

    const id = Number(req.params.id);
    if (!validateId(res, prisma.game, id, 400, 404, 'invalid game id', 'game not found'));
    

    // destruturazione oggeto
    const {name, playersMin, playersMax, ageMin, time, description, image, difficulty, categoryId} = req.body;

    //vali, param, ogge.
    if (!validateString(res, name, 400, 'Name must be a text 50 characters', 50)) return;
    if (description !== undefined && !validateString(res, description, 400, 'Description must be a text')) return;
    if (image !== undefined && !validateString(res, image, 400, 'Invalid image URL (must start with http: or https:)', 255, true)) return;
    if (!checkInteger(res, playersMin, 400, 'playersMin must be an integer')) return;
    if (!checkInteger(res, playersMax, 400, 'playersMax must be an integer')) return;
    if (playersMin > playersMax) return sendError(res, 400, 'playersMax must be greater than or equal to playersMin');
    if (!checkInteger(res, ageMin, 400, 'ageMin must be an integer')) return;
    if (!checkInteger(res, time, 400, 'time must be an integer')) return;
    if (!checkInteger(res, difficulty, 400, 'difficulty must be an integer between 1 and 5', 1, 5)) return;

    //vali.id
    const category = await validateId(res, prisma.category, categoryId, 400, 404, 'categoryId must be an integer', 'category not found');
    if (!category) return;

    //modify
    const game = await prisma.game.update({
        where: {
            id,
        },
        data: {
            name: name.trim(), playersMin, playersMax, ageMin, time, description, image, difficulty, categoryId
        }
    });
    res.json(game);
}

export async function destroy(req, res) {
    const id = Number(req.params.id);

    const existing = await validateId(res, prisma.game, id, 400, 404, 'invalid game id', 'game not found');
    if (!existing) return;

   await prisma.game.delete({
    where: {
        id,
    }
   });
   res.sendStatus(204)
}