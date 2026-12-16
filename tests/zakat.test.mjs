/* اختبارات حاسبة الزكاة — بتشغّل نفس كود الموقع من index.html من غير متصفح.
   التشغيل: node tests/zakat.test.mjs
   القاعدة المعتمدة في الموقع: النصاب ٨٥ جم ذهب أو ٥٩٥ جم فضة، ومقدار الزكاة ٢.٥٪ (ربع العشر)،
   ويُخصم الدين الحالّ، ولا زكاة قبل بلوغ النصاب. */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const HTML = fs.readFileSync(path.join(dir, '..', 'index.html'), 'utf8');

function loadZakat() {
  const i = HTML.indexOf('function zkCalc(){');
  if (i < 0) throw new Error('مش لاقي حاسبة الزكاة في index.html (zkCalc)');
  const start = HTML.lastIndexOf('<script', i);
  const end = HTML.indexOf('</script>', i);
  const code = HTML.slice(HTML.indexOf('>', start) + 1, end);
  const els = new Map();
  const mk = (id) => {
    if (!els.has(id)) els.set(id, { id, value: '', innerHTML: '', textContent: '', className: '', style: {}, dataset: {},
      addEventListener() {}, appendChild() {}, querySelectorAll: () => [], classList: { add() {}, remove() {}, toggle() {} } });
    return els.get(id);
  };
  const sandbox = {
    window: {}, console,
    document: { getElementById: mk, querySelectorAll: () => [], createElement: () => mk('tmp' + Math.random()), addEventListener() {}, body: { appendChild() {} } },
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    Intl, Math, Date, parseFloat, isFinite, String, JSON,
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  if (typeof sandbox.zkCalc !== 'function') throw new Error('zkCalc مش متاح');
  const calcFn = (values) => {
    for (const k of ['zk_cash','zk_gold','zk_silver','zk_inv','zk_recv','zk_debt','zk_pg','zk_ps','zk_metal','zk_hd','zk_hm','zk_hy']) mk(k).value = '';
    for (const [k, v] of Object.entries(values)) mk(k).value = String(v);
    mk('zkr').innerHTML = '';
    sandbox.zkCalc();
    const html = mk('zkr').innerHTML || '';
    const txt = html.replace(/<[^>]+>/g, ' ').replace(/<bdi>/g, '').replace(/\s+/g, ' ').trim();
    const amt = html.match(/الزكاة الواجبة:[^<]*<bdi><b>([\d.,]+)<\/b>/) ;
    const reached = /بلغ مالك النصاب/.test(html) && !/لم يبلغ مالك النصاب/.test(html);
    const below = /لم يبلغ مالك النصاب/.test(html);
    const noPrice = /أدخل سعر جرام/.test(html);
    return { amount: amt ? parseFloat(amt[1].replace(/,/g, '')) : null, reached, below, noPrice,
      hawlPending: /الحول لم يتم بعد/.test(txt), hawlDone: /تم الحول/.test(txt), text: txt.slice(0, 220) };
  };
  calcFn.hijriToGreg = sandbox.zkHijriToGreg;
  calcFn.hawlState = sandbox.zkHawlState;
  return calcFn;
}

const calc = loadZakat();
const GOLD = 4000, SILVER = 50;            // سعر الجرام
const NISAB_GOLD = 85 * GOLD;              // 340,000
const NISAB_SILVER = 595 * SILVER;         // 29,750

const CASES = [
  { name: 'أقل من النصاب (ذهب)', v: { zk_cash: 100000, zk_pg: GOLD, zk_metal: 'gold' },
    want: { below: true, amount: 0 }, ref: 'النصاب ٨٥ جم ذهب × ٤٠٠٠ = ٣٤٠٬٠٠٠ — لا زكاة قبل بلوغه' },
  { name: 'يساوي النصاب بالظبط (ذهب)', v: { zk_cash: NISAB_GOLD, zk_pg: GOLD, zk_metal: 'gold' },
    want: { reached: true, amount: NISAB_GOLD * 0.025 }, ref: 'بلوغ النصاب بالمساواة يُوجب الزكاة (٢.٥٪)' },
  { name: 'فوق النصاب (ذهب)', v: { zk_cash: 400000, zk_pg: GOLD, zk_metal: 'gold' },
    want: { reached: true, amount: 10000 }, ref: '٤٠٠٬٠٠٠ × ٢.٥٪ = ١٠٬٠٠٠' },
  { name: 'النصاب بالفضة (فوقه)', v: { zk_cash: 40000, zk_ps: SILVER, zk_metal: 'silver' },
    want: { reached: true, amount: 1000 }, ref: 'نصاب الفضة ٥٩٥ جم × ٥٠ = ٢٩٬٧٥٠' },
  { name: 'النصاب بالفضة (أقله بجنيه)', v: { zk_cash: 29749, zk_ps: SILVER, zk_metal: 'silver' },
    want: { below: true, amount: 0 }, ref: '٢٩٬٧٤٩ أقل من ٢٩٬٧٥٠ — لا زكاة' },
  { name: 'خصم الدين الحالّ', v: { zk_cash: 400000, zk_debt: 100000, zk_pg: GOLD, zk_metal: 'gold' },
    want: { below: true, amount: 0 }, ref: 'الدين الحالّ يُخصم: ٣٠٠٬٠٠٠ أقل من النصاب' },
  { name: 'جمع الأوعية بدون احتساب مرتين', v: { zk_cash: 100000, zk_inv: 100000, zk_gold: 140000, zk_pg: GOLD, zk_metal: 'gold' },
    want: { reached: true, amount: 8500 }, ref: '٣٤٠٬٠٠٠ بالظبط من ثلاثة أوعية — كل مبلغ مرة واحدة' },
  { name: 'أرقام عشرية', v: { zk_cash: 345678.9, zk_pg: GOLD, zk_metal: 'gold' },
    want: { reached: true, amount: 8641.97 }, ref: '٣٤٥٬٦٧٨٫٩ × ٢.٥٪ = ٨٬٦٤١٫٩٧ (تقريب لقرشين)' },
  { name: 'قيمة كبيرة', v: { zk_cash: 10000000, zk_pg: GOLD, zk_metal: 'gold' },
    want: { reached: true, amount: 250000 }, ref: '١٠٬٠٠٠٬٠٠٠ × ٢.٥٪ = ٢٥٠٬٠٠٠' },
  { name: 'من غير سعر جرام', v: { zk_cash: 1000000, zk_pg: '', zk_metal: 'gold' },
    want: { noPrice: true, amount: null }, ref: 'من غير سعر الجرام النصاب مجهول — الحاسبة لازم تطلب السعر مش تحسب' },
];

let pass = 0;
const fails = [];
for (const c of CASES) {
  let got;
  try { got = calc(c.v); } catch (e) { fails.push({ ...c, got: 'استثناء: ' + e.message }); continue; }
  const ok = Object.entries(c.want).every(([k, v]) => {
    if (k === 'amount') return v === null ? got.amount === null : Math.abs((got.amount ?? -1) - v) < 0.011;
    return got[k] === v;
  });
  if (ok) pass++; else fails.push({ ...c, got: JSON.stringify(got).slice(0, 170) });
}

/* ===== الحول (سنة هجرية) ===== */
const hawlFails = [];
let hawlPass = 0;
const check = (name, cond, got, ref) => { if (cond) hawlPass++; else hawlFails.push({ name, got, ref }); };

// (١) تحويل هجري → ميلادي: مرتكز خارجي — ١ رمضان ١٤٤٧ = ١٨ فبراير ٢٠٢٦ (إعلان الديوان الملكي السعودي)
const anchor = calc.hijriToGreg(1, 9, 1447);
check('تحويل ١ رمضان ١٤٤٧', !!anchor && anchor.toISOString().slice(0, 10) === '2026-02-18',
  anchor ? anchor.toISOString().slice(0, 10) : 'null',
  'https://www.spa.gov.sa/en/N2516805 — بداية رمضان ١٤٤٧ = ١٨ فبراير ٢٠٢٦');

const st1 = calc.hawlState({ d: 1, m: 9, y: 1447 }, new Date(2026, 1, 18));   // أول يوم
check('الحول لسه ما تمّش', st1.set && st1.valid && st1.done === false && st1.days > 300,
  JSON.stringify({ done: st1.done, days: st1.days }), 'من أول يوم الحول: باقي حوالي سنة هجرية (٣٥٤ يوم)');

const endDate = calc.hijriToGreg(1, 9, 1448);
const st2 = calc.hawlState({ d: 1, m: 9, y: 1447 }, endDate);
check('الحول تم بالظبط', st2.done === true && st2.days === 0, JSON.stringify({ done: st2.done, days: st2.days }),
  'يوم تمام الحول نفسه: الزكاة واجبة');

const st3 = calc.hawlState({ d: 1, m: 9, y: 1447 }, new Date(endDate.getTime() + 30 * 86400000));
check('الحول عدّى', st3.done === true && st3.days < 0, JSON.stringify({ done: st3.done, days: st3.days }),
  'بعد تمام الحول بشهر: واجبة');

const st4 = calc.hawlState(null, new Date());
check('بدون تاريخ بداية', st4.set === false, JSON.stringify(st4), 'من غير تاريخ: الحاسبة ترجع للتحذير العام');

// (٢) الواجهة: ما تدّيش رقم زكاة قبل تمام الحول
const pending = calc({ zk_cash: 400000, zk_pg: GOLD, zk_metal: 'gold', zk_hd: 1, zk_hm: 9, zk_hy: 1448 });
check('حول لم يتم → مفيش رقم زكاة', pending.amount === null && pending.hawlPending === true,
  JSON.stringify({ amount: pending.amount, pending: pending.hawlPending }), 'المبلغ يظهر، والزكاة «—» لحد تمام الحول');

const doneCase = calc({ zk_cash: 400000, zk_pg: GOLD, zk_metal: 'gold', zk_hd: 1, zk_hm: 9, zk_hy: 1446 });
check('حول تم → الرقم يظهر', doneCase.amount === 10000 && doneCase.hawlDone === true,
  JSON.stringify({ amount: doneCase.amount, done: doneCase.hawlDone }), 'بعد تمام الحول: ٢.٥٪ عادي');

const noDate = calc({ zk_cash: 400000, zk_pg: GOLD, zk_metal: 'gold' });
check('من غير تاريخ: السلوك القديم', noDate.amount === 10000 && !noDate.hawlPending && !noDate.hawlDone,
  JSON.stringify({ amount: noDate.amount }), 'من غير تاريخ بداية: تحذير عام بس، من غير إجبار');

console.log(`\nاختبار الحول: ${hawlPass}/${hawlPass + hawlFails.length} نجحت`);
for (const f of hawlFails) {
  console.log(`\nفشل: ${f.name}`);
  console.log(`  الناتج : ${f.got}`);
  console.log(`  المرجع : ${f.ref}`);
}

/* شرط الحول: الحاسبة مش بتتابع الحول — ده مكتوب في نص الصفحة، والاختبار بيتأكد إن التحذير موجود */
const hawlText = /لا تجب الزكاة إلا إذا حال الحول/.test(HTML);

console.log(`اختبار الزكاة: ${pass}/${CASES.length} نجحت`);
for (const f of fails) {
  console.log(`\nفشل: ${f.name}`);
  console.log(`  المتوقع: ${JSON.stringify(f.want)}`);
  console.log(`  الناتج : ${f.got}`);
  console.log(`  المرجع : ${f.ref}`);
}
console.log(`\nالحول: الحاسبة مش بتسأل عنه (بتفترض إن المال حالّ عليه الحول). التحذير المكتوب في الصفحة: ${hawlText ? 'موجود ✅' : 'ناقص ❌'}`);
process.exit(fails.length || hawlFails.length || !hawlText ? 1 : 0);
