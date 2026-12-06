import React, { useEffect, useRef } from 'react';
import { FileCard } from '@instinct/files';

import roomPhoto from './photos/room.jpg';
import toolsPhoto from './photos/tools.jpg';
import hairPhoto from './photos/hair.jpg';
import doctorPhoto from './photos/doctor.jpg';

const WA = '201097095194';
const TEL = '+201097095194';
const TEL_DISPLAY = '01097095194';
const EMAIL = 'drnohaclinic587@gmail.com';
const MAPS = 'https://maps.google.com/?q=' + encodeURIComponent('3 شارع المروة، متفرع من شارع السودان، الدقي، الجيزة');

const wa = (message: string) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;

type Service = { n: string; title: string };

const SERVICES: Service[] = [
    { n: '٠١', title: 'تشخيص وعلاج أمراض الجلد والشعر' },
    { n: '٠٢', title: 'تشخيص وعلاج الفطريات' },
    { n: '٠٣', title: 'علاج حب الشباب والبقع السوداء' },
    { n: '٠٤', title: 'علاج تساقط الشعر' },
    { n: '٠٥', title: 'التقشير الكيميائي' },
    { n: '٠٦', title: 'إزالة الشعر' },
];

const DAYS = [
    { day: 'السبت', time: '٧:٣٠ – ٨:٣٠ م' },
    { day: 'الاثنين', time: '٧:٣٠ – ٨:٣٠ م' },
    { day: 'الأربعاء', time: '٧:٣٠ – ٨:٣٠ م' },
];

const STEPS = [
    { n: '١', title: 'ابعت واتساب', body: 'اكتب الخدمة اللي محتاجها، أو المشكلة باختصار في سطرين.' },
    { n: '٢', title: 'اتفق على الميعاد', body: 'الرد بيوصلك على نفس الرقم، والمواعيد في الأيام المتاحة.' },
    { n: '٣', title: 'وصل قبل الميعاد', body: 'العيادة في الدور الأول، والدور بياخد وقت فالأفضل توصل بدري.' },
    { n: '٤', title: 'اسأل عن الخطة', body: 'قبل ما تمشي اسأل عن خطة العلاج والخطوات الجاية والمراجعة.' },
];

const QA = [
    {
        q: 'في حجز أونلاين على الصفحة؟',
        a: 'لأ. الصفحة دي مفيهاش فورم حجز، والحجز على واتساب أو التليفون على الرقم اللي تحت.',
    },
    {
        q: 'الأسعار منشورة؟',
        a: 'لأ. موقع العيادة مش ناشر سعر الكشف ولا أسعار الجلسات، فمفيش رقم مكتوب هنا.',
    },
    {
        q: 'في صور قبل وبعد؟',
        a: 'مفيش. الصفحة دي مش بتعرض صور مرضى ولا نتايج، ومفيش صور من العيادة.',
    },
    {
        q: 'بتقبل تأمين أو كارت؟',
        a: 'مش مذكور على موقع العيادة. اتأكد بالتليفون قبل الحجز لو محتاج تأمين.',
    },
    {
        q: 'العنوان بالتفصيل؟',
        a: '٣ شارع المروة، متفرع من شارع السودان، الدقي، الجيزة — الدور الأول.',
    },
];

function WaIcon() {
    return (
        <svg className="noh-wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
                d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.86 9.86 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm0 17.96h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.15 8.15 0 0 1-1.25-4.34c0-4.52 3.68-8.2 8.2-8.2a8.2 8.2 0 0 1 8.19 8.21c0 4.52-3.67 8.17-8.19 8.17Zm4.5-6.13c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.97-.14.16-.29.19-.54.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.7 2.6 4.12 3.64.58.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.15.2-.56.2-1.05.14-1.15-.06-.1-.23-.16-.48-.29Z"
                fill="currentColor"
            />
        </svg>
    );
}

function useReveal() {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
        if (!items.length) return;
        root.classList.add('noh-reveal-ready');
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        (entry.target as HTMLElement).classList.add('is-in');
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
        );
        items.forEach((item) => io.observe(item));
        return () => io.disconnect();
    }, []);
    return ref;
}

