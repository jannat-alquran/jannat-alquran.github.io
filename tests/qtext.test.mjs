/* اختبار سلامة تقسيم نص المصحف (qtext/):
   كل سورة في ملف مستقل، ومجموع الملفات لازم يساوي quran-uthmani.txt سطرًا بسطر.
   الهدف: تسريع التحميل على النت البطيء من غير أي تغيير في النص. */
import fs from 'fs';
import path from 'path';
import assert from 'assert';
const root = path.dirname(new URL(import.meta.url).pathname).replace(/\/tests$/, '');
const norm = t => t.split(/\r?\n/).filter(l => l && l[0] !== '#');
const corpus = norm(fs.readFileSync(path.join(root, 'quran-uthmani.txt'), 'utf8'));
let rebuilt = [];
for (let s = 1; s <= 114; s++) {
  const f = path.join(root, 'qtext', 's' + s + '.txt');
  assert.ok(fs.existsSync(f), 'ملف السورة ' + s + ' ناقص');
  const lines = norm(fs.readFileSync(f, 'utf8'));
  assert.ok(lines.length > 0, 'السورة ' + s + ' فاضية');
  for (const ln of lines) {
    const p = ln.split('|');
    assert.strictEqual(p.length, 3, 'سطر مش على صيغة سورة|آية|نص: ' + ln.slice(0, 20));
    assert.strictEqual(+p[0], s, 'سطر في ملف السورة ' + s + ' بينسب لسورة ' + p[0]);
  }
  rebuilt = rebuilt.concat(lines);
}
assert.strictEqual(rebuilt.length, 6236, 'عدد الآيات ' + rebuilt.length + ' بدل 6236');
assert.deepStrictEqual(rebuilt, corpus, 'المحتوى مش مطابق للمصحف الأصلي');
console.log('qtext: 114 ملف · 6236 آية · مطابق حرفيًا لـ quran-uthmani.txt');
