import { PrismaClient } from "@prisma/client";

declare global {
    var prisma: PrismaClient | undefined;
}

const db =
    globalThis.prisma ??
    new PrismaClient({
        log: process.env.NODE_ENV === "development"
               ? ["query", "info", "warn", "error"]
               : ["error"],
    });

if (process.env.NODE_ENV !== "production") {
    globalThis.prisma = db;
}

export default db;


/*
This code creates one shared database connection object(the Prisma client) for whole app, and reuses it instead of making a new one every time code reloads.
Next.js use hot reloading: when you save a file, modules are re-run. If a file simply did new PrismaClient(), each reload could create another client with its own pool of database connections. Eventually the database says "too many connections."
*/