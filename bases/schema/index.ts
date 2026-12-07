/**
 * Barrel del esquema
 *
 * 1. Drizzle lee ESTE archivo (drizzle.config.ts → schema: './bases/schema/index.ts').
 * 2. Sin estos exports, generate dice "0 tables".
 * 3. Añade aquí cada tabla nueva.
 */
export * from './schema.js';
