import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY } from "@/data/company";
import { IMAGES } from "@/data/imagery";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className={styles.hero} style={{ "--hero-image": `url("${IMAGES.hero}")` }}>
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>{t("Saudi Arabia")} <span aria-hidden="true">·</span> {t("Tarut")}</p>
        <h1>{t("Steel products")}<br />{t("and services.")}</h1>
        <div className={styles.bottom}>
          <p>{t(COMPANY.description)}</p>
          <div className={styles.actions}>
            <Link to="/products" className="btn btn--light">{t("Explore our capabilities")} <ArrowUpRight aria-hidden="true" /></Link>
            <Link to="/contact" className={styles.enquire}>{t("Make an enquiry")} <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <a className={styles.scroll} href="#introduction"><ArrowDown aria-hidden="true" /> {t("Scroll to explore")}</a>
      <span className={styles.caption}>{t("Representative industrial imagery")} <span>—</span> {t("illustrative")}</span>
    </section>
  );
}
