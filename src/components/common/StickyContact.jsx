import { MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";
import { getTelephoneHref, getWhatsAppHref } from "./contactLinks";
import styles from "./StickyContact.module.css";

export default function StickyContact() {
  const { t } = useLanguage();
  const whatsappHref = getWhatsAppHref(
    COMPANY.phoneNumber,
    t("Hello, I would like to enquire about your products and services."),
  );
  const phoneHref = getTelephoneHref(COMPANY.phoneNumber);

  if (!whatsappHref && !phoneHref) return null;

  return (
    <nav className={styles.contact} aria-label={t("Contact Arabian Steel")}>
      {phoneHref && (
        <a className={`${styles.button} ${styles.call}`} href={phoneHref} aria-label={t("Call now")} title={t("Call now")}>
          <Phone aria-hidden="true" />
        </a>
      )}
      {whatsappHref && (
        <a className={`${styles.button} ${styles.whatsapp}`} href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={t("WhatsApp")} title={t("WhatsApp")}>
          <MessageCircle aria-hidden="true" />
        </a>
      )}
    </nav>
  );
}
