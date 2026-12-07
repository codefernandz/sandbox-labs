# bases/ — un tema por carpeta

> **Los archivos no llevan número.** El orden de lectura lo da este README, no el nombre.
> Cada carpeta es un tema; cada archivo, un concepto.

| Carpeta   | Tema                                   | Archivos | Estado |
| --------- | -------------------------------------- | -------- | ------ |
| `types/`  | El vocabulario del dominio             | 4        | ✅     |
| `jwt/`    | bcrypt · tokens · firma                | 3        | ✅     |
| `http/`   | express · errores · validación · capas | 3        | ✅     |
| `schema/` | tablas · FK · consultas · seed         | 0        | ⬜     |

## Qué hay en cada tema cerrado

### ✅ `types/`

| Archivo    | Qué demuestra                                       |
| ---------- | --------------------------------------------------- |
| `role.ts`  | Unión literal: 3 valores exactos, no un string      |
| `user.ts`  | `User` y `PublicUser` con `Omit` (deriva, no copia) |
| `jwt.ts`   | `JwtPayload`: `sub`, `email`, `role`                |
| `index.ts` | Barrel: un punto de import                          |

**Orden de lectura:** `role` → `user` → `jwt` → `index`.

### ✅ `jwt/`

| Archivo     | Qué demuestra                                       |
| ----------- | --------------------------------------------------- |
| `bcrypt.ts` | Salt ≠ cost · `compare` vs `===` · hash de 60 chars |
| `token.ts`  | 3 partes · payload legible sin secreto · firma      |
| `tamper.ts` | Cambiar el `role` → `invalid signature`             |

**Orden de lectura:** `bcrypt` → `token` → `tamper`.

### ✅ `http/`

| Archivo         | Qué demuestra                                                                       |
| --------------- | ----------------------------------------------------------------------------------- |
| `errors.ts`     | `HttpError` + handler · específico antes que genérico · el 500 no enseña el mensaje |
| `validation.ts` | Zod · unión discriminada · `issues` por regla · `z.infer`                           |
| `layers.ts`     | route → controller → service → repository · quién lanza y quién traduce             |

**Orden de lectura:** `errors` → `validation` → `layers`.

## Pendiente

| Tema      | Qué falta                                                       |
| --------- | --------------------------------------------------------------- |
| `schema/` | `pgTable` · FK · `generate`/`migrate` · consultas · CRUD · seed |
