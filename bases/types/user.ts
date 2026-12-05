/**
 * Omit
 *
 * 1. Crea un tipo a partir de otro, quitándole campos.
 * 2. Si añades un campo a User, PublicUser lo hereda solo.
 * 3. Una sola fuente de verdad: nunca dos listas que se desincronizan.
 *
 * Regla: el tipo que sale de la API no lleva secretos por construcción,
 *        no por acordarse de quitar el campo al responder.
 */
import type { Role } from './role.js';

export type User = {
  id: string;
  email: string;
  name: string;
  role: Role;
  passwordHash: string;
};

export type PublicUser = Omit<User, 'passwordHash'>;
