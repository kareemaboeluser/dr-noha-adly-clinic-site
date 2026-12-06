import React from 'react';
import linen from './assets/linen.jpg';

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

        <figure className="n-band" aria-hidden="true">
          <img src={linen} alt="" width={1280} height={960} loading="lazy" decoding="async" />
          <svg className="n-band__plate" viewBox="0 0 800 220" preserveAspectRatio="xMidYMid meet" focusable="false">
            <g fill="none" stroke="#FBF8F2" strokeWidth="1.4" strokeLinecap="round">
              <path d="M0 50 C120 34 220 66 340 50 S600 34 800 52" />
              <path d="M0 84 C140 70 240 98 360 84 S620 70 800 86" opacity=".8" />
              <path d="M0 128 C150 116 260 142 380 128 S640 116 800 130" opacity=".6" />
              <path d="M0 176 C160 166 270 188 390 176 S650 166 800 178" opacity=".4" />
              <path d="M300 50 C296 96 304 130 300 176 M470 52 C474 98 466 132 470 178 M600 46 C604 92 596 128 600 174" opacity=".55" />
              <circle cx="300" cy="50" r="4" fill="#FBF8F2" />
              <circle cx="470" cy="52" r="4" fill="#FBF8F2" />
              <circle cx="600" cy="46" r="4" fill="#FBF8F2" />
            </g>
          </svg>
          <figcaption>رسم توضيحي لطبقات الجلد · الخلفية نسيج كتان، من ويكيميديا كومنز (ملكية عامة)</figcaption>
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
