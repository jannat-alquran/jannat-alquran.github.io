/* اختبار دائم لنص القرآن والتشكيل — بيفشل لو أي حرف اتغيّر.
   ⚠️ **مهم: الاختبار ده بيثبت «الثبات» مش «الصحة».**
   يعني بيثبت إن الملف ما اتغيّرش من وقت ما اتاخد الأساس — ومش بيثبت إنه مطابق لأي نسخة معتمدة.
   لو المصدر الأصلي نفسه فيه غلطة، الاختبار ده هيفضل ناجح. إثبات الصحة محتاج مقارنة بمصدر مرجعي
   (شوف البند المؤجل في DEFERRED.md).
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

const SEAL = path.join(dir, 'quran-text.seal');
const LOG = path.join(dir, 'quran-text.updates.log');
const sealOf = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');

if (process.argv.includes('--update')) {
  const ri = process.argv.indexOf('--reason');
  const reason = ri > -1 ? String(process.argv[ri + 1] || '').trim() : '';
  if (!reason || reason.length < 10) {
    console.error('مرفوض: تحديث الأساس ممنوع من غير سبب موثّق.');
    console.error('اكتب: node tests/quran-text.test.mjs --update --reason "سبب التحديث ومصدر التحقق (١٠ أحرف على الأقل)"');
    process.exit(4);
  }
  fs.writeFileSync(BASE, JSON.stringify(now, null, 1));
  fs.writeFileSync(SEAL, sealOf(BASE));
  fs.appendFileSync(LOG, `${new Date().toISOString()}\t${now.total} آية\t${reason}\n`);
  console.log(`تم تحديث الأساس: ${now.total} آية في ${Object.keys(now.per).length} سورة`);
  console.log(`السبب المسجّل: ${reason}`);
  process.exit(0);
}

/* حماية الأساس: الاختبار يرفض يشتغل لو ملف الأساس اتغيّر من غير تحديث موثّق */
if (!fs.existsSync(SEAL)) {
  console.error('مفيش ختم للأساس (tests/quran-text.seal). الأساس مش موثّق — رفض التشغيل.');
  console.error('لو الأساس جديد ومقصود: node tests/quran-text.test.mjs --update --reason "…"');
  process.exit(2);
}
const sealNow = sealOf(BASE);
const sealSaved = fs.readFileSync(SEAL, 'utf8').trim();
if (sealNow !== sealSaved) {
  console.error('رفض التشغيل: ملف الأساس اتغيّر من غير تحديث موثّق.');
  console.error(`  الختم المحفوظ: ${sealSaved.slice(0, 16)}…`);
  console.error(`  الختم الحالي : ${sealNow.slice(0, 16)}…`);
  console.error('لو التغيير مقصود: node tests/quran-text.test.mjs --update --reason "…"');
  process.exit(3);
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
console.log('ملاحظة: النجاح ده يثبت الثبات (مفيش تغيير) — مش يثبت الصحة (مطابقة المرجع).');
