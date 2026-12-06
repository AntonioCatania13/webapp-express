import prisma from "../lib/prismaClient.js"

export async function index(req, res) {
    const categories = await prisma.category.findMany({
        orderBy: {
            name: "asc"
        }
    })

    res.json(categories);

}