import { PrismaClient } from '@prisma/client'
import pg from 'pg'
const { Pool } = pg
import { PrismaPg } from '@prisma/adapter-pg'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Use direct PostgreSQL connection, not Prisma Accelerate
const connectionString = process.env.DATABASE_URL?.startsWith('prisma+') 
  ? 'postgresql://postgres:Joker0328@localhost:5432/car'
  : (process.env.DATABASE_URL || 'postgresql://postgres:Joker0328@localhost:5432/car')
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

