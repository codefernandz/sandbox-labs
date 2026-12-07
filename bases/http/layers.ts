/**
 * Las 4 capas de punta a punta
 *
 * 1. routes      → "¿qué endpoint es?" (el mapa de URLs)
 * 2. controller  → traduce HTTP a una llamada del service
 * 3. service     → la DECISIÓN (reglas de negocio)
 * 4. repository  → el ACCESO a datos
 *
 * Cada capa solo conoce a la de abajo. El service NO sabe que existe HTTP.
 * Si mañana el array se cambia por PostgreSQL, SOLO se toca el repository.
 */

// ══════════════════════════════════════════════════════════════
// [4] repository — el único que guarda datos
// ══════════════════════════════════════════════════════════════
type UserRecord = { id: string; email: string; name: string; role: string };

class UserRepository {
  private users: UserRecord[] = [];
  private nextId = 1;

  findByEmail(email: string): UserRecord | undefined {
    return this.users.find((user) => user.email === email);
  }

  save(data: Omit<UserRecord, 'id'>): UserRecord {
    const record: UserRecord = { id: String(this.nextId++), ...data };
    this.users.push(record);
    return record;
  }

  count(): number {
    return this.users.length;
  }
}

// ══════════════════════════════════════════════════════════════
// [3] service — la DECISIÓN
// ══════════════════════════════════════════════════════════════
class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

type CreateUserData = { email: string; name: string; role: string };

class UserService {
  constructor(private readonly repository: UserRepository) {}

  create(data: CreateUserData): UserRecord {
    // Regla de negocio: el email no puede repetirse
    if (this.repository.findByEmail(data.email)) {
      throw new HttpError(409, 'CONLICT', 'Ya existe un usuario con ese email');
    }
    return this.repository.save(data);
  }
}

// ══════════════════════════════════════════════════════════════
// [2] controller — traduce HTTP ↔ service
// ══════════════════════════════════════════════════════════════
type FakeRequest = { body: unknown };
type FakeResponse = { status: number; body: unknown };

class UserController {
  constructor(private readonly service: UserService) {}

  create = (req: FakeRequest): FakeResponse => {
    // 1. Validar en el borde (aquí lo simplificamos)
    const body = req.body as CreateUserData;
    if (!body?.email || !body?.name || !body?.role) {
      return { status: 400, body: { error: { code: 'VALIDATION_ERROR' } } };
    }

    // 2. Llamar al service. Si lanza, el middleware lo traduce.
    const user = this.service.create(body);
    return { status: 201, body: { success: true, data: user } };
  };
}

// ══════════════════════════════════════════════════════════════
// [1] routes — el mapa de endpoints
// ══════════════════════════════════════════════════════════════
const repository = new UserRepository();
const service = new UserService(repository);
const constroller = new UserController(service);

function fakeRouter(method: string, path: string, req: FakeRequest): FakeResponse {
  if (method === 'POST' && path === '/users') {
    return constroller.create(req);
  }
  return { status: 404, body: { error: { code: 'NOT_:FOUND' } } };
}

// ══════════════════════════════════════════════════════════════
// La película
// ══════════════════════════════════════════════════════════════
console.log('1. POST /users con datos válidos');
console.log(
  fakeRouter('POST', '/users', { body: { email: 'a@b.com', name: 'Ana', role: 'admin' } }),
);
console.log();

console.log('2. POST /users con el MISMO email → el service lanza 409');
try {
  fakeRouter('POST', '/users', { body: { email: 'a@b.com', name: 'Otra', role: 'viewer' } });
} catch (error) {
  if (error instanceof HttpError) {
    console.log({ status: error.status, code: error.code, message: error.message });
  }
}
console.log();

console.log('3. POST /users con body incompleto → el controller devuelve 400');
console.log(fakeRouter('POST', '/users', { body: { email: 'x@y.com' } }));
console.log();

console.log('4. GET /nada → la ruta no existe');
console.log(fakeRouter('GET', '/nada', { body: {} }));
console.log();

console.log('5. Usuarios guardados:', repository.count());
