import { faker, fakerAR } from "@faker-js/faker";
import prisma from "../lib/prismaClient.js";

async function main() {
    
    //clear
    await prisma.game.deleteMany();
    await prisma.category.deleteMany();   
    
    //create
    const categoriesNames = ["Astratti", "Per famiglie", "Party game", "Strategici", "Tematici", "Per bambini", "Cooperativi", "Deduzione"];
    //molt.
    await prisma.category.createMany({
        data: categoriesNames.map((name) => ({
            name,
        })),
    });
    //
    const categories = await prisma.category.findMany();
    console.log(categories)
    
    const gameNames = ["Catan", "Carcassonne", "Ticket to Ride", "Azul", "Dixit", "Codenames", "Pandemic", "Terraforming Mars", "7 Wonders", "Splendor", "Cluedo", "Dead of Winter", "Memoir '44", "Il Frutteto", "Santorini"]
    //my, feker
    await prisma.game.createMany({
        data: gameNames.map((name) => {
            const playersMin = faker.number.int({min: 1, max: 4});
            return {
                name,
                playersMin,
                playersMax: faker.number.int({min: playersMin, max: 10}),
                ageMin: faker.number.int({min: 3, max: 10}),
                time: faker.number.int({min: 30, multipleOf: 15, max: 240}),
                difficulty: faker.number.int({min: 1, max: 5}),
                description: faker.lorem.paragraph({min: 1, max: 3}),
                image: faker.image.urlPicsumPhotos(),
                categoryId: faker.helpers.arrayElement(categories).id
            }
        })
    })
    
    const games = await prisma.game.findMany();
    console.log(games)
}


main().catch((e) => {
    console.log(e);
    process.exit(1);
}).finally(() => prisma.$disconnect());