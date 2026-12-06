import React from 'react';
import sand from './assets/sand.jpg';

const WA = 'https://wa.me/201097095194?text=' + encodeURIComponent('أريد حجز ميعاد في عيادة د. نهى عدلي');
const TEL = 'tel:+201097095194';
const PHONE = '01097095194';

const services = [
  'تشخيص وعلاج أمراض الجلد والشعر',
  'تشخيص وعلاج الفطريات',
  'علاج حب الشباب والبقع السوداء',
  'علاج تساقط الشعر',
  'التقشير الكيميائي',
  'إزالة الشعر',
];

const days = ['السبت', 'الاثنين', 'الأربعاء'];
const ar = (n: number) => String(n).replace(/[0-9]/g, (x) => '٠١٢٣٤٥٦٧٨٩'[+x]);

const DEMO_CHIP = false; /* flip to true to show the unofficial-demo chip */

/* reveal: one observer for the whole page, class toggles only */
function useReveal() {
  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.add('n-anim');
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* contents: the essay's own sections register themselves, the index lights the current one */
function useIndex(ids: string[]) {
  const [active, setActive] = React.useState(ids[0]);
  React.useEffect(() => {
    const secs = ids.map((id) => document.getElementById(id)).filter(Boolean) as Element[];
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids.join(',')]);
  return active;
}

const IDS = ['top', 'services', 'hours', 'visit'];

export function App() {
  useReveal();
  const active = useIndex(IDS);

  return (
    <div className="n" dir="rtl" lang="ar">
      <svg className="n-grain" aria-hidden="true">
        <filter id="nNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#nNoise)" opacity="0.1" />
      </svg>

      <a className="n-skip" href="#services">تخطَّ إلى الخدمات</a>

      <header className="n-mast">
        <span className="n-mark">ن</span>
        <div className="n-mast-t">
          <b>عيادة د. نهى عدلي</b>
          <span>الأمراض الجلدية والتجميل · الدقي</span>
        </div>
        <a className="n-mast-cta" href={WA} data-magnet>احجز على واتساب</a>
      </header>

      <main id="top">
        <section className="n-open">
          <p className="n-kicker" data-reveal>استشاري الأمراض الجلدية والتجميل</p>
          <h1 className="n-name" data-reveal>
            <span className="n-ln"><span>د. نهى عدلي</span></span>
          </h1>
          <p className="n-lead" data-reveal>
            عيادة واحدة في الدقي، وثلاثة أيام مواعيد في الأسبوع. الصفحة دي بتعرض الخدمات والمواعيد
            والعنوان وطريقة الحجز، من غير أي معلومة مش منشورة عن الطبيبة.
          </p>
          <div className="n-open-meta" data-reveal>
            <a className="n-btn" href={WA} data-magnet>احجز على واتساب</a>
            <a className="n-tel" href={TEL} dir="ltr">{PHONE}</a>
          </div>

          <ol className="n-index" data-reveal>
            {[
              ['services', 'الخدمات'],
              ['hours', 'المواعيد'],
              ['visit', 'العنوان'],
            ].map(([id, label], i) => (
              <li key={id} className={active === id ? 'on' : ''}>
                <a href={'#' + id}>
                  <span className="n-index-n">{ar(i + 1)}</span>
                  <span className="n-index-t">{label}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

                <figure className="n-band">
          <img src={sand} alt="" width={1600} height={1600} loading="lazy" decoding="async" />
          <svg className="n-band__plate n-pl--d" viewBox="0 0 1000 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label="رسم توضيحي لطبقات الجلد: البشرة والأدمة والطبقة الدهنية، مع شعرة وبصيلتها وغدة عرقية">
            <defs><clipPath id="n-epi"><path d="M26 64 C110 58 190 70 270 62 S430 56 500 66 S620 70 690 62 L690 104 C620 110 500 106 430 100 S270 110 190 100 S110 98 26 104 Z" /></clipPath></defs>
            <rect className="n-pl-frame" x="8" y="8" width="984" height="304" fill="none" />
            <path d="M26 64 C110 58 190 70 270 62 S430 56 500 66 S620 70 690 62 L690 104 C620 110 500 106 430 100 S270 110 190 100 S110 98 26 104 Z" fill="rgba(124,74,45,.20)" />
              <path d="M26 104 C110 98 190 110 270 102 S430 96 500 106 S620 110 690 102 L690 216 C560 206 380 212 260 220 S140 208 26 214 Z" fill="rgba(255,255,255,.34)" />
              <path d="M26 214 C140 208 260 220 380 212 S560 206 690 216 L690 296 L26 296 Z" fill="rgba(255,255,255,.17)" />
              <g className="n-pl-line" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <g clipPath="url(#n-epi)" className="n-pl-w03" opacity=".55"><path d="M30 64 l16 16" /><path d="M38 64 l16 16" /><path d="M46 64 l16 16" /><path d="M54 64 l16 16" /><path d="M62 64 l16 16" /><path d="M70 64 l16 16" /><path d="M78 64 l16 16" /><path d="M86 64 l16 16" /><path d="M94 64 l16 16" /><path d="M102 64 l16 16" /><path d="M110 64 l16 16" /><path d="M118 64 l16 16" /><path d="M126 64 l16 16" /><path d="M134 64 l16 16" /><path d="M142 64 l16 16" /><path d="M150 64 l16 16" /><path d="M158 64 l16 16" /><path d="M166 64 l16 16" /><path d="M174 64 l16 16" /><path d="M182 64 l16 16" /><path d="M190 64 l16 16" /><path d="M198 64 l16 16" /><path d="M206 64 l16 16" /><path d="M214 64 l16 16" /><path d="M222 64 l16 16" /><path d="M230 64 l16 16" /><path d="M238 64 l16 16" /><path d="M246 64 l16 16" /><path d="M254 64 l16 16" /><path d="M262 64 l16 16" /><path d="M270 64 l16 16" /><path d="M278 64 l16 16" /><path d="M286 64 l16 16" /><path d="M294 64 l16 16" /><path d="M302 64 l16 16" /><path d="M310 64 l16 16" /><path d="M318 64 l16 16" /><path d="M326 64 l16 16" /><path d="M334 64 l16 16" /><path d="M342 64 l16 16" /><path d="M350 64 l16 16" /><path d="M358 64 l16 16" /><path d="M366 64 l16 16" /><path d="M374 64 l16 16" /><path d="M382 64 l16 16" /><path d="M390 64 l16 16" /><path d="M398 64 l16 16" /><path d="M406 64 l16 16" /><path d="M414 64 l16 16" /><path d="M422 64 l16 16" /><path d="M430 64 l16 16" /><path d="M438 64 l16 16" /><path d="M446 64 l16 16" /><path d="M454 64 l16 16" /><path d="M462 64 l16 16" /><path d="M470 64 l16 16" /><path d="M478 64 l16 16" /><path d="M486 64 l16 16" /><path d="M494 64 l16 16" /><path d="M502 64 l16 16" /><path d="M510 64 l16 16" /><path d="M518 64 l16 16" /><path d="M526 64 l16 16" /><path d="M534 64 l16 16" /><path d="M542 64 l16 16" /><path d="M550 64 l16 16" /><path d="M558 64 l16 16" /><path d="M566 64 l16 16" /><path d="M574 64 l16 16" /><path d="M582 64 l16 16" /><path d="M590 64 l16 16" /><path d="M598 64 l16 16" /><path d="M606 64 l16 16" /><path d="M614 64 l16 16" /><path d="M622 64 l16 16" /><path d="M630 64 l16 16" /><path d="M638 64 l16 16" /><path d="M646 64 l16 16" /><path d="M654 64 l16 16" /><path d="M662 64 l16 16" /><path d="M670 64 l16 16" /><path d="M678 64 l16 16" /><path d="M686 64 l16 16" /><path d="M694 64 l16 16" /></g>
                <g className="n-pl-w03" opacity=".5"><path d="M60 128 q10 -6 20 0 t20 0" /><path d="M120 158 q10 -6 20 0 t20 0" /><path d="M190 132 q10 -6 20 0 t20 0" /><path d="M250 178 q10 -6 20 0 t20 0" /><path d="M320 150 q10 -6 20 0 t20 0" /><path d="M400 130 q10 -6 20 0 t20 0" /><path d="M470 172 q10 -6 20 0 t20 0" /><path d="M540 146 q10 -6 20 0 t20 0" /><path d="M610 166 q10 -6 20 0 t20 0" /><path d="M90 192 q10 -6 20 0 t20 0" /><path d="M210 200 q10 -6 20 0 t20 0" /><path d="M360 196 q10 -6 20 0 t20 0" /><path d="M500 198 q10 -6 20 0 t20 0" /><path d="M640 190 q10 -6 20 0 t20 0" /></g>
                <g className="n-pl-w1"><circle cx="60" cy="250" r="20" /><circle cx="120" cy="274" r="16" /><circle cx="190" cy="248" r="22" /><circle cx="268" cy="276" r="18" /><circle cx="340" cy="250" r="21" /><circle cx="420" cy="278" r="17" /><circle cx="492" cy="252" r="22" /><circle cx="570" cy="276" r="18" /><circle cx="646" cy="250" r="19" /></g>
                <path className="n-pl-w03" d="M40 236 C120 226 200 250 300 240 S470 232 560 244 S650 236 686 240" />
                <path className="n-pl-w03" d="M40 268 C130 258 210 280 310 268 S480 262 570 272 S660 266 686 270" opacity=".7" />
                <path className="n-pl-w2" d="M26 64 C110 58 190 70 270 62 S430 56 500 66 S620 70 690 62" />
                <path className="n-pl-w1" d="M26 104 C110 98 190 110 270 102 S430 96 500 106 S620 110 690 102" />
                <path className="n-pl-w1" d="M26 214 C140 208 260 220 380 212 S560 206 690 216" />
                <path className="n-pl-w1" d="M26 296 L690 296" />
                <path className="n-pl-w1" d="M298 22 C300 40 302 52 304 66 C306 88 308 118 311 142" />
                <path className="n-pl-w1" d="M311 140 C296 148 292 172 306 182 C320 192 336 180 336 164 C336 150 326 140 314 142 Z" />
                <path className="n-pl-w03" d="M318 138 C326 126 336 122 344 124 M344 124 C352 122 356 130 352 138 C348 146 338 148 332 142" />
                <circle className="n-pl-w03" cx="348" cy="132" r="9" />
                <path className="n-pl-w1" d="M520 66 L520 148" />
                <path className="n-pl-w03" d="M520 150 C506 152 504 166 516 170 C530 174 536 162 526 154 C516 146 502 154 504 168 C506 182 522 188 532 178" />
                <ellipse className="n-pl-w03" cx="520" cy="65" rx="6" ry="3" />
              </g>
            <g className="n-pl-lbl" direction="rtl">
              <path className="n-pl-w03" fill="none" d="M694 44 H780 M694 88 H780 M694 140 H780 M694 165 H780 M694 256 H780" />
              <g className="n-pl-dot"><circle cx="694" cy="44" r="3" /><circle cx="694" cy="88" r="3" /><circle cx="694" cy="140" r="3" /><circle cx="694" cy="165" r="3" /><circle cx="694" cy="256" r="3" /></g>
              <text x="975" y="51" textAnchor="start">شعرة وبصيلتها</text>
              <text x="975" y="95" textAnchor="start">البشرة</text>
              <text x="975" y="147" textAnchor="start">الأدمة</text>
              <text x="975" y="172" textAnchor="start">غدة عرقية</text>
              <text x="975" y="263" textAnchor="start">طبقة دهنية</text>
            </g>
          </svg>
          <svg className="n-band__plate n-pl--m" viewBox="0 0 720 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label="رسم توضيحي لطبقات الجلد: البشرة والأدمة والطبقة الدهنية، مع شعرة وبصيلتها وغدة عرقية">
            <defs><clipPath id="n-epi2"><path d="M26 64 C110 58 190 70 270 62 S430 56 500 66 S620 70 690 62 L690 104 C620 110 500 106 430 100 S270 110 190 100 S110 98 26 104 Z" /></clipPath></defs>
            <rect className="n-pl-frame" x="6" y="6" width="708" height="508" fill="none" />
            <g transform="translate(-19.6 -4) scale(1.06)"><path d="M26 64 C110 58 190 70 270 62 S430 56 500 66 S620 70 690 62 L690 104 C620 110 500 106 430 100 S270 110 190 100 S110 98 26 104 Z" fill="rgba(124,74,45,.20)" />
              <path d="M26 104 C110 98 190 110 270 102 S430 96 500 106 S620 110 690 102 L690 216 C560 206 380 212 260 220 S140 208 26 214 Z" fill="rgba(255,255,255,.34)" />
              <path d="M26 214 C140 208 260 220 380 212 S560 206 690 216 L690 296 L26 296 Z" fill="rgba(255,255,255,.17)" />
              <g className="n-pl-line" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <g clipPath="url(#n-epi2)" className="n-pl-w03" opacity=".55"><path d="M30 64 l16 16" /><path d="M38 64 l16 16" /><path d="M46 64 l16 16" /><path d="M54 64 l16 16" /><path d="M62 64 l16 16" /><path d="M70 64 l16 16" /><path d="M78 64 l16 16" /><path d="M86 64 l16 16" /><path d="M94 64 l16 16" /><path d="M102 64 l16 16" /><path d="M110 64 l16 16" /><path d="M118 64 l16 16" /><path d="M126 64 l16 16" /><path d="M134 64 l16 16" /><path d="M142 64 l16 16" /><path d="M150 64 l16 16" /><path d="M158 64 l16 16" /><path d="M166 64 l16 16" /><path d="M174 64 l16 16" /><path d="M182 64 l16 16" /><path d="M190 64 l16 16" /><path d="M198 64 l16 16" /><path d="M206 64 l16 16" /><path d="M214 64 l16 16" /><path d="M222 64 l16 16" /><path d="M230 64 l16 16" /><path d="M238 64 l16 16" /><path d="M246 64 l16 16" /><path d="M254 64 l16 16" /><path d="M262 64 l16 16" /><path d="M270 64 l16 16" /><path d="M278 64 l16 16" /><path d="M286 64 l16 16" /><path d="M294 64 l16 16" /><path d="M302 64 l16 16" /><path d="M310 64 l16 16" /><path d="M318 64 l16 16" /><path d="M326 64 l16 16" /><path d="M334 64 l16 16" /><path d="M342 64 l16 16" /><path d="M350 64 l16 16" /><path d="M358 64 l16 16" /><path d="M366 64 l16 16" /><path d="M374 64 l16 16" /><path d="M382 64 l16 16" /><path d="M390 64 l16 16" /><path d="M398 64 l16 16" /><path d="M406 64 l16 16" /><path d="M414 64 l16 16" /><path d="M422 64 l16 16" /><path d="M430 64 l16 16" /><path d="M438 64 l16 16" /><path d="M446 64 l16 16" /><path d="M454 64 l16 16" /><path d="M462 64 l16 16" /><path d="M470 64 l16 16" /><path d="M478 64 l16 16" /><path d="M486 64 l16 16" /><path d="M494 64 l16 16" /><path d="M502 64 l16 16" /><path d="M510 64 l16 16" /><path d="M518 64 l16 16" /><path d="M526 64 l16 16" /><path d="M534 64 l16 16" /><path d="M542 64 l16 16" /><path d="M550 64 l16 16" /><path d="M558 64 l16 16" /><path d="M566 64 l16 16" /><path d="M574 64 l16 16" /><path d="M582 64 l16 16" /><path d="M590 64 l16 16" /><path d="M598 64 l16 16" /><path d="M606 64 l16 16" /><path d="M614 64 l16 16" /><path d="M622 64 l16 16" /><path d="M630 64 l16 16" /><path d="M638 64 l16 16" /><path d="M646 64 l16 16" /><path d="M654 64 l16 16" /><path d="M662 64 l16 16" /><path d="M670 64 l16 16" /><path d="M678 64 l16 16" /><path d="M686 64 l16 16" /><path d="M694 64 l16 16" /></g>
                <g className="n-pl-w03" opacity=".5"><path d="M60 128 q10 -6 20 0 t20 0" /><path d="M120 158 q10 -6 20 0 t20 0" /><path d="M190 132 q10 -6 20 0 t20 0" /><path d="M250 178 q10 -6 20 0 t20 0" /><path d="M320 150 q10 -6 20 0 t20 0" /><path d="M400 130 q10 -6 20 0 t20 0" /><path d="M470 172 q10 -6 20 0 t20 0" /><path d="M540 146 q10 -6 20 0 t20 0" /><path d="M610 166 q10 -6 20 0 t20 0" /><path d="M90 192 q10 -6 20 0 t20 0" /><path d="M210 200 q10 -6 20 0 t20 0" /><path d="M360 196 q10 -6 20 0 t20 0" /><path d="M500 198 q10 -6 20 0 t20 0" /><path d="M640 190 q10 -6 20 0 t20 0" /></g>
                <g className="n-pl-w1"><circle cx="60" cy="250" r="20" /><circle cx="120" cy="274" r="16" /><circle cx="190" cy="248" r="22" /><circle cx="268" cy="276" r="18" /><circle cx="340" cy="250" r="21" /><circle cx="420" cy="278" r="17" /><circle cx="492" cy="252" r="22" /><circle cx="570" cy="276" r="18" /><circle cx="646" cy="250" r="19" /></g>
                <path className="n-pl-w03" d="M40 236 C120 226 200 250 300 240 S470 232 560 244 S650 236 686 240" />
                <path className="n-pl-w03" d="M40 268 C130 258 210 280 310 268 S480 262 570 272 S660 266 686 270" opacity=".7" />
                <path className="n-pl-w2" d="M26 64 C110 58 190 70 270 62 S430 56 500 66 S620 70 690 62" />
                <path className="n-pl-w1" d="M26 104 C110 98 190 110 270 102 S430 96 500 106 S620 110 690 102" />
                <path className="n-pl-w1" d="M26 214 C140 208 260 220 380 212 S560 206 690 216" />
                <path className="n-pl-w1" d="M26 296 L690 296" />
                <path className="n-pl-w1" d="M298 22 C300 40 302 52 304 66 C306 88 308 118 311 142" />
                <path className="n-pl-w1" d="M311 140 C296 148 292 172 306 182 C320 192 336 180 336 164 C336 150 326 140 314 142 Z" />
                <path className="n-pl-w03" d="M318 138 C326 126 336 122 344 124 M344 124 C352 122 356 130 352 138 C348 146 338 148 332 142" />
                <circle className="n-pl-w03" cx="348" cy="132" r="9" />
                <path className="n-pl-w1" d="M520 66 L520 148" />
                <path className="n-pl-w03" d="M520 150 C506 152 504 166 516 170 C530 174 536 162 526 154 C516 146 502 154 504 168 C506 182 522 188 532 178" />
                <ellipse className="n-pl-w03" cx="520" cy="65" rx="6" ry="3" />
              </g></g>
            <g className="n-pl-lbl n-pl-lbl--m" direction="rtl">
              <g className="n-pl-dot"><circle cx="704" cy="366" r="4" /><circle cx="704" cy="420" r="4" /><circle cx="704" cy="474" r="4" /><circle cx="364" cy="366" r="4" /><circle cx="364" cy="420" r="4" /></g>
              <text x="688" y="377" textAnchor="start">البشرة</text>
              <text x="688" y="431" textAnchor="start">الأدمة</text>
              <text x="688" y="485" textAnchor="start">طبقة دهنية</text>
              <text x="348" y="377" textAnchor="start">شعرة وبصيلتها</text>
              <text x="348" y="431" textAnchor="start">غدة عرقية</text>
            </g>
          </svg>
        </figure>
        <p className="n-cap">رسم توضيحي مبسّط لطبقات الجلد · الخلفية جص من ويكيميديا كومنز (CC0)</p>

        <section className="n-sec" id="services">
          <p className="n-label" data-reveal><span className="n-num">٠١</span>الخدمات</p>
          <h2 className="n-h2" data-reveal>
            <span className="n-ln"><span>الست خدمات اللي</span></span>
            <span className="n-ln"><span>منشورة على موقع العيادة</span></span>
          </h2>
          <p className="n-note" data-reveal>
            القائمة مرتّبة زي ما هي على الموقع القديم، من غير إضافات.
          </p>
          <ol className="n-list">
            {services.map((s, i) => (
              <li key={s} data-reveal>
                <span className="n-list-n">{ar(i + 1)}</span>
                <span className="n-list-t">{s}</span>
              </li>
            ))}
          </ol>
          <p className="n-quote" data-reveal>
            «أفضل وقت لتقشير الجلد فى الخريف»
            <span>ملاحظة منشورة على صفحة العيادة</span>
          </p>
        </section>

        <section className="n-sec" id="hours">
          <p className="n-label" data-reveal><span className="n-num">٠٢</span>المواعيد</p>
          <h2 className="n-h2" data-reveal>
            <span className="n-ln"><span>تلات أيام في الأسبوع،</span></span>
            <span className="n-ln"><span>مساءً</span></span>
          </h2>
          <dl className="n-hours">
            {days.map((d) => (
              <div key={d} data-reveal>
                <dt>{d}</dt>
                <dd>٧:٣٠ – ٨:٣٠ م</dd>
              </div>
            ))}
          </dl>
          <p className="n-note" data-reveal>
            المواعيد منقولة من صفحة العيادة. أكّد الميعاد على واتساب قبل ما تروح، لأن المواعيد بتتغير.
          </p>
        </section>

        <section className="n-sec n-visit" id="visit">
          <p className="n-label" data-reveal><span className="n-num">٠٣</span>العنوان</p>
          <h2 className="n-h2" data-reveal>
            <span className="n-ln"><span>٣ شارع المروة، متفرع</span></span>
            <span className="n-ln"><span>من السودان، الدقي</span></span>
          </h2>
          <p className="n-note" data-reveal>الدور الأول · العيادة في الدقي، الجيزة</p>
          <div className="n-contact" data-reveal>
            <a href={WA} data-magnet>واتساب</a>
            <a href={TEL} dir="ltr">{PHONE}</a>
            <a href="https://www.google.com/maps/search/?api=1&query=%D9%A3%20%D8%B4%D8%A7%D8%B1%D8%B9%20%D8%A7%D9%84%D9%85%D8%B1%D9%88%D8%A9%20%D8%A7%D9%84%D8%AF%D9%82%D9%8A%20%D8%A7%D9%84%D8%AC%D9%8A%D8%B2%D8%A9" target="_blank" rel="noreferrer">الخريطة</a>
          </div>
        </section>
      </main>

      <footer className="n-foot">
        {DEMO_CHIP && <span className="n-chip">عرض تصميم</span>}
        <p>
          هذا عرض تصميم غير رسمي، وليس الموقع الرسمي للعيادة. كل الخدمات والمواعيد والعنوان منقولة من
          صفحة العيادة القديمة. المؤهلات والأسعار مش منشورة على الموقع، عشان كده مش مكتوبة هنا.
        </p>
      </footer>
    </div>
  );
}
