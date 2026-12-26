type Lang = "en" | "ar";

const text = {
    en: {
        label: "FAQ",
        title: "Common Questions",
        items: [
            ["How do I get a price?", "Send us the details and photos of your space on WhatsApp. The quotation is free."],
            ["Do you visit the site first?", "Yes. We inspect the surfaces and agree colours, scope and timeline with you before work starts."],
            ["Which areas do you cover?", "Riyadh and across Saudi Arabia."],
            ["Do you do ceilings as well as painting?", "Yes: ceiling design, gypsum board ceilings, false ceilings and ceiling paint."],
            ["Do you clean up after the work?", "Yes. We clean up and walk through every detail with you before we finish."],
        ],
    },
    ar: {
        label: "الأسئلة الشائعة",
        title: "أسئلة متكررة",
        items: [
            ["كيف أحصل على السعر؟", "أرسل لنا تفاصيل وصور المكان عبر واتساب. عرض السعر مجاني."],
            ["هل تعاينون الموقع أولاً؟", "نعم، نعاين الأسطح ونتفق معك على الألوان ونطاق العمل والجدول الزمني قبل البدء."],
            ["ما المناطق التي تخدمونها؟", "الرياض وجميع أنحاء السعودية."],
            ["هل تنفذون الأسقف إضافة إلى الدهان؟", "نعم: تصميم الأسقف وأسقف الجبس بورد والأسقف المستعارة ودهان الأسقف."],
            ["هل تنظفون الموقع بعد العمل؟", "نعم، ننظف الموقع ونراجع معك كل التفاصيل قبل التسليم."],
        ],
    },
};

const Faq = ({ lang }: { lang: Lang }) => {
    const t = text[lang];

    return (
        <section className="section faq" id="faq">
            <div className="container">
                <div className="section-header" data-reveal>
                    <span className="section-label">{t.label}</span>
                    <h2>{t.title}</h2>
                </div>
                <div className="faq-list">
                    {t.items.map(([question, answer]) => (
                        <details className="faq-item" key={question} data-reveal>
                            <summary>{question}</summary>
                            <p>{answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;
