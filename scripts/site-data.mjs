// npm run data: packs what was added in the local admin, to carry to a new server.
// Makes demo-data/site-backup.json for the setup page, and copies the photos to upload.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const php = process.env.PHP_BIN || (existsSync('C:/xampp/php/php.exe') ? 'C:/xampp/php/php.exe' : 'php');
const spark = (args, env = {}) => execFileSync(php, ['spark', 'app', ...args], { env: { ...process.env, ...env }, encoding: 'utf8' });
const temp = mkdtempSync(join(tmpdir(), 'site-data-'));
const backups = join(temp, 'backups');
spark(['backup'], { BACKUP_DIR: backups });
const from = join(backups, readdirSync(backups)[0]);
const data = JSON.parse(readFileSync(join(from, 'data.json'), 'utf8'));

// An older local database can hold columns that a new server does not create.
const empty = join(temp, 'empty.sqlite');
spark(['migrate'], { DATABASE_PATH: empty });
const columns = JSON.parse(execFileSync(php, ['-r',
  '$d=new PDO("sqlite:".$argv[1]);$o=[];foreach($d->query("select name from sqlite_master where type=\'table\'") as $t)foreach($d->query("pragma table_info(".$t[0].")") as $c)$o[$t[0]][]=$c["name"];echo json_encode($o);',
  empty], { encoding: 'utf8' }));
for (const [table, rows] of Object.entries(data.tables)) {
  data.tables[table] = rows.map((row) => Object.fromEntries(Object.entries(row).filter(([name]) => columns[table]?.includes(name))));
}

rmSync('demo-data', { recursive: true, force: true });
const photos = join('demo-data', 'api', 'v1', 'media', 'file');
mkdirSync(photos, { recursive: true });
writeFileSync(join('demo-data', 'site-backup.json'), JSON.stringify(data));
cpSync(join(from, 'uploads'), photos, { recursive: true });
// Also into the built website, so that uploading "release" carries the photos with it.
if (existsSync('release')) cpSync(join(from, 'uploads'), join('release', 'api', 'v1', 'media', 'file'), { recursive: true });
rmSync(temp, { recursive: true, force: true });
console.log(`Ready: demo-data/site-backup.json (${data.tables.blogs.length} blogs, ${data.tables.reviews.length} reviews), photos: ${readdirSync(photos).length} files`);
