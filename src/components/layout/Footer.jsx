import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { COMPANY } from "@/data/company";
import { MAIN_PRODUCTS } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { getTelephoneHref, getWhatsAppHref } from "@/components/common/contactLinks";
import styles from "./Footer.module.css";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.cta}`}>
        <div>
          <span className="eyebrow">{t("Enquiries")}</span>
          <h2>{t("Contact Arabian Steel")}</h2>
        </div>
        <Link to="/contact" className={`btn btn--light ${styles.ctaButton}`}>{t("View contact details")} <ArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className={`container ${styles.cols}`}>
        <section className={styles.company}>
          <Link to="/" className={styles.wordmark}>{t(COMPANY.name)} <span>{t(COMPANY.tagline)}</span></Link>
          <p>{t(COMPANY.description)}</p>
        </section>
        <section>
          <h3>{t("Explore")}</h3>
          <Link to="/about">{t("About us")}</Link>
          <Link to="/manufacturing">{t("Manufacturing")}</Link>
          <Link to="/projects">{t("Projects")}</Link>
          <Link to="/clients">{t("Clients")}</Link>
          <Link to="/career">{t("Careers")}</Link>
          <Link to="/contact">{t("Contact us")}</Link>
        </section>
        <section>
          <h3>{t("Capabilities")}</h3>
          {MAIN_PRODUCTS.map((product) => (
            <Link key={product.id} to={`/products/${product.id}`}>{t(product.title)}</Link>
          ))}
        </section>
        <section className={styles.address}>
          <h3>{t("Head office")}</h3>
          <p>{t(COMPANY.address)}</p>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <a href={getTelephoneHref(COMPANY.phoneNumber)}>{COMPANY.phoneNumber}</a>
          <a href={getWhatsAppHref(COMPANY.phoneNumber)} target="_blank" rel="noopener noreferrer">{t("WhatsApp")}</a>
          <p>{t("Commercial registration")}: {COMPANY.crNumber}</p>
        </section>
      </div>
      <div className={`container ${styles.legal}`}>
        <span>© {new Date().getFullYear()} {t(COMPANY.fullName)}</span>
        <span>{t("Serving the MENA Region")}</span>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{t("Back to top")} ↑</a>
      </div>
    </footer>
  );
}
