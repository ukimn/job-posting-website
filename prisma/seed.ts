import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient();

async function seed() {
    await prisma.user.createMany({
        data: [
            {
                name: "Alice Smith",
                email: "alice@example.com",
                age: 28,
                isMarried: false,
                nationality: "American"
            },
            {
                name: "Bob Johnson",
                email: "bob@example.com",
                age: 34,
                isMarried: true,
                nationality: "Canadian"
            },
            {
                name: "Charlie Rose",
                email: "charlie@example.com",
                age: 30,
                isMarried: false,
                nationality: "British"
            },
            {
                name: "Diana Prince",
                email: "diana@example.com",
                age: 27,
                isMarried: false,
                nationality: "Amazonian"
            },
            {
                name: "Ethan Hunt",
                email: "ethan@example.com",
                age: 40,
                isMarried: true,
                nationality: "American"
            },
            {
                name: "Fiona Gallagher",
                email: "fiona@example.com",
                age: 25,
                isMarried: false,
                nationality: "Irish"
            },
            {
                name: "George Clooney",
                email: "george@example.com",
                age: 45,
                isMarried: true,
                nationality: "American"
            },
            {
                name: "Hannah Baker",
                email: "hannah@example.com",
                age: 22,
                isMarried: false,
                nationality: "Australian"
            },
            {
                name: "Ian Somerhalder",
                email: "ian@example.com",
                age: 36,
                isMarried: true,
                nationality: "Canadian"
            },
            {
                name: "Julia Roberts",
                email: "julia@example.com",
                age: 38,
                isMarried: true,
                nationality: "American"
            }
        ]
    });
}

seed().then(() => {
    prisma.$disconnect();
});