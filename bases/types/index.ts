/**
 * Barrel de tipos
 *
 * 1. Un punto de import para todo el dominio.
 * 2. Mover un archivo = tocar solo esta línea.
 * 3. El proyecto hace lo mismo en db/schema/index.ts.
 */
export type * from './jwt.js';
export type * from './role.js';
export type * from './user.js';
