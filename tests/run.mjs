// Run from the storefront checkout with Node 22 on Linux. Only a fresh MySQL
// instance in a private directory is used. No .env file is copied or loaded.
import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const tests = fileURLToPath(new URL('.', import.meta.url));
const backend = path.resolve(process.argv[2] || path.join(tests, '../../backend'));
const migration = '20261219160000_storefront_marketplace';
const suites = ['davveroopay', 'navigation', 'api', 'browsing', 'seller', 'accounts', 'resilience', 'keyboard', 'migration'];
const mysql = createRequire(path.join(backend, 'package.json'))('mysql2/promise');
createRequire(import.meta.url).resolve('playwright');

const root = mkdtempSync('/tmp/davveroo-qa-');
const local = (...parts) => path.join(root, ...parts);
const socket = local('mysql.sock');
const token = randomBytes(32).toString('hex');
const env = {
  PATH: process.env.PATH,
  HOME: process.env.HOME,
  LD_LIBRARY_PATH: process.env.LD_LIBRARY_PATH,
  NODE_PATH: process.env.NODE_PATH,
  CHROMIUM_EXECUTABLE_PATH: process.env.CHROMIUM_EXECUTABLE_PATH,
  PLAYWRIGHT_BROWSERS_PATH: process.env.PLAYWRIGHT_BROWSERS_PATH,
  CHECKPOINT_DISABLE: '1',
  PRISMA_HIDE_UPDATE_MESSAGE: 'true',
  PRISMA_GENERATE_SKIP_AUTOINSTALL: 'true',
  NODE_ENV: 'test',
  JWT_SECRET: randomBytes(32).toString('hex'),
  STOREFRONT_ADMIN_TOKEN: token,
  DAVVEROO_SHOP_SERVICE_TOKEN: token,
  TEST_MIGRATION: migration,
};
const commandOptions = { cwd: root, env, timeout: 90000, encoding: 'utf8' };
const mysqlArgs = [
  '--no-defaults',
  '--skip-networking',
  '--mysqlx=OFF',
  '--skip-log-bin',
  '--secure-file-priv=NULL',
  '--datadir=' + local('data'),
  '--socket=' + socket,
  '--pid-file=' + local('mysql.pid'),
  '--log-error=' + local('mysql.log'),
];
if (process.getuid() === 0) mysqlArgs.push('--user=root');

function prepareBackend() {
  const sources = [
    'package.json',
    'prisma/schema.prisma',
    'src/modules/storefront',
    'src/routes/businessPasswordRoutes.js',
    'src/routes/businessTokenRoutes.js',
    ...['auth', 'giftcardLinks', 'mailer', 'publicMailSafety', 'security', 'stripe'].map(
      (name) => 'src/lib/' + name + '.js',
    ),
    ...readdirSync(path.join(backend, 'prisma/migrations'))
      .filter((name) => name.includes('storefront'))
      .map((name) => 'prisma/migrations/' + name),
  ];
  const guard = 'src/lib/businessTokenChangeGuard.js';
  if (existsSync(path.join(backend, guard))) sources.push(guard);
  for (const source of sources) cpSync(path.join(backend, source), local(source), { recursive: true });
  if (!existsSync(local('prisma/migrations', migration))) {
    const patch = path.join(tests, '../backend/marketplace.patch');
    assert.ok(existsSync(patch), 'Aggiorna il backend alla versione con la migrazione ' + migration);
    execFileSync(
      'patch',
      ['--batch', '--fuzz=0', '-p1', '-i', patch],
      commandOptions,
    );
  }
  // The migration test starts from the previous schema and then applies this file.
  renameSync(local('prisma/migrations', migration), local('pending'));
  const schema = readFileSync(local('prisma/schema.prisma'), 'utf8');
  const provider = /provider\s*=\s*"prisma-client-js"/;
  assert.match(schema, provider);
  assert.doesNotMatch(schema, /^\s*output\s*=/m);
  writeFileSync(local('prisma/schema.prisma'), schema.replace(provider, '$&\n  output = "../generated/client"'));
  writeFileSync(
    local('src/lib/prisma.js'),
    'const { PrismaClient } = require("../../generated/client");\nmodule.exports = new PrismaClient();\n',
  );
  symlinkSync(path.join(backend, 'node_modules'), local('node_modules'), 'dir');
  // The token route imports @prisma/client directly. Always use the client
  // generated in the test directory, even when the host still runs the old API.
  mkdirSync(local('src/node_modules/@prisma'), { recursive: true });
  symlinkSync(local('generated/client'), local('src/node_modules/@prisma/client'), 'dir');
}

async function waitForMySQL(server) {
  for (let n = 0; n < 200 && server.exitCode === null; n++) {
    let connection;
    try {
      connection = await mysql.createConnection({ socketPath: socket, user: 'root' });
    } catch (error) {
      if (!['ENOENT', 'ECONNREFUSED'].includes(error.code)) throw error;
      await delay(100);
      continue;
    }
    const [[row]] = await connection.query('SELECT @@socket AS path, @@skip_networking AS isolated');
    assert.equal(row.path, socket);
    assert.ok(row.isolated);
    return connection;
  }
  throw new Error('Avvio del database isolato non riuscito.');
}

async function verify(connection) {
  const prisma = (...args) =>
    execFileSync(process.execPath, [local('node_modules/prisma/build/index.js'), ...args], commandOptions);
  let failed = false;
  let passed = 0;
  let total = 0;
  for (const name of suites) {
    console.log('\n--- ' + name + ' ---');
    // Each suite starts empty. Existing tables and external database URLs are never used.
    env.TEST_DATABASE = 'qa_' + name;
    env.DATABASE_URL = 'mysql://root@localhost/' + env.TEST_DATABASE + '?socket=' + socket;
    if (name !== 'migration') {
      await connection.query(
        'CREATE DATABASE ' + env.TEST_DATABASE + ' CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci',
      );
      if (name === suites[0]) prisma('generate');
      prisma('db', 'push', '--skip-generate');
    }
    const result = spawnSync(process.execPath, [path.join(tests, 'check-' + name + '.mjs')], {
      ...commandOptions,
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    if (result.error) throw result.error;
    console.log(result.stdout.trim());
    const summary = result.stdout.match(/^Checked (\d+) Passed (\d+) Failed (\d+)$/m);
    if (!summary || result.status !== 0 || Number(summary[3]) !== 0) failed = true;
    if (summary) {
      total += Number(summary[1]);
      passed += Number(summary[2]);
    }
  }
  console.log('\nVerifiche superate: ' + passed + '/' + total);
  if (failed) process.exitCode = 1;
}

let server;
let stopped;
let connection;
try {
  prepareBackend();
  execFileSync('mysqld', [...mysqlArgs, '--initialize-insecure'], commandOptions);
  server = spawn('mysqld', mysqlArgs, { cwd: root, env, stdio: 'inherit' });
  stopped = once(server, 'exit');
  connection = await waitForMySQL(server);
  await verify(connection);
} catch (error) {
  if (!connection && existsSync(local('mysql.log'))) {
    console.error(readFileSync(local('mysql.log'), 'utf8').trim().split('\n').slice(-5).join('\n'));
  }
  throw error;
} finally {
  connection?.destroy();
  if (server?.exitCode === null) server.kill('SIGTERM');
  await stopped;
  rmSync(root, { recursive: true, force: true });
}
