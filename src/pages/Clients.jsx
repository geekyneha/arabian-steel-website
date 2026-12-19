import PageBanner from "@/components/common/PageBanner";
import { COMPANY } from "@/data/company";
import { CLIENT_LOGOS, IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Clients.module.css";

const INDUSTRIES = ["Oil and gas", "Power", "Water", "Industrial"];

export default function Clients() {
  const { t } = useLanguage();
  useDocumentTitle("Clients");

  return (
    <>
      <PageBanner
        title="Industries and client information"
        trail={[{ label: "Clients" }]}
        image={IMAGES.clients}
        eyebrow="Markets served"
      />
      <section className={`container ${styles.intro}`}>
        <div>
          <span className="eyebrow">{t(COMPANY.fullName)}</span>
          <h2>
            {t("Industrial products and services across the MENA region.")}
          </h2>
        </div>
        <p className="lead">
          {t(COMPANY.description)}{" "}
          {t(
            "Arabian Steel works across the industrial and infrastructure sectors with a focus on dependable delivery and quality execution.",
          )}
        </p>
      </section>
      <section className={`section ${styles.clients}`}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t("Selected clients")}</span>
              <h2>{t("Trusted industrial partnerships")}</h2>
            </div>
            <p>
              {t(
                "Serving established organizations across energy, infrastructure and heavy industry.",
              )}
            </p>
          </div>
          <div className={styles.logoGrid}>
            {CLIENT_LOGOS.map((client) => (
              <article className={styles.logoCard} key={client.name}>
                <div
                  className={`${styles.logoFrame} ${client.name === "Larsen & Toubro" ? styles.darkLogoFrame : ""}`}
                >
                  <img src={client.src} alt={client.name} loading="lazy" />
                </div>
                <span>{client.name}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`section ${styles.industries}`}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t("Industry coverage")}</span>
              <h2>{t("Industries served")}</h2>
            </div>
            <p>
              {t(
                "Arabian Steel supports demanding projects across major industrial sectors.",
              )}
            </p>
          </div>
          <div className={styles.rows}>
            {INDUSTRIES.map((industry, index) => (
              <div key={industry}>
                <span>0{index + 1}</span>
                <h3>{t(industry)}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
