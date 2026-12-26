import { useState, type FormEvent } from "react";
import { whatsappMessageHref } from "../data/site";
import { WhatsAppIcon } from "./Icons";

type Lang = "en" | "ar";

const text = {
    en: {
        title: "Send us a message",
        sub: "Tell us about your project and send it to us on WhatsApp.",
        name: "Your name",
        message: "How can we help?",
        send: "Send on WhatsApp",
        greeting: "Hello, my name is",
    },
    ar: {
        title: "أرسل لنا رسالة",
        sub: "أخبرنا عن مشروعك وأرسله إلينا عبر واتساب.",
        name: "اسمك",
        message: "كيف يمكننا مساعدتك؟",
        send: "إرسال عبر واتساب",
        greeting: "مرحباً، اسمي",
    },
};

const ContactForm = ({ lang }: { lang: Lang }) => {
    const t = text[lang];
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    const submit = (e: FormEvent) => {
        e.preventDefault();
        const body = `${t.greeting} ${name.trim()}\n${message.trim()}`;
        window.open(whatsappMessageHref(body), "_blank", "noopener,noreferrer");
    };

    return (
        <form className="contact-form" onSubmit={submit} data-reveal>
            <h3>{t.title}</h3>
            <p className="contact-form-sub">{t.sub}</p>

            <label className="auth-field">
                <span>{t.name}</span>
                <input name="name" autoComplete="name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
            </label>

            <label className="auth-field">
                <span>{t.message}</span>
                <textarea name="message" rows={5} required maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>

            <button type="submit" className="auth-submit quote-submit">
                <WhatsAppIcon /> {t.send}
            </button>
        </form>
    );
};

export default ContactForm;
