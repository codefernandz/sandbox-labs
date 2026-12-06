/**
 * Manipulación de tokens (tampering)
 *
 * 1. Cambiar el payload SIN re-firmar → verify() falla.
 * 2. Verificar con otro secreto → verify() falla.
 * 3. La firma no oculta el contenido: lo PROTEGE de cambios.
 * 4. Un token robado sigue siendo válido hasta que caduque.
 *    Por eso existen refresh tokens y blacklists en sistemas reales.
 */
import jwt from 'jsonwebtoken';

const SECRET = 'lab-secret-do-not-use-in-production';
const OTHER_SECRET = 'another-secret';

const validToken = jwt.sign(
  {
    sub: 'user-1',
    email: 'luis@lab.dev',
    role: 'viewer',
  },
  SECRET,
  { expiresIn: '15m' },
);

// 1. Leer el payload original
const [headerPart, payloadPart, signaturePart] = validToken.split('.') as [string, string, string];

type TokenPayload = {
  sub: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
};

const originalPayload = JSON.parse(
  Buffer.from(payloadPart, 'base64url').toString(),
) as TokenPayload;

console.log('Payload original:', originalPayload);
console.log();

// 2. Fabricar un payload FALSO (role: admin)
const forgedPayload: TokenPayload = { ...originalPayload, role: 'admin' };
const forgedBody = Buffer.from(JSON.stringify(forgedPayload)).toString('base64url');

// Token con payload falso pero con la firma Original
const temperedToken = `${headerPart}.${forgedBody}.${signaturePart}`;

console.log('Payload falsificado:', forgedPayload);
console.log();

// 3. verify() del token manipulado
try {
  jwt.verify(temperedToken, SECRET);
  console.log('ERROR: el token manipulado pasó la verificación');
} catch (error) {
  console.log('Token manipulado rechazado:', (error as Error).message);
}

// 4. verify() con el secreto equivocado
try {
  jwt.verify(temperedToken, OTHER_SECRET);
  console.log('ERROR: otro secreto validó el token');
} catch (error) {
  console.log('Secreto incorrecto:', (error as Error).message);
}

// 5. El token original sigue siendo válido
const verified = jwt.verify(validToken, SECRET);
console.log('Token original válido:', verified);
