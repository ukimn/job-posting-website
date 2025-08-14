import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = express();
app.use(express.json())

app.get("/users", async(_, res)=>{
    const getAllUsers = await prisma.user.findMany();

    res.json(getAllUsers);
})

app.listen(4000, () => {
    console.log("Welcome to Job Posting");
});