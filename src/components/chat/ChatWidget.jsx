import { useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ChatWidget.module.css";

const replyTo = (text, t) => {
  const hit = PRODUCTS.find((p) => {
    const title = t(p.title).toLowerCase();
    return text.toLowerCase().includes(title.split(" ")[0]) || text.toLowerCase().includes(p.title.toLowerCase().split(" ")[0]);
  });
  return hit
    ? { productId: hit.id, href: `/products/${hit.id}`, linkKey: "View capability" }
    : { key: "chatFallback", href: "/contact", linkKey: "Open enquiry page" };
};

export default function ChatWidget() {
  const { isArabic, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState([{ bot: true, key: "chatWelcome" }]);

  const send = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    setMessages((m) => [...m, { text }, { bot: true, ...replyTo(text, t) }]);
    setValue("");
  };

  return (
    <div className={styles.chat}>
      {open && (
        <section className={styles.panel} aria-label={t("Chat")}>
          <header>{t("Enquire now")}</header>
          <div className={styles.log} aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={m.bot ? "" : styles.me}>
                {m.productId
                  ? (isArabic ? `استكشف ${t(PRODUCTS.find((product) => product.id === m.productId)?.title ?? "")} ضمن المنتجات والخدمات.` : `Explore ${t(PRODUCTS.find((product) => product.id === m.productId)?.title ?? "")} under Products & Services.`)
                  : m.key ? t(m.key) : m.text}
                {m.href && <> <Link to={m.href}>{t(m.linkKey)}</Link></>}
              </p>
            ))}
          </div>
          <form onSubmit={send}>
            <input aria-label={t("Message")} placeholder={t("Type a message")} value={value} onChange={(e) => setValue(e.target.value)} />
            <button type="submit">{t("Send")}</button>
          </form>
        </section>
      )}
      <button className={styles.toggle} aria-expanded={open} aria-label={t(open ? "Close chat preview" : "Open chat preview")} onClick={() => setOpen(!open)}>{t(open ? "Close" : "Chat with us")}</button>
    </div>
  );
}
