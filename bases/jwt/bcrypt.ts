/**
 * bcrypt
 *
 * 1. El hash es irreversible: de él NO se saca la contraseña.
 * 2. Cada hash es distinto aunque la contraseña sea la misma (salt aleatorio).
 * 3. Se compara con compare(), NUNCA con ===.
 * 4. El cost define cuántas rondas: más cost = más lento = más seguro.
 *    Aquí se usa 12 (el del proyecto).
 */
import bcrypt from 'bcrypt';

const PASSWORD = 'my-secret-password';
const COST = 12;

async function main() {
  console.log('Contraseña:', PASSWORD);
  console.log();

  // 1. Dos hashes de la MISMA contraseña
  const hash1 = await bcrypt.hash(PASSWORD, COST);
  const hash2 = await bcrypt.hash(PASSWORD, COST);

  console.log('Hash 1:', hash1);
  console.log('Hash 2:', hash2);
  console.log('¿Son iguales?', hash1 === hash2); // false: el salt es distinto
  console.log('Longitud:', hash1.length); // 60
  console.log();

  // 2. Comparaciones
  console.log('compare(contraseña correcta)  →', await bcrypt.compare(PASSWORD, hash1)); // true
  console.log("compare('otra')               →", await bcrypt.compare('wrong-password', hash1)); // false
  console.log('contraseña === hash           →', PASSWORD === hash1); // false
  console.log();

  // 3. Lo que hay DENTRO del hash
  const parts = hash1.split('$');
  console.log('Partes del hash:', parts);
  console.log('  algoritmo:', parts[1]); // 2b = bcrypt
  console.log('  cost     :', parts[2]); // 12
  console.log('  salt     :', parts[3]?.slice(0, 22));
  console.log();

  // 4. Cuánto sube el cost, cuánto tarda
  console.log('Tiempo por cost (un solo hash):');
  for (const cost of [4, 8, 10, 12]) {
    const startTime = Date.now();
    await bcrypt.hash(PASSWORD, cost);
    console.log(`  cost ${cost}: ${Date.now() - startTime} ms`);
  }
}

main();
