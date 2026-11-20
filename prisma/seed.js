import prisma from "../lib/prismaClient.js";

const categoriesNames = ["Astratti", "Per famiglie", "Party game", "Strategici", "Tematici", "Per bambini", "Cooperativi", "Deduzione"];

async function main() {
    
    const newCategories = await createCategories()
}

//create
async function createCategories() {
    const risultato = await Promise.all(
        categoriesNames.map((elemento) => {
            return prisma.category.create({
                data: {
                    name:elemento
                }
            })
        })
    );
    console.log(risultato)
    return risultato;
}

main().catch((e) => {
    console.log(e);
    process.exit(1);
}).finally(() => prisma.$disconnect());