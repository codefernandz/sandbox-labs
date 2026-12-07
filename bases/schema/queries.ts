/**
 * Consultas con Drizzle
 *
 * 1. select / where / join / orderBy
 * 2. .toSQL() muestra el SQL que genera cada consulta.
 * 3. El JOIN traduce role_id → role.name.
 */
import { eq } from 'drizzle-orm';
import { db, pool } from './db.js';
import { roles, users } from './schema.js';

// 1. Todos los usuarios
const allUsers = await db.select().from(users);
console.log('1. usuarios:', allUsers.length);
console.log();

// 2. Buscar por email
const found = await db.select().from(users).where(eq(users.email, 'admin@lab.dev')).limit(1);
console.log('2. por email:', found[0]?.name);
console.log();

// 3. El JOIN: usuario + nombre de su rol
const withRole = await db
  .select({
    email: users.email,
    name: users.name,
    role: roles.name,
  })
  .from(users)
  .innerJoin(roles, eq(users.roleId, roles.id));

console.log('3. con su rol:');
console.table(withRole);
console.log();

// 4. EL SQL que genera (sin ejecutarlo)
const query = db.select({ email: users.email }).from(users).where(eq(users.email, 'admin@lab.dev'));

console.log('4. SQL generado:');
console.log(query.toSQL().sql);
console.log('params:', query.toSQL().params);
console.log();

await pool.end();
