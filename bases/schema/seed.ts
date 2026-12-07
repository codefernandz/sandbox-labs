/**
 * Seeder idempotente
 *
 * 1. Inserta roles y usuarios.
 * 2. `onConflictDoNothing` → ejecutarlo dos veces no duplica.
 * 3. La idempotencia real la da el UNIQUE de la tabla, no el código.
 */
import { db, pool } from './db.js';
import { roles, users } from './schema.js';

async function seed() {
  // 1. Roles
  await db
    .insert(roles)
    .values([{ name: 'admin' }, { name: 'managet' }, { name: 'viewer' }])
    .onConflictDoNothing();

  // 2. Leer el id del rol admin (el que usaremos)
  const allRoles = await db.select().from(roles);
  const adminRole = allRoles.find((role) => role.name === 'admin');

  if (!adminRole) {
    throw new Error('No existe el rol admin: ¿se insertó?');
  }

  // 3. Usuarios
  await db
    .insert(users)
    .values([
      { email: 'admin@lab.dev', name: 'Admin', roleId: adminRole.id },
      { email: 'viewer@lab.dev', name: 'Viewer', roleId: adminRole.id },
    ])
    .onConflictDoNothing();

  const allUsers = await db.select().from(users);
  console.log('roles:', allRoles.length, '| usuarios:', allUsers.length);

  await pool.end();
}

seed();
