import { ArrowUpRight } from "lucide-react";
import { Link, NavLink, useParams } from "react-router-dom";
import PageBanner from "@/components/common/PageBanner";
import { COMPANY, VISION_MISSION } from "@/data/company";
import { IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import useReveal from "@/hooks/useReveal";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./About.module.css";

const TABS = ["overview", "vision", "mission"];
const cap = (text) => text[0].toUpperCase() + text.slice(1);

export default function About() {
  const { t } = useLanguage();
  const { tab } = useParams();
  const current = TABS.includes(tab) ? tab : "overview";
  const reveal = useReveal();
  useDocumentTitle("About us");

  return (
    <>
      <PageBanner title="About Arabian Steel" trail={[{ label: "About us" }]} image={IMAGES.workshop} eyebrow="Company information" />
      <section className={`container ${styles.overview} ${reveal.className}`} ref={reveal.ref}>
        <div>
          <span className="eyebrow">{t(COMPANY.fullName)}</span>
          <h2>{t("Structural steel and industrial services in Saudi Arabia.")}</h2>
        </div>
        <div className={styles.overviewCopy}>
          <p className="lead">{t(COMPANY.description)}</p>
          <p>{t(VISION_MISSION.mission)}</p>
          <Link to="/contact" className="text-link">{t("Talk to Arabian Steel")} <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className={styles.imageBand}>
        <img src={IMAGES.structure} alt={t("Steel fabrication at an industrial construction site")} loading="lazy" />
        <span>{t("Representative industrial imagery")} <span>—</span> {t("illustrative")}</span>
      </section>

      <section className={`section ${styles.direction}`}>
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">{t("Our direction")}</span><h2>{t("Principles that guide the work.")}</h2></div>
            <p>{t("Our vision and mission shape how we serve clients and contribute to Saudi industry.")}</p>
          </div>
          <div className={styles.tabs} role="tablist" aria-label={t("Company information")}>
            {TABS.map((item) => (
              <NavLink key={item} to={item === "overview" ? "/about" : `/about/${item}`} className={current === item ? styles.on : ""} role="tab" aria-selected={current === item}>
                {t(cap(item))}
              </NavLink>
            ))}
          </div>
          <article className={styles.statement}>
            <span>{current === "overview" ? "01" : current === "vision" ? "02" : "03"}</span>
            <div>
              <h3>{t(current === "overview" ? "Our mission" : current === "vision" ? "Our vision" : "Our mission")}</h3>
              <p>{t(VISION_MISSION[current === "overview" ? "mission" : current])}</p>
            </div>
          </article>
        </div>
      </section>

      <section className={`section section--dark ${styles.registered}`}>
        <div className={`container ${styles.registeredInner}`}>
          <div>
            <span className="eyebrow">{t("Company information")}</span>
            <h2>{t("Rooted in the Kingdom.")}</h2>
          </div>
          <div className={styles.details}>
            <div><span>{t("Registered name")}</span><p>{t(COMPANY.fullName)}</p></div>
            <div><span>{t("Head office")}</span><p>{t(COMPANY.address)}</p></div>
            <div><span>{t("Commercial registration")}</span><p>{COMPANY.crNumber}</p></div>
            <div><span>{t("VAT number")}</span><p>{COMPANY.vatNumber}</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
