/**
 * HttpError — un error que sabe qué devolver
 *
 * 1. Un `Error` normal no sabe qué código HTTP le corresponde.
 * 2. `HttpError` lleva el status (404, 401…) y el code interno.
 * 3. El handler comprueba `instanceof HttpError` → responde con SU status.
 * 4. Un `Error` normal → 500 genérico, y NUNCA el mensaje original
 *    (puede llevar SQL, rutas o stack: fuga de información).
 */

// 1. La clase: Error de negocio -> El que sabemos traducir a HTTP.
class HttpError extends Error {
  constructor(
    public readonly status: number, // HTTP: 404, 401, 409...
    public readonly code: string, // interno: 'NOT_FOUND', 'UNAUTHORIZED'...
    message: string, // lo que ve el usuario
    public readonly details?: unknown, // opcional: qué campo falló
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

// 2. El hanlder de bolsillo
type HttpResponse = { status: number; body: unknown };

function toHttpResponse(error: unknown): HttpResponse {
  // 2.a · Nuestro error de negocio: sabemos qué significa
  if (error instanceof HttpError) {
    return {
      status: error.status,
      body: {
        success: false,
        error: {
          code: error.status,
          message: error.message,
          ...(error.details === undefined ? {} : { details: error.details }),
        },
      },
    };
  }

  // 2.b · Cualquier otra cosa: 500 y mensaje genérico
  return {
    status: 500,
    body: {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno del servidor',
      },
    },
  };
}

// 3. Los 3 casos que hay que distinguir
const cases: Array<{ label: string; error: unknown }> = [
  {
    label: 'Error normal (bug sin controlar)',
    error: new Error('SELECT * FROM users WHERE email = $1'),
  },
  {
    label: 'HttpError 404',
    error: new HttpError(404, 'NOT_FOUND', 'Usuario no encontrado'),
  },
  {
    label: 'HttoError 409 con detalle',
    error: new HttpError(409, 'CONFLICT', 'Email duplicado', { field: 'email' }),
  },
];

for (const { label, error } of cases) {
  console.log('──', label);
  console.log(toHttpResponse(error));
  console.log();
}

// 4. La prueba de throw real
function findUserById(id: string) {
  if (id !== '1') throw new HttpError(404, 'NOT_FOUND', 'Usuario no encontrado');
  return { id, name: 'luis' };
}

try {
  findUserById('999');
} catch (error) {
  console.log('── Capturado en try/catch');
  console.log(toHttpResponse(error));
}
