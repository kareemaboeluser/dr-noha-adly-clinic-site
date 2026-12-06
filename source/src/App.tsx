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
          <svg className="n-band__plate" viewBox="0 0 1000 340" preserveAspectRatio="xMidYMid meet" role="img" aria-label="رسم توضيحي لطبقات الجلد: البشرة والأدمة والطبقة الدهنية، مع بصيلة شعر وغدة عرقية">
            <defs>
              <clipPath id="n-epi"><path d="M40 80 C120 70 200 88 280 78 S440 68 520 80 S660 88 720 78 L720 118 C660 126 520 108 440 112 C360 116 200 126 40 118 Z" /></clipPath>
            </defs>
            <g className="n-pl-fill">
              <path d="M40 80 C120 70 200 88 280 78 S440 68 520 80 S660 88 720 78 L720 118 C660 126 580 120 520 120 S360 108 280 118 S120 126 40 118 Z" fill="rgba(124,74,45,.30)" />
              <path d="M40 118 C120 126 200 110 280 118 S440 108 520 120 S660 126 720 118 L720 224 C620 212 560 230 420 222 S160 214 40 222 Z" fill="rgba(255,255,255,.30)" />
              <path d="M40 222 C160 214 300 230 420 222 S620 212 720 224 L720 316 L40 316 Z" fill="rgba(255,255,255,.16)" />
            </g>
            <g className="n-pl-line" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path className="n-pl-w2" d="M40 80 C120 70 200 88 280 78 S440 68 520 80 S660 88 720 78" />
              <path className="n-pl-w1" d="M40 118 C120 110 200 126 280 118 S440 108 520 120 S660 126 720 118" />
              <path className="n-pl-w1" d="M40 222 C160 214 300 230 420 222 S620 212 720 224" />
              <path className="n-pl-w1" d="M40 316 L720 316" />
              <g className="n-pl-w05" clipPath="url(#n-epi)"><path d="M52 60 V140" /><path d="M65 60 V140" /><path d="M78 60 V140" /><path d="M91 60 V140" /><path d="M104 60 V140" /><path d="M117 60 V140" /><path d="M130 60 V140" /><path d="M143 60 V140" /><path d="M156 60 V140" /><path d="M169 60 V140" /><path d="M182 60 V140" /><path d="M195 60 V140" /><path d="M208 60 V140" /><path d="M221 60 V140" /><path d="M234 60 V140" /><path d="M247 60 V140" /><path d="M260 60 V140" /><path d="M273 60 V140" /><path d="M286 60 V140" /><path d="M299 60 V140" /><path d="M312 60 V140" /><path d="M325 60 V140" /><path d="M338 60 V140" /><path d="M351 60 V140" /><path d="M364 60 V140" /><path d="M377 60 V140" /><path d="M390 60 V140" /><path d="M403 60 V140" /><path d="M416 60 V140" /><path d="M429 60 V140" /><path d="M442 60 V140" /><path d="M455 60 V140" /><path d="M468 60 V140" /><path d="M481 60 V140" /><path d="M494 60 V140" /><path d="M507 60 V140" /><path d="M520 60 V140" /><path d="M533 60 V140" /><path d="M546 60 V140" /><path d="M559 60 V140" /><path d="M572 60 V140" /><path d="M585 60 V140" /><path d="M598 60 V140" /><path d="M611 60 V140" /><path d="M624 60 V140" /><path d="M637 60 V140" /><path d="M650 60 V140" /><path d="M663 60 V140" /><path d="M676 60 V140" /><path d="M689 60 V140" /><path d="M702 60 V140" /><path d="M715 60 V140" /></g>
              <g className="n-pl-w05"><path d="M70 150 q14 -9 28 0 t28 0" /><path d="M150 176 q14 -9 28 0 t28 0" /><path d="M250 152 q14 -9 28 0 t28 0" /><path d="M330 190 q14 -9 28 0 t28 0" /><path d="M470 150 q14 -9 28 0 t28 0" /><path d="M540 184 q14 -9 28 0 t28 0" /><path d="M640 160 q14 -9 28 0 t28 0" /><path d="M110 204 q14 -9 28 0 t28 0" /><path d="M380 206 q14 -9 28 0 t28 0" /><path d="M560 208 q14 -9 28 0 t28 0" /></g>
              <g className="n-pl-w1"><circle cx="90" cy="262" r="22" /><circle cx="150" cy="284" r="18" /><circle cx="220" cy="262" r="24" /><circle cx="300" cy="286" r="20" /><circle cx="370" cy="266" r="22" /><circle cx="450" cy="288" r="18" /><circle cx="520" cy="264" r="24" /><circle cx="600" cy="288" r="20" /><circle cx="670" cy="268" r="20" /></g>
              <path className="n-pl-w1" d="M420 22 C422 80 430 140 440 184" />
              <path className="n-pl-w05" d="M410 120 C412 150 420 176 428 194 M452 120 C454 150 458 176 454 196" />
              <ellipse className="n-pl-w1" cx="441" cy="198" rx="17" ry="13" />
              <path className="n-pl-w1" d="M600 232 C594 196 606 156 598 118 S606 92 600 78" />
              <path className="n-pl-w1" d="M586 236 c-12 6 -10 22 4 24 c14 2 20 -12 10 -20 c-8 -6 -22 0 -22 12 c0 12 14 18 24 10" />
              <path className="n-pl-w05" strokeDasharray="5 5" d="M60 168 C140 156 220 182 320 168 S460 160 520 172" />
            </g>
            <g className="n-pl-lbl" direction="rtl">
              <path d="M720 98 H760 M720 170 H760 M700 276 H760 M446 40 H760 M606 240 H760" className="n-pl-w05" fill="none" />
              <text x="770" y="104" textAnchor="end">البشرة</text>
              <text x="770" y="176" textAnchor="end">الأدمة</text>
              <text x="770" y="282" textAnchor="end">طبقة دهنية</text>
              <text x="770" y="46" textAnchor="end">شعرة وبصيلتها</text>
              <text x="770" y="246" textAnchor="end">غدة عرقية</text>
            </g>
          </svg>
          <figcaption>رسم توضيحي مبسّط لطبقات الجلد · الخلفية جص من ويكيميديا كومنز (CC0)</figcaption>
        </figure>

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
