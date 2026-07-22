import { PrismaClient } from '../generated/prisma';

// Instantiates a single connection client pointing to your custom build target
export const prisma = new PrismaClient();