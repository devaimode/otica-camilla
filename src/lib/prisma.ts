import { PrismaClient } from "@prisma/client";

// Evita a criação de múltiplas instâncias do Prisma Client durante o HMR (Hot Module Replacement)
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
