import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageBanner from "@/components/common/PageBanner";
import { COMPANY, COMPANY_VALUES, VISION_MISSION } from "@/data/company";
import { IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import useReveal from "@/hooks/useReveal";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./About.module.css";

const TABS = [
  { id: "overview", label: "Company Overview" },
  { id: "mission", label: "Our Mission" },
  { id: "vision", label: "Our Vision" },
  { id: "values", label: "Our Values" },
];

export default function About() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState("overview");
  const reveal = useReveal();
  useDocumentTitle("About us");
  const content = {
    overview: {
      title: "Company Overview",
      body: COMPANY.description,
    },
    mission: {
      title: "Our Mission",
      body: VISION_MISSION.mission,
    },
    vision: {
      title: "Our Vision",
      body: VISION_MISSION.vision,
    },
  };

  return (
    <>
      <PageBanner title="About Arabian Steel" trail={[{ label: "About us" }]} image={IMAGES.workshop} eyebrow="Company information" />
      <section className={`container ${styles.overview} ${reveal.className}`} ref={reveal.ref}>
        <div>
          <span className="eyebrow">{t(COMPANY.fullName)}</span>
          <h2>{t("Structural steel and industrial services across the MENA region.")}</h2>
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
            <p>{t("Our vision and mission shape how we support clients and industry across the MENA region.")}</p>
          </div>
          <div className={styles.tabs} role="tablist" aria-label={t("Company information")}>
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                id={`about-tab-${item.id}`}
                className={current === item.id ? styles.on : ""}
                role="tab"
                aria-selected={current === item.id}
                aria-controls="about-panel"
                tabIndex={current === item.id ? 0 : -1}
                onClick={() => setCurrent(item.id)}
                onKeyDown={(event) => {
                  const index = TABS.findIndex((tab) => tab.id === item.id);
                  const direction = document.documentElement.dir === "rtl" ? -1 : 1;
                  let nextIndex;
                  if (event.key === "Home") nextIndex = 0;
                  else if (event.key === "End") nextIndex = TABS.length - 1;
                  else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    const step = event.key === "ArrowRight" ? direction : -direction;
                    nextIndex = (index + step + TABS.length) % TABS.length;
                  }
                  if (nextIndex !== undefined) {
                    event.preventDefault();
                    const nextTab = TABS[nextIndex];
                    setCurrent(nextTab.id);
                    document.getElementById(`about-tab-${nextTab.id}`)?.focus();
                  }
                }}
              >
                {t(item.label)}
              </button>
            ))}
          </div>
          <div id="about-panel" role="tabpanel" aria-labelledby={`about-tab-${current}`} tabIndex={0}>
            {current === "values" ? (
              <article className={`${styles.statement} ${styles.valuesPanel}`}>
                <span>04</span>
                <div>
                  <h3>{t("Our Values")}</h3>
                  <ul>
                    {COMPANY_VALUES.map(([title, description]) => (
                      <li key={title}><strong>{t(title)}</strong><p>{t(description)}</p></li>
                    ))}
                  </ul>
                </div>
              </article>
            ) : (
              <article className={styles.statement}>
                <span>{current === "overview" ? "01" : current === "mission" ? "02" : "03"}</span>
                <div>
                  <h3>{t(content[current].title)}</h3>
                  <p>{t(content[current].body)}</p>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className={`section section--dark ${styles.registered}`}>
        <div className={`container ${styles.registeredInner}`}>
          <div>
            <span className="eyebrow">{t("Company information")}</span>
            <h2>{t("Headquartered in Tarut. Serving MENA.")}</h2>
          </div>
          <div className={styles.details}>
            <div><span>{t("Registered name")}</span><p>{t(COMPANY.fullName)}</p></div>
            <div><span>{t("Head office")}</span><p>{t(COMPANY.address)}</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