function SkinStack() {
    const tiltRef = useRef<HTMLDivElement>(null);

    const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
        const el = tiltRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty('--noh-tilt-x', `${(-py * 9).toFixed(2)}deg`);
        el.style.setProperty('--noh-tilt-y', `${(px * 12).toFixed(2)}deg`);
    };

    const onLeave = () => {
        const el = tiltRef.current;
        if (!el) return;
        el.style.setProperty('--noh-tilt-x', '0deg');
        el.style.setProperty('--noh-tilt-y', '0deg');
    };

    return (
        <div className="noh-skin" onPointerMove={onMove} onPointerLeave={onLeave}>
            <div className="noh-skin__stage" ref={tiltRef}>
                <div className="noh-skin__spin">
                    <div className="noh-layer noh-layer--top">
                        <span className="noh-layer__dots" aria-hidden="true" />
                    </div>
                    <div className="noh-layer noh-layer--mid" />
                    <div className="noh-layer noh-layer--deep" />
                </div>
            </div>
            <ul className="noh-legend">
                <li>
                    <span className="noh-legend__swatch noh-legend__swatch--1" aria-hidden="true" />
                    البشرة
                </li>
                <li>
                    <span className="noh-legend__swatch noh-legend__swatch--2" aria-hidden="true" />
                    الأدمة
                </li>
                <li>
                    <span className="noh-legend__swatch noh-legend__swatch--3" aria-hidden="true" />
                    تحت الجلد
                </li>
            </ul>
            <p className="noh-skin__note">مخطط تشريحي عام — مش صورة من العيادة.</p>
        </div>
    );
}

