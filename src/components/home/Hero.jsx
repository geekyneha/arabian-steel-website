import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY } from "@/data/company";
import { IMAGES } from "@/data/imagery";
import { useLanguage } from "@/context/LanguageContext";
import { getWhatsAppHref } from "@/components/common/contactLinks";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();
  const whatsappHref = getWhatsAppHref(
    COMPANY.phoneNumber,
    t("Hello, I would like to enquire about your products and services."),
  );
  return (
    <section className={styles.hero}>
      <img className={styles.heroImage} src={IMAGES.hero} alt="" fetchPriority="high" decoding="async" />
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>{t("Serving the MENA Region")}</p>
        <h1>{t("Engineered steel solutions")}<br />{t("for industry.")}</h1>
        <div className={styles.bottom}>
          <p>{t(COMPANY.description)}</p>
          <div className={styles.actions}>
            <Link to="/contact" className="btn btn--light">{t("Make an enquiry")} <ArrowUpRight aria-hidden="true" /></Link>
            {whatsappHref && (
              <a className={`${styles.enquire} ${styles.secondaryAction}`} href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" /> {t("WhatsApp")}
              </a>
            )}
          </div>
        </div>
      </div>
      <a className={styles.scroll} href="#introduction"><ArrowDown aria-hidden="true" /> {t("Scroll to explore")}</a>
      <span className={styles.caption}>{t("Representative industrial imagery")} <span>—</span> {t("illustrative")}</span>
    </section>
  );
}
