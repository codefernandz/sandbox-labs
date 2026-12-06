# bases/ — un tema por carpeta

| Carpeta   | Tema                                   | Archivos | Estado |
| --------- | -------------------------------------- | -------- | ------ |
| `types/`  | El vocabulario del dominio             | 4        | ✅     |
| `jwt/`    | bcrypt · tokens · firma                | 3        | ✅     |
| `http/`   | express · errores · validación · capas | 0        | ⬜     |
| `schema/` | tablas · FK · consultas · seed         | 0        | ⬜     |

## Qué hay en cada tema cerrado

### ✅ `types/`

| Archivo    | Qué demuestra                                       |
| ---------- | --------------------------------------------------- |
| `role.ts`  | Unión literal: 3 valores exactos, no un string      |
| `user.ts`  | `User` y `PublicUser` con `Omit` (deriva, no copia) |
| `jwt.ts`   | `JwtPayload`: `sub`, `email`, `role`                |
| `index.ts` | Barrel: un punto de import                          |

### ✅ `jwt/`

| Archivo        | Qué demuestra                                       |
| -------------- | --------------------------------------------------- |
| `01-bcrypt.ts` | Salt ≠ cost · `compare` vs `===` · hash de 60 chars |
| `02-token.ts`  | 3 partes · payload legible sin secreto · firma      |
| `03-tamper.ts` | Cambiar el `role` → `invalid signature`             |

## Pendiente

| Tema      | Qué falta                                                       |
| --------- | --------------------------------------------------------------- |
| `http/`   | `HttpError` · `errorHandler` · Zod · capas                      |
| `schema/` | `pgTable` · FK · `generate`/`migrate` · consultas · CRUD · seed |
