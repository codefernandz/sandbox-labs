/**
 * JwtPayload
 *
 * 1. Es lo que viaja DENTRO del token: sub (id), email, role.
 * 2. `sub` = subject: el estándar JWT para "de quién es este token".
 *    No es capricho: `sub` tiene significado en el RFC.
 * 3. NUNCA va passwordHash ni nada sensible: el payload es LEGIBLE
 *    (base64, no cifrado). Cualquiera que tenga el token lo lee.
 *
 * Consecuencia asumida: si el rol cambia en la BD, el token sigue
 * diciendo el rol viejo hasta que caduque (15 min) o el usuario
 * vuelva a hacer login. Se acepta porque un token que consulta la
 * BD en cada request deja de ser stateless (ADR-012).
 */
import type { Role } from './role.js';

export type JwtPayload = {
  sub: string;
  email: string;
  role: Role;
};
