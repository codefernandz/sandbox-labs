/**
 * Validación con Zod
 *
 * 1. Valida en el BORDE: nada entra al servicio sin pasar por aquí.
 * 2. `parse` LANZA un ZodError; `safeParse` devuelve { success, data | error }.
 * 3. Un ZodError lleva `issues`: qué campo falló y por qué.
 * 4. Ese detalle SÍ se enseña: el usuario tiene que saber qué corregir.
 * 5. El tipo de entrada se deriva del esquema con z.infer.
 */
import z from 'zod';

// 1. Es esquema: una sola fuente de la verdad
const createUserSchema = z.object({
  email: z.email(),
  name: z.string().min(2, 'El nombre necesita al menos 2 letras'),
  role: z.enum(['admin', 'manager', 'viewer']),
});

type CreateUserInput = z.infer<typeof createUserSchema>;

// 2. Body válido
const validBody = { email: 'luis@lab.dev', name: 'Luis', role: 'viewer' };

const okResult = createUserSchema.safeParse(validBody);
console.log('Body válido → éxito:', okResult.success);

if (okResult.success) {
  console.log('Datos limpios:', okResult.data);
}
console.log();

// 3. Body inválido (3 errores a la vez)
const invalidBody = { email: 'no-es-un-email', name: 'L', role: 'superadmin' };

const failResult = createUserSchema.safeParse(invalidBody);
console.log('Body inválido → éxito:', failResult.success);

if (!failResult.success) {
  console.log('issues (qué falló):');
  for (const issue of failResult.error.issues) {
    console.log('  campo:', issue.path.join('.'), '→', issue.message);
  }
}
console.log();

// 4. EL tipo sale del esquema
const input: CreateUserInput = { email: 'a@b.com', name: 'Ana', role: 'admin' };
console.log('CreateUserInput derivado del esquema:', input);
console.log();

// 5. parse vs safeParse
try {
  createUserSchema.parse(invalidBody);
} catch (error) {
  if (error instanceof z.ZodError) {
    console.log('parse() lanzó un ZodError con', error.issues.length, 'problemas');
  }
}

const shortBody = { email: 'a@b.com', name: 'A', role: 'admin' };
const shortResult = createUserSchema.safeParse(shortBody);
if (!shortResult.success) {
  console.log('Problemas:', shortResult.error.issues.length);
}
