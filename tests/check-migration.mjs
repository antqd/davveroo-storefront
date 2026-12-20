import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { cp } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
const root = process.cwd();
assert.match(root, /^\/tmp\/davveroo-qa-[a-zA-Z0-9]+$/);
const socket = path.join(root, 'mysql.sock');
const mysql = createRequire(path.join(root, 'package.json'))('mysql2/promise');
const dbName = 'rehearsal_' + randomBytes(6).toString('hex');
const conn = await mysql.createConnection({ socketPath: socket, user: 'root' });
const env = {
  ...process.env,
  DATABASE_URL: 'mysql://root@localhost/' + dbName + '?socket=' + socket,
  PRISMA_HIDE_UPDATE_MESSAGE: 'true',
  CHECKPOINT_DISABLE: '1',
};
function prismaWithSchema(schema, ...args) {
  return execFileSync(
    process.execPath,
    [path.resolve('node_modules/prisma/build/index.js'), ...args, '--schema', schema],
    { cwd: root, env, encoding: 'utf8', timeout: 45000 },
  );
}
const prisma = (...args) => prismaWithSchema('prisma/schema.prisma', ...args);
const checks = [];
const check = (condition, label) => {
  assert.ok(condition, label);
  checks.push(label);
  console.log('PASS', label);
};
try {
  assert.equal((await conn.query('SELECT @@socket AS path'))[0][0].path, socket);
  await conn.execute('CREATE DATABASE ' + dbName + ' CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
  await conn.changeUser({ database: dbName, user: 'root' });
  const query = async (sql) => (await conn.query(sql))[0];
  const validate = prisma('validate');
  check(validate.includes('valid'), 'Schema Prisma della patch');
  const previous = prisma('migrate', 'deploy');
  check(previous.includes('mark_storefront_demos'), 'Riproduzione migrazioni storefront precedenti');
  await query('CREATE TABLE businesses LIKE qa_navigation.businesses');
  await query("INSERT INTO businesses(name) VALUES ('Attività Prova')");
  await query(
    "INSERT INTO storefront_products(sku,name,description,category,price,stock,active,version) VALUES('T1','Computer','Descrizione','Informatica',12022,5,1,7),('T2','Radio','Descrizione','Audio',1200,1,0,9),('T3','Esempio','Esempio','Audio',100,1,1,0)",
  );
  await query('UPDATE storefront_products SET isDemo=1 WHERE id=3');
  await query("INSERT INTO storefront_variants(productId,sku,options,price,stock) VALUES(1,'T1-A','[]',14000,10)");
  await query("INSERT INTO storefront_images(productId,\x60key\x60,content) VALUES (2,UUID(),'DATI-TEST')");
  await query(
    'INSERT INTO storefront_settings(id,shippingPrice,countries,checkoutEnabled) VALUES(1,490,\'["IT"]\',1)',
  );
  await query(
    "INSERT INTO storefront_accounts(email,name,passwordHash) VALUES('storicotest@example.org','Cliente storico','fixture')",
  );
  await query(
    "INSERT INTO storefront_orders(id,status,amount,items,shippingPrice,countries,accountId) VALUES(UUID(),'paid',12512,'[]',490,'[\"IT\"]',1)",
  );
  const existing = 'SELECT id,sku,name,price,stock,active,version,isDemo FROM storefront_products ORDER BY id';
  const products = await query(existing);
  const related = async () =>
    Promise.all(
      [
        'storefront_images',
        'storefront_variants',
        'storefront_accounts',
        'storefront_orders',
        'storefront_categories',
      ].map((table) => query('SELECT * FROM ' + table + ' ORDER BY 1')),
    );
  const before = await related();
  const version = process.env.TEST_MIGRATION;
  const history = () => query('SELECT migration_name FROM _prisma_migrations WHERE finished_at IS NOT NULL ORDER BY migration_name');
  const existingMigrations = await history();
  await cp(path.join(root, 'prisma/schema.prisma'), path.join(root, 'release/schema.prisma'));
  await cp(path.join(root, 'pending'), path.join(root, 'release/migrations', version), { recursive: true });
  const result = prismaWithSchema('release/schema.prisma', 'migrate', 'deploy');
  check(result.includes(version), 'Applicazione migrazione con dati precedenti');
  assert.deepEqual(await history(), [...existingMigrations, { migration_name: version }]);
  check(result.includes('1 migration found'), 'Rilascio della sola migrazione annunci');
  assert.deepEqual(await query(existing), products);
  check(
    (
      await query(
        "SELECT COUNT(*) AS c FROM storefront_products WHERE sellerBusinessId IS NULL AND contactEmail=''",
      )
    )[0].c === 3,
    'Tutte le schede precedenti conservate, inclusi demo e bozze',
  );
  assert.deepEqual(await related(), before);
  check(
    (
      await query(
        "SELECT COUNT(*) AS c FROM storefront_orders JOIN storefront_accounts ON accountId=storefront_accounts.id WHERE status='paid'",
      )
    )[0].c === 1,
    'Storico, foto, varianti, account e categorie conservati',
  );
  check(
    (await query('SELECT checkoutEnabled FROM storefront_settings WHERE id=1'))[0].checkoutEnabled === 0,
    'Disattivazione pagamento nella configurazione preesistente',
  );
  await query(
    "INSERT INTO storefront_products(sku,name,description,category,price,stock,active,sellerBusinessId,contactEmail) VALUES('N1','Nuovo','Descrizione','Audio',100,1,true,1,'negozio@example.org')",
  );
  await assert.rejects(
    query('UPDATE storefront_products SET sellerBusinessId=76543 WHERE id=4'),
    (err) => err.code === 'ER_NO_REFERENCED_ROW_2',
  );
  check(
    (await query('SELECT COUNT(*) AS c FROM storefront_products WHERE sellerBusinessId=1'))[0].c === 1,
    'Vincolo tra annuncio e attività esistente',
  );
  await cp(path.join(root, 'pending'), path.join(root, 'prisma/migrations', version), { recursive: true });
  const again = prisma('migrate', 'deploy');
  check(again.includes('No pending migrations'), 'Seconda esecuzione senza migrazioni pendenti');
  console.log('Checked', checks.length, 'Passed', checks.length, 'Failed', 0);
} finally {
  await conn.end();
}
