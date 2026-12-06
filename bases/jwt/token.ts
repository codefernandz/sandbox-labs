/**
 * jwt
 *
 * 1. Un token tiene 3 partes: header.payload.signature.
 * 2. Header y payload son BASE64, no cifrado: se leen sin clave.
 * 3. La firma (HMAC) garantiza que nadie cambió el payload.
 * 4. Si cambias un byte del payload, la firma no cuadra.
 */
import jwt from 'jsonwebtoken';

const SECRET = 'lab-secret-do-not-use-in-production';

const payload = {
  sub: '019a2f3c-0000-7000-8000-000000000001',
  email: 'luis@lab.dev',
  role: 'admin',
};

const token = jwt.sign(payload, SECRET, { expiresIn: '15m' });

console.log('TOKEN COMPLETO:');
console.log(token);
console.log();

// 1. Las tres partes
const [_headerPart, bodyPart, _signaturePart] = token.split('.') as [string, string, string];
console.log('Partes del token:', token.split('.').length);
console.log();

// 2. El payload SIN el secreto
// Cualquiera puede hacer esto: no hay secreto en decodificar.
const decodedPayload = JSON.parse(Buffer.from(bodyPart, 'base64url').toString());
console.log('PAYLOAD LEGIBLE (sin usar el secreto):');
console.log(decodedPayload);
console.log();

// 3. La firma SÍ necesita el secreto
const verified = jwt.verify(token, SECRET);
console.log('verify con el secreto correcto: OK');
console.log('Contenido:', verified);
console.log();

try {
  jwt.verify(token, 'any-other-secret');
} catch (error) {
  console.log('verify con un secreto equivocado:', (error as Error).message);
}
