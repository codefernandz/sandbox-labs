import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './bases/schema/index.ts',
  out: './bases/schema/migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
