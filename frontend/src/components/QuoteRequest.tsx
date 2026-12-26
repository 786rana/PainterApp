import { useState, type FormEvent } from "react";
import { services } from "../data/services";
import { whatsappMessageHref } from "../data/site";
import { WhatsAppIcon } from "./Icons";

type Lang = "en" | "ar";

const text = {
    en: {
        label: "Free Quote",
        title: "Price your project",
        sub: "Choose the work you need and send us the details on WhatsApp. Add photos in the chat for a faster quote.",
        service: "Service",
        property: "Property type",
        city: "City / district",
        details: "Rooms, size or other details (optional)",
        send: "Send on WhatsApp",
        greeting: "Hello, I'd like a free quote.",
        properties: ["Villa", "Apartment", "Office", "Shop", "Other"],
    },
    ar: {
        label: "عرض سعر مجاني",
        title: "احسب تكلفة مشروعك",
        sub: "اختر العمل المطلوب وأرسل التفاصيل عبر واتساب. أرفق الصور في المحادثة للحصول على عرض أسرع.",
        service: "الخدمة",
        property: "نوع العقار",
        city: "المدينة / الحي",
        details: "عدد الغرف أو المساحة أو تفاصيل أخرى (اختياري)",
        send: "إرسال عبر واتساب",
        greeting: "مرحباً، أرغب في الحصول على عرض سعر مجاني.",
        properties: ["فيلا", "شقة", "مكتب", "محل", "أخرى"],
    },
};

const QuoteRequest = ({ lang }: { lang: Lang }) => {
    const t = text[lang];
    const [serviceId, setServiceId] = useState(services[0].id);
    const [propertyIndex, setPropertyIndex] = useState(0);
    const [city, setCity] = useState("");
    const [details, setDetails] = useState("");

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const lines = [
            t.greeting,
            `${t.service}: ${services.find((s) => s.id === serviceId)?.title[lang]}`,
            `${t.property}: ${t.properties[propertyIndex]}`,
            `${t.city}: ${city.trim()}`,
            details.trim(),
        ];
        window.open(whatsappMessageHref(lines.filter(Boolean).join("\n")), "_blank", "noopener,noreferrer");
    };

    return (
        <section className="section quote" id="quote">
            <div className="container quote-layout">
                <div className="quote-intro" data-reveal>
                    <span className="section-label">{t.label}</span>
                    <h2>{t.title}</h2>
                    <p>{t.sub}</p>
                </div>

                <form className="quote-form" onSubmit={submit} data-reveal>
                    <label className="auth-field">
                        <span>{t.service}</span>
                        <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                            {services.map((s) => (
                                <option key={s.id} value={s.id}>{s.title[lang]}</option>
                            ))}
                        </select>
                    </label>
                    <div className="contact-form-row">
                        <label className="auth-field">
                            <span>{t.property}</span>
                            <select value={propertyIndex} onChange={(e) => setPropertyIndex(Number(e.target.value))}>
                                {t.properties.map((property, i) => (
                                    <option key={property} value={i}>{property}</option>
                                ))}
                            </select>
                        </label>
                        <label className="auth-field">
                            <span>{t.city}</span>
                            <input required maxLength={100} value={city} onChange={(e) => setCity(e.target.value)} />
                        </label>
                    </div>
                    <label className="auth-field">
                        <span>{t.details}</span>
                        <textarea rows={3} maxLength={500} value={details} onChange={(e) => setDetails(e.target.value)} />
                    </label>
                    <button type="submit" className="auth-submit quote-submit">
                        <WhatsAppIcon /> {t.send}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default QuoteRequest;
