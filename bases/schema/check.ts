/**
 * check.ts — ¿cuántas tablas hay en la BD?
 *
 * Sirve para ver que escribir el schema NO crea nada.
 */
import { pool } from './db.js';

const result = await pool.query(
  "select table_name from information_schema.tables where table_schema = 'public'",
);

console.log(
  'Tablas en sandbox_lab:',
  result.rows.length === 0 ? '(ninguna)' : result.rows.map((row) => row.table_name),
);

await pool.end();
