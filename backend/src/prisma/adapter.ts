import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

export function createAdapter() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is not set');
  const pool = new Pool({ connectionString, max: 5 });
  return new PrismaPg(pool);
}
