/**
 * El plano ≠ la tabla
 *
 * 1. Este archivo NO crea nada en la base de datos.
 * 2. Es la descripción de cómo debe ser la tabla, en TypeScript.
 * 3. La tabla real aparece después de `drizzle-kit migrate`.
 * 4. Por eso dos tablas aquí = cero tablas en la BD.
 */

import { sql } from 'drizzle-orm';
import { pgTable, text, uuid } from 'drizzle-orm/pg-core';

// Roles
export const roles = pgTable('roles', {
  id: uuid('id')
    .primaryKey()
    .default(sql`uuidv7()`),
  name: text('name').notNull().unique(),
});

// Users: con FK a roles
export const users = pgTable('users', {
  id: uuid('id')
    .primaryKey()
    .default(sql`uuidv7()`),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  roleId: uuid('role_id')
    .notNull()
    .references(() => roles.id, { onDelete: 'restrict' }),
});
