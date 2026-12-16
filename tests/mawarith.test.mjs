/* اختبارات حاسبة المواريث — بتشغّل نفس الكود اللي في الموقع (index.html) من غير متصفح.
   التشغيل: node tests/mawarith.test.mjs
   المرجع: قانون المواريث المصري ٧٧ لسنة ١٩٤٣ (المواد ١٥ و٢٢)، والقرآن (النساء ١١ و١٢)، والسنة. */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const HTML = fs.readFileSync(path.join(dir, '..', 'index.html'), 'utf8');

function loadEngine() {
  const i = HTML.indexOf('window.irSolve=q');
  if (i < 0) throw new Error('مش لاقي حاسبة المواريث في index.html (window.irSolve=q)');
  const start = HTML.lastIndexOf('<script', i);
  const end = HTML.indexOf('</script>', i);
  const code = HTML.slice(HTML.indexOf('>', start) + 1, end);
  const sandbox = {
    window: {},
    document: { getElementById: () => null, querySelectorAll: () => [] },
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    console,
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  if (typeof sandbox.window.irSolve !== 'function') throw new Error('irSolve مش متاح');
  return sandbox.window.irSolve;
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function frac(v) {
  if (!v) return null;
  const g = gcd(v.n, v.d) || 1;
  return `${v.n / g}/${v.d / g}`;
}

/* كل حالة: الوارثون، المتوقع لكل وارث، والمرجع */
const CASES = [
  { name: 'بنت + أم', heirs: { d: 1, m: 1 }, expect: { d: '3/4', m: '1/4' },
    ref: 'البنت فرضها النصف (النساء ١١)، والأم السدس لوجود الفرع الوارث، والباقي يُرد عليهما بنسبة الفروض (الرد عند الجمهور)' },
  { name: 'بنت + ابن', heirs: { d: 1, s: 1 }, expect: { d: '1/3', s: '2/3' },
    ref: 'النساء ١١: «وَلِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ» — تعصيب' },
  { name: 'جد + أخ شقيق', heirs: { gf: 1, fb: 1 }, expect: { gf: '1/2', fb: '1/2' },
    ref: 'قانون ٧٧/١٩٤٣ م.٢٢: الجد يقاسم الإخوة كأخ إذا كانوا ذكورًا فقط' },
  { name: 'جد + ٣ إخوة أشقاء', heirs: { gf: 1, fb: 3 }, expect: { gf: '1/4', fb: '3/4' },
    ref: 'قانون ٧٧/١٩٤٣ م.٢٢: المقاسمة كأخ (٤ أسهم: سهم للجد و٣ للإخوة)' },
  { name: 'زوج + أخت شقيقة', heirs: { h: 1, fs: 1 }, expect: { h: '1/2', fs: '1/2' },
    ref: 'النساء ١٢: للزوج النصف، وللأخت الشقيقة النصف' },
  { name: 'بنت + أخت شقيقة', heirs: { d: 1, fs: 1 }, expect: { d: '1/2', fs: '1/2' },
    ref: 'حديث ابن مسعود (البخاري): «للابنة النصف، وللأخت ما بقي» — الأخوات عصبة مع البنات' },
  { name: 'زوج + أم + أخت شقيقة', heirs: { h: 1, m: 1, fs: 1 }, expect: { h: '3/8', m: '1/4', fs: '3/8' },
    ref: 'الزوج ١/٢ والأخت ١/٢ والأم ١/٣ (لا فرع وارث ولا جمع إخوة)، فأصلها ٦ وتعول إلى ٨ — قانون ٧٧/١٩٤٣ م.١٥' },
  { name: 'زوج + أبوان (العمرية)', heirs: { h: 1, f: 1, m: 1 }, expect: { h: '1/2', m: '1/6', f: '1/3' },
    ref: 'المسألة العمرية (عمر بن الخطاب، ووافقه الجمهور): للأم ثلث الباقي بعد الزوج' },
  { name: 'بنتان + أم', heirs: { d: 2, m: 1 }, expect: { d: '4/5', m: '1/5' },
    ref: 'النساء ١١: للبنتين الثلثان، وللأم السدس، والباقي رد بنسبة الفروض' },
  { name: 'زوجة + ابن', heirs: { w: 1, s: 1 }, expect: { w: '1/8', s: '7/8' },
    ref: 'النساء ١٢: للزوجة الثمن لوجود الفرع الوارث، والباقي للابن تعصيبًا' },
  { name: 'أم فقط', heirs: { m: 1 }, expect: { m: '1/1' },
    ref: 'الثلث فرضًا والباقي ردًّا (الجمهور)' },
  { name: 'أب + أم + بنت', heirs: { f: 1, m: 1, d: 1 }, expect: { d: '1/2', m: '1/6', f: '1/3' },
    ref: 'النساء ١١: للبنت النصف وللأم السدس، والباقي للأب تعصيبًا' },
  { name: 'زوج فقط', heirs: { h: 1 }, expect: { h: '1/2' }, note: /بيت المال|ذوي الأرحام/,
    ref: 'النساء ١٢: للزوج النصف، والباقي لا وارث له — الحاسبة لازم تنبّه مش تسيبه صامت' },
  { name: 'زوجة فقط', heirs: { w: 1 }, expect: { w: '1/4' }, note: /بيت المال|ذوي الأرحام/,
    ref: 'النساء ١٢: للزوجة الربع، والباقي لا وارث له' },
  { name: 'أب + أم + ابن', heirs: { f: 1, m: 1, s: 1 }, expect: { m: '1/6', f: '1/6', s: '2/3' },
    ref: 'النساء ١١: الأم السدس لوجود الفرع، والأب السدس، والباقي للابن تعصيبًا' },
  { name: 'بنتان بدون أبناء', heirs: { d: 2 }, expect: { d: '1/1' },
    ref: 'النساء ١١: للبنتين الثلثان، والباقي ردًّا عليهما' },
  { name: 'أخ شقيق + أخت شقيقة', heirs: { fb: 1, fs: 1 }, expect: { fb: '2/3', fs: '1/3' },
    ref: 'النساء ١٧٦: «وَلِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ»' },
  { name: 'ابن + أخ شقيق (حجب)', heirs: { s: 1, fb: 1 }, expect: { s: '1/1' },
    ref: 'الحجب: الابن يحجب الإخوة (قانون ٧٧/١٩٤٣ م.٢٣: المحجوب لا يرث)' },
  { name: 'أب + جد (حجب)', heirs: { f: 1, gf: 1 }, expect: { f: '1/1' },
    ref: 'الحجب: الأب يحجب الجد' },
  { name: 'أخ شقيق + أخ لأب (حجب)', heirs: { fb: 1, pb: 1 }, expect: { fb: '1/1' },
    ref: 'الحجب: الأخ الشقيق يحجب الأخ لأب' },
  { name: 'بنت + بنت ابن', heirs: { d: 1, gd: 1 }, expect: { d: '3/4', gd: '1/4' },
    ref: 'حديث «للابنة النصف ولابنة الابن السدس تكملة الثلثين»، والباقي ردًّا بنسبة الفروض' },
  { name: 'زوج + بنت + ابن', heirs: { h: 1, d: 1, s: 1 }, expect: { h: '1/4', d: '1/4', s: '1/2' },
    ref: 'النساء ١٢ (الزوج الربع مع الفرع) + النساء ١١ (للذكر مثل حظ الأنثيين)' },
  { name: 'أم + أخ شقيق واحد', heirs: { m: 1, fb: 1 }, expect: { m: '1/3', fb: '2/3' },
    ref: 'النساء ١١: الأم الثلث لعدم الفرع وعدم جمع الإخوة، والباقي للأخ تعصيبًا' },
  { name: 'أم + أخوين', heirs: { m: 1, fb: 2 }, expect: { m: '1/6', fb: '5/6' },
    ref: 'النساء ١١: الأم السدس مع جمع الإخوة' },
  { name: 'جد + أخت شقيقة', heirs: { gf: 1, fs: 1 }, expect: { gf: '1/1' },
    ref: 'قانون ٧٧/١٩٤٣ م.٢٢ الحالة الثانية: الباقي بعد الفروض تعصيبًا مع أخوات لم يعصبن بالذكور' },
  { name: 'جد + بنت + أخت شقيقة', heirs: { gf: 1, d: 1, fs: 1 }, expect: { d: '1/2', gf: '1/3', fs: '1/6' },
    ref: 'قانون ٧٧/١٩٤٣ م.٢٢ الحالة الأولى: الأخت عصبت بالفرع الوارث، فالجد يقاسمها كأخ (الباقي ١/٢ بينهما ٢:١)' },
  { name: 'جد + ١٠ إخوة أشقاء (ضمان السدس)', heirs: { gf: 1, fb: 10 }, expect: { gf: '1/6', fb: '5/6' },
    ref: 'قانون ٧٧/١٩٤٣ م.٢٢: إذا أنقصت المقاسمة الجد عن السدس أعتبر صاحب فرض بالسدس' },
  { name: 'جد + بنت + أخ شقيق', heirs: { gf: 1, d: 1, fb: 1 }, expect: { d: '1/2', gf: '1/4', fb: '1/4' },
    knownGap: true,
    ref: 'قانون ٧٧/١٩٤٣ م.٢٢ الحالة الأولى: المقاسمة مع ذكر (الباقي بعد فرض البنت بين الجد والأخ)' },
];

const solve = loadEngine();
let pass = 0;
const fails = [], gaps = [];
for (const c of CASES) {
  let r;
  const notes = [];
  try { r = solve(c.heirs, notes); } catch (e) { fails.push({ ...c, got: 'استثناء: ' + e.message }); continue; }
  if (r.unsupported) { (c.knownGap ? gaps : fails).push({ ...c, got: 'غير مدعومة: ' + r.unsupported }); continue; }
  const got = {};
  for (const [k, v] of Object.entries(r.shares || {})) got[k] = frac(v);
  const noteOk = c.note ? notes.some(n => c.note.test(n)) : true;
  const ok = noteOk && Object.keys(c.expect).length === Object.keys(got).length &&
    Object.entries(c.expect).every(([k, v]) => got[k] === v);
  if (ok) pass++;
  else fails.push({ ...c, got: Object.entries(got).map(([k, v]) => `${k}=${v}`).join(' ') || '(فاضي)' });
}

console.log(`اختبار المواريث: ${pass} نجحت، ${fails.length} فشلت، ${gaps.length} ثغرة معروفة — من ${CASES.length}`);
for (const f of fails) {
  console.log(`\nفشل: ${f.name}`);
  console.log(`  المتوقع: ${Object.entries(f.expect).map(([k, v]) => `${k}=${v}`).join(' ')}`);
  console.log(`  الناتج : ${f.got}`);
  console.log(`  المرجع : ${f.ref}`);
}
for (const g of gaps) {
  console.log(`\nثغرة معروفة (الحاسبة بتعتذر بدل ما تحسب غلط): ${g.name}`);
  console.log(`  المرجع : ${g.ref}`);
}
process.exit(fails.length ? 1 : 0);
