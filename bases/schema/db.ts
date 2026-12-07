/**
 * Conexión a la base de datos
 *
 * 1. Lee DATABASE_URL del .env (el de la raíz del sandbox).
 * 2. Crea un pool de conexiones pg.
 * 3. Exporta el cliente Drizzle (db) y el pool (para cerrar).
 *
 * En el proyecto real: apps/api/src/db/client.ts
 */
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('Falta DATABASE_URL en el .env del sandbox');
}

export const pool = new Pool({ connectionString });
export const db = drizzle(pool);
