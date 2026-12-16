/* اختبار دائم لنص القرآن والتشكيل — بيفشل لو أي حرف اتغيّر.
   التشغيل: node tests/quran-text.test.mjs
   الأساس: tests/quran-text.baseline.json (بصمة لكل سورة + عدد الآيات).
   لو التحديث مقصود ومتحقَّق منه من مصدر مرجعي: node tests/quran-text.test.mjs --update */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const TXT = path.join(dir, '..', 'quran-uthmani.txt');
const BASE = path.join(dir, 'quran-text.baseline.json');

function parse(file) {
  const out = new Map();
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  for (const line of lines) {
    if (!line.trim()) continue;
    const parts = line.split('|');
    if (parts.length < 3) continue;
    const s = +parts[0], a = +parts[1], text = parts.slice(2).join('|');
    if (!out.has(s)) out.set(s, []);
    out.get(s)[a] = text;
  }
  return out;
}

function digest(surahs) {
  const per = {};
  let total = 0;
  for (const [s, ayahs] of [...surahs.entries()].sort((a, b) => a[0] - b[0])) {
    const joined = ayahs.map((t, i) => `${i}|${t}`).join('\n');
    per[s] = { count: ayahs.length - 1, sha256: crypto.createHash('sha256').update(joined, 'utf8').digest('hex') };
    total += ayahs.length - 1;
  }
  return { total, per };
}

const surahs = parse(TXT);
const now = digest(surahs);

if (process.argv.includes('--update')) {
  fs.writeFileSync(BASE, JSON.stringify(now, null, 1));
  console.log(`تم تحديث الأساس: ${now.total} آية في ${Object.keys(now.per).length} سورة`);
  process.exit(0);
}

if (!fs.existsSync(BASE)) {
  console.error('مفيش أساس محفوظ. شغّل: node tests/quran-text.test.mjs --update بعد التحقق من المصدر.');
  process.exit(2);
}

const base = JSON.parse(fs.readFileSync(BASE, 'utf8'));
const problems = [];
if (now.total !== base.total) problems.push(`عدد الآيات اتغيّر: ${base.total} → ${now.total}`);
for (const s of Object.keys(base.per)) {
  const a = base.per[s], b = now.per[s];
  if (!b) { problems.push(`سورة ${s} اختفت`); continue; }
  if (a.count !== b.count) problems.push(`سورة ${s}: عدد الآيات ${a.count} → ${b.count}`);
  if (a.sha256 !== b.sha256) problems.push(`سورة ${s}: نص/تشكيل اتغيّر (${a.sha256.slice(0,8)} → ${b.sha256.slice(0,8)})`);
}
for (const s of Object.keys(now.per)) if (!base.per[s]) problems.push(`سورة ${s} زيادة`);

if (problems.length) {
  console.error('فشل اختبار نص القرآن:');
  problems.forEach(p => console.error('  - ' + p));
  process.exit(1);
}
console.log(`نجح: ${now.total} آية في ${Object.keys(now.per).length} سورة، البصمات مطابقة للأساس.`);
