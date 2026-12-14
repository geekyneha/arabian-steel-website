import { Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_ORIGIN } from "@/data/site";
import styles from "./PageBanner.module.css";

/** trail: [{ label, to? }] shown above the page title. */
export default function PageBanner({ title, trail = [], image, eyebrow = "Arabian Steel Products Factory" }) {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const breadcrumbItems = [
    { label: "Overview", path: "/" },
    ...trail.map((item) => ({ label: item.label, path: item.to ?? pathname })),
  ];
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: t(item.label),
      item: `${SITE_ORIGIN}${item.path}`,
    })),
  };

  return (
    <section className={`${styles.banner} ${image ? styles.withImage : ""}`} style={image ? { "--banner-image": `url("${image}")` } : undefined}>
      <div className="container">
        {trail.length > 0 && (
          <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        )}
        <nav aria-label={t("Breadcrumb")} className={styles.trail}>
          <Link to="/">{t("Overview")}</Link>
          {trail.map((item) => (
            <Fragment key={item.label}> &gt; {item.to ? <Link to={item.to}>{t(item.label)}</Link> : t(item.label)}</Fragment>
          ))}
        </nav>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t(eyebrow)}</p>
          <h1>{t(title)}</h1>
        </div>
      </div>
      <span className={styles.index} aria-hidden="true">{t("ARABIAN STEEL")} <span>—</span> {t("Serving the MENA Region")}</span>
    </section>
  );
}
