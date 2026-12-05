/**
 * Unión literal
 *
 * 1. No es `string`: son valores exactos ('admin' | 'manager' | 'viewer').
 * 2. El error salta en el editor, antes de ejecutar.
 * 3. NO valida en runtime ni en la BD: es solo un tipo.
 *    Lo que llega de fuera lo valida Zod en el borde.
 *
 * Regla: el tipo no crea reglas en la base de datos; solo protege el código.
 */

export type Role = 'admin' | 'manager' | 'viewer';
