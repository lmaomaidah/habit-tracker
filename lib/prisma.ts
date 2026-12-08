import { PrismaClient } from "@prisma/client"; // the tool that talks to our database

// keep one shared database connection (otherwise every code change in dev would open a new one)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }; // a place to store it that survives reloads

export const prisma = globalForPrisma.prisma ?? new PrismaClient(); // reuse the saved connection, or make a new one

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma; // in dev, save it for next time