export function App() {
    const pageRef = useReveal();

    useEffect(() => {
        const meta = document.createElement('meta');
        meta.name = 'robots';
        meta.content = 'noindex, nofollow';
        document.head.appendChild(meta);
        return () => {
            meta.remove();
        };
    }, []);

    return (
        <FileCard>
            <div className="noh-page" ref={pageRef} dir="rtl" lang="ar">
                <header className="noh-masthead">
                    <a className="noh-brand" href="#top">
                        <span className="noh-brand__name">عيادة د. نهى عدلي</span>
                        <span className="noh-brand__sub">الأمراض الجلدية والتجميل · الدقي</span>
                    </a>
                    <nav className="noh-nav" aria-label="أقسام الصفحة">
                        <a href="#doctor">الطبيبة</a>
                        <a href="#services">الخدمات</a>
                        <a href="#hours">المواعيد</a>
                        <a href="#visit">قبل ما تيجي</a>
                        <a href="#place">العنوان</a>
                    </nav>
                    <a className="noh-topcta" href={wa('السلام عليكم، أرجو حجز ميعاد في عيادة د. نهى عدلي.')} target="_blank" rel="noopener noreferrer">
                        <WaIcon />
                        واتساب
                    </a>
                </header>

                <section className="noh-hero" id="top">
                    <div className="noh-hero__copy">
                        <p className="noh-eyebrow">استشاري الأمراض الجلدية والتجميل</p>
                        <h1 className="noh-h1">
                            من الفحص للخطة،
                            <span className="noh-h1__em">في زيارة واحدة.</span>
                        </h1>
                        <p className="noh-lede">
                            عيادة د. نهى عدلي في الدقي. المواعيد ثلاثة أيام في الأسبوع، والحجز على واتساب في سطر واحد.
                        </p>
                        <div className="noh-hero__actions">
                            <a className="noh-btn noh-btn--solid" href={wa('السلام عليكم، أرجو حجز ميعاد في عيادة د. نهى عدلي.')} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                احجز على واتساب
                            </a>
                            <a className="noh-btn noh-btn--ghost" href={`tel:${TEL}`}>
                                <span dir="ltr">{TEL_DISPLAY}</span>
                            </a>
                        </div>
                        <p className="noh-hero__fine">
                            الصفحة دي عرض تصميم، والحجز بيتفتح في واتساب. مفيش بيانات بتتخزن هنا.
                        </p>
                    </div>
                    <SkinStack />
                </section>

                <figure className="noh-band">
                    <img src={roomPhoto} alt="غرفة كشف جلدية بسيطة" loading="lazy" />
                    <figcaption>صورة توضيحية مولّدة — مش صورة من العيادة.</figcaption>
                </figure>

                <section className="noh-meta" aria-label="بطاقة العيادة">
                    <div className="noh-meta__cell">
                        <span className="noh-meta__label">التخصص</span>
                        <span className="noh-meta__value">الأمراض الجلدية والتجميل</span>
                    </div>
                    <div className="noh-meta__cell">
                        <span className="noh-meta__label">المكان</span>
                        <span className="noh-meta__value">٣ شارع المروة، متفرع من السودان، الدقي — الدور الأول</span>
                    </div>
                    <div className="noh-meta__cell">
                        <span className="noh-meta__label">المواعيد</span>
                        <span className="noh-meta__value">السبت، الاثنين، الأربعاء · ٧:٣٠ – ٨:٣٠ م</span>
                    </div>
                    <div className="noh-meta__cell">
                        <span className="noh-meta__label">الحجز</span>
                        <span className="noh-meta__value">واتساب أو تليفون على <span dir="ltr">{TEL_DISPLAY}</span></span>
                    </div>
                </section>

                <section className="noh-section" id="doctor">
                    <div className="noh-doc" data-reveal>
                        <div className="noh-doc__media">
                            <img src={doctorPhoto} alt="د. نهى عدلي" loading="lazy" />
                            <span className="noh-doc__credit">الصورة من صفحة العيادة على إكشف</span>
                        </div>
                        <div className="noh-doc__copy">
                            <h2 className="noh-h2">د. نهى عدلي</h2>
                            <p className="noh-doc__role">استشاري الأمراض الجلدية والتجميل — عيادة الدقي، الجيزة.</p>
                            <p className="noh-doc__body">
                                عيادة واحدة في الدقي، وثلاثة أيام مواعيد في الأسبوع. الصفحة دي بتعرض الخدمات
                                والمواعيد والعنوان والطريقة اللي بتحجز بيها، من غير أي معلومة مش منشورة عن
                                الطبيبة.
                            </p>
                            <p className="noh-doc__fine">
                                المؤهلات وسنوات الخبرة مش منشورة على موقع العيادة، عشان كده مش مكتوبة هنا.
                            </p>
                            <a className="noh-btn noh-btn--ghost" href={wa('السلام عليكم، أرجو حجز ميعاد في عيادة د. نهى عدلي.')} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                اسأل على ميعاد
                            </a>
                        </div>
                    </div>
                </section>

                <section className="noh-section" id="services">
                    <div className="noh-section__head" data-reveal>
                        <h2 className="noh-h2">الخدمات</h2>
                        <p className="noh-section__sub">
                            الست خدمات اللي منشورة على موقع العيادة، من غير إضافات. القائمة مرتّبة زي ما هي.
                        </p>
                    </div>
                    <ul className="noh-services">
                        {SERVICES.map((service) => (
                            <li className="noh-service" key={service.n} data-reveal>
                                <span className="noh-service__n">{service.n}</span>
                                <span className="noh-service__title">{service.title}</span>
                                <a
                                    className="noh-service__ask"
                                    href={wa(`السلام عليكم، عندي سؤال عن: ${service.title}.`)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    اسأل على واتساب
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="noh-shots">
                        <figure className="noh-shot">
                            <img src={toolsPhoto} alt="أدوات فحص جلدية" loading="lazy" />
                            <figcaption>صورة توضيحية مولّدة — مش صورة من العيادة.</figcaption>
                        </figure>
                        <figure className="noh-shot">
                            <img src={hairPhoto} alt="تفاصيل الشعر" loading="lazy" />
                            <figcaption>صورة توضيحية مولّدة — مش صورة من العيادة.</figcaption>
                        </figure>
                    </div>
                </section>

                <section className="noh-section noh-section--tint" id="hours">
                    <div className="noh-section__head" data-reveal>
                        <h2 className="noh-h2">المواعيد</h2>
                        <p className="noh-section__sub">
                            تلات أيام في الأسبوع، مساءً. اختار اليوم وهيتفتح واتساب برسالة جاهزة.
                        </p>
                    </div>
                    <div className="noh-days">
                        {DAYS.map((day) => (
                            <div className="noh-day" key={day.day} data-reveal>
                                <span className="noh-day__name">{day.day}</span>
                                <span className="noh-day__time">{day.time}</span>
                                <a
                                    className="noh-day__cta"
                                    href={wa(`السلام عليكم، أرجو حجز ميعاد يوم ${day.day}.`)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    احجز {day.day}
                                </a>
                            </div>
                        ))}
                    </div>
                    <p className="noh-note">
                        المواعيد منقولة من صفحة العيادة الرسمية. أكد الميعاد على واتساب قبل ما تروح، لأن المواعيد بتتغير.
                    </p>
                </section>

                <section className="noh-section" id="visit">
                    <div className="noh-section__head" data-reveal>
                        <h2 className="noh-h2">قبل ما تيجي</h2>
                        <p className="noh-section__sub">أربع خطوات من أول رسالة لحد ما تعرف خطتك.</p>
                    </div>
                    <ol className="noh-steps">
                        {STEPS.map((step) => (
                            <li className="noh-step" key={step.n} data-reveal>
                                <span className="noh-step__n">{step.n}</span>
                                <span className="noh-step__title">{step.title}</span>
                                <span className="noh-step__body">{step.body}</span>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="noh-section noh-section--tint">
                    <div className="noh-section__head" data-reveal>
                        <h2 className="noh-h2">أسئلة قبل الحجز</h2>
                        <p className="noh-section__sub">اللي مش منشور على موقع العيادة، مكتوب هنا إنه مش منشور.</p>
                    </div>
                    <dl className="noh-qa">
                        {QA.map((item) => (
                            <div className="noh-qa__row" key={item.q} data-reveal>
                                <dt className="noh-qa__q">{item.q}</dt>
                                <dd className="noh-qa__a">{item.a}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="noh-place" id="place">
                    <div className="noh-place__copy">
                        <h2 className="noh-h2 noh-h2--light">العيادة</h2>
                        <address className="noh-address">
                            ٣ شارع المروة، متفرع من شارع السودان
                            <br />
                            الدقي، الجيزة — الدور الأول
                        </address>
                        <div className="noh-contact">
                            <a className="noh-contact__link" href={`tel:${TEL}`}>
                                <span className="noh-contact__label">تليفون</span>
                                <span className="noh-contact__value" dir="ltr">
                                    {TEL_DISPLAY}
                                </span>
                            </a>
                            <a className="noh-contact__link" href={`mailto:${EMAIL}`}>
                                <span className="noh-contact__label">إيميل</span>
                                <span className="noh-contact__value" dir="ltr">
                                    {EMAIL}
                                </span>
                            </a>
                        </div>
                        <div className="noh-place__actions">
                            <a className="noh-btn noh-btn--solid noh-btn--light" href={wa('السلام عليكم، أرجو حجز ميعاد في عيادة د. نهى عدلي.')} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                واتساب
                            </a>
                            <a className="noh-btn noh-btn--ghost noh-btn--onDark" href={MAPS} target="_blank" rel="noopener noreferrer">
                                افتح على الخريطة
                            </a>
                        </div>
                    </div>
                    <div className="noh-place__aside">
                        <p className="noh-place__kicker">زيارة واحدة بتغطي</p>
                        <ul className="noh-place__list">
                            <li>فحص الجلد والشعر</li>
                            <li>سؤال عن التاريخ المرضي والأدوية</li>
                            <li>خطة علاج مكتوبة والخطوة الجاية</li>
                        </ul>
                        <p className="noh-place__fine">
                            دي خطوات الزيارة المعتادة في عيادة جلدية، ومش وعد بنتيجة أو مدة علاج.
                        </p>
                    </div>
                </section>

                <footer className="noh-footer noh-footer--slim">
                    <p>نموذج تصميم غير رسمي — مش الصفحة الرسمية للعيادة. صورة الطبيبة من صفحتها على إكشف.</p>
                </footer>
            </div>
        </FileCard>
    );
}
