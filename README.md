# 🧪 Sandbox — laboratorios aislados

> Código de práctica **fuera del repo del proyecto**. Cada laboratorio vive solo y demuestra
> **un** concepto. Nada de aquí se despliega: es el sitio donde se rompen las cosas.

![Node.js](https://img.shields.io/badge/Node.js_24-3C873A?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript_6-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL_18-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)
![Express](https://img.shields.io/badge/Express_5-1E1E1E?style=for-the-badge&logo=express&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![bcrypt](https://img.shields.io/badge/bcrypt-4A90D9?style=for-the-badge&logo=letsencrypt&logoColor=white)
![Zod](https://img.shields.io/badge/Zod_4-3E67B1?style=for-the-badge&logo=zod&logoColor=white)

---

## 🗂️ Estructura

```text
sandbox/
├── index.ts               punto de entrada
│
├── bases/                 los temas, uno por carpeta
│   ├── types/             User · Role · PublicUser · JwtPayload
│   ├── jwt/               bcrypt · tokens · firma
│   ├── http/              express · capas · errores
│   └── schema/            tablas · FK · consultas · CRUD · seed
│
├── package.json           scripts y dependencias
├── tsconfig.json          strict + NodeNext (como apps/api)
├── .env.example           plantilla de variables
├── .gitignore
└── README.md
```

### Las reglas

| Regla                                                | Por qué                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------- |
| **Una carpeta = un tema** dentro de `bases/`         | Si todo cabe en una lista, no es una estructura                      |
| **Un archivo = un concepto**, terminado en `-lab.ts` | Se lee, se ejecuta y se borra sin arrastrar nada                     |
| **Sin helpers compartidos**                          | Cada lab lleva dentro lo que necesita; un helper esconde el concepto |
| **Cada lab se ejecuta solo**                         | `npx tsx bases/<tema>/<archivo>.ts`                                  |

---

## 🚀 Arranque

```bash
npm install
cp ../admin-dashboard/apps/api/.env .env      # solo si el lab toca la BD
npx tsx bases/<tema>/<archivo>.ts
```

| Comando             | Qué hace                             |
| ------------------- | ------------------------------------ |
| `npm run typecheck` | `tsc --noEmit` sobre todo el sandbox |
| `npm start`         | ejecuta `index.ts`                   |

---

## ✅ Criterio para dar un tema por aprendido

> **Lo escribes sin mirar y explicas cada decisión.**

Memorizar la sintaxis no cuenta: nivel 3 es _"sé qué necesito y sé dónde buscarlo"_.

---

## ⚠️ Requisitos

| Herramienta | Versión                    |
| ----------- | -------------------------- |
| Node.js     | 24+                        |
| PostgreSQL  | 18 (por `uuidv7()` nativo) |

---

## 📄 Licencia

MIT © Luis Fernandez ([@codefernandz](https://github.com/codefernandz))
