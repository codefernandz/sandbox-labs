# bases/ — un tema por carpeta

> **Los archivos no llevan número.** El orden de lectura lo da este README, no el nombre.
> Cada carpeta es un tema; cada archivo, un concepto.

| Carpeta   | Tema                                         | Archivos | Estado |
| --------- | -------------------------------------------- | -------- | ------ |
| `types/`  | El vocabulario del dominio                   | 4        | ✅     |
| `jwt/`    | bcrypt · tokens · firma                      | 3        | ✅     |
| `http/`   | express · errores · validación · capas       | 3        | ✅     |
| `schema/` | tablas · FK · migraciones · seed · consultas | 6        | ✅     |

**Repaso completo: 4 de 4 temas cerrados.**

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

### ✅ `schema/`

| Archivo      | Qué demuestra                                  |
| ------------ | ---------------------------------------------- |
| `schema.ts`  | `pgTable` · la FK · `onDelete: 'restrict'`     |
| `db.ts`      | La conexión: pool de `pg` + cliente Drizzle    |
| `index.ts`   | El barrel que Drizzle lee (sin él: "0 tables") |
| `check.ts`   | El comprobador: ¿cuántas tablas hay?           |
| `seed.ts`    | Idempotencia con `onConflictDoNothing`         |
| `queries.ts` | `select` · `where` · `join` · `toSQL()`        |

**Orden de lectura:** `schema` → `db` → `index` → `check` → `seed` → `queries`.

## Migraciones

```text
0000_*.sql    las 2 tablas + FK (no action por defecto)
0001_*.sql    cambia la FK a restrict (DROP + ADD)
```
