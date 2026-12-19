import { useMemo, useState } from "react";
import PageBanner from "@/components/common/PageBanner";
import { CLIENT_LOGOS, IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Projects.module.css";

const PROJECTS = [
  {
    id: 1,
    title: "Staircase Fabrication and Installation",
    client: "Larsen & Toubro Limited",
    endUser: "Solar Independent Power Plant, Humaij",
    scope: "Fabrication and installation of a steel staircase.",
    category: "Solar Projects",
  },
  {
    id: 2,
    title: "Fabrication of Steel Jigs",
    client: "Larsen & Toubro Limited",
    endUser: "Solar Independent Power Plant, Humaij",
    scope: "Fabrication and installation of steel jigs.",
    category: "Solar Projects",
  },
  {
    id: 3,
    title: "Fabrication and Supply of Bolts",
    client: "SEPCO",
    endUser: "ARAMCO",
    scope: "Fabrication and supply of industrial bolts.",
    category: "ARAMCO Projects",
  },
  {
    id: 4,
    title: "Wire Mesh and C-Channel Supply",
    client: "Larsen & Toubro Limited",
    endUser: "Solar Independent Power Plant",
    scope: "Fabrication and supply of wire mesh and C-channel sections.",
    category: "Solar Projects",
  },
  {
    id: 5,
    title: "Site Fabrication and Installation",
    client: "Larsen & Toubro Limited",
    endUser: "Solar Independent Power Plant",
    scope: "Fabrication and on-site installation work.",
    category: "Solar Projects",
  },
  {
    id: 6,
    title: "Puddle Flange Fabrication and Supply",
    client: "Welspun Pipes Company LLC",
    endUser: "Welspun Plant, Dammam",
    scope: "Fabrication and supply of puddle flange components.",
    category: "Industrial Projects",
  },
  {
    id: 7,
    title: "Embedment Plate Fabrication",
    client: "Majid Steel Industrial Company",
    endUser: "ARAMCO",
    scope: "Fabrication and supply of embedment plates.",
    category: "ARAMCO Projects",
  },
  {
    id: 8,
    title: "J-Bolt Fabrication and Supply",
    client: "Larsen & Toubro Limited",
    endUser: "Solar Independent Power Plant",
    scope: "Fabrication and supply of J-bolts.",
    category: "Solar Projects",
  },
  {
    id: 9,
    title: "OHTL Fabrication Materials",
    client: "Larsen & Toubro Limited",
    endUser: "Solar Independent Power Plant",
    scope: "Fabrication and supply of MS fabrication materials for OHTL.",
    category: "Solar Projects",
  },
  {
    id: 10,
    title: "Industrial Ladder Fabrication",
    client: "Branch of Sinohydro Corporation Limited",
    endUser: "ARAMCO",
    scope: "Fabrication and supply of steel ladders.",
    category: "ARAMCO Projects",
  },
  {
    id: 11,
    title: "C-Channel Fabrication and Supply",
    client: "Larsen & Toubro Limited",
    endUser: "Solar Independent Power Plant",
    scope: "Fabrication and supply of single and double C-channel sections.",
    category: "Solar Projects",
  },
];

const FILTERS = [
  "All",
  "Solar Projects",
  "ARAMCO Projects",
  "Industrial Projects",
];

export default function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        (project) =>
          activeFilter === "All" || project.category === activeFilter,
      ),
    [activeFilter],
  );
  useDocumentTitle("Projects");

  return (
    <>
      <PageBanner
        title="Projects"
        trail={[{ label: "Projects" }]}
        image={IMAGES.project}
        eyebrow="Project information"
      />
      <section className={`container ${styles.intro}`}>
        <div>
          <span className="eyebrow">{t("Project directory")}</span>
          <h2>{t("Project experience")}</h2>
        </div>
        <p className="lead">
          {t(
            "Selected fabrication, supply and installation work completed for leading industrial clients and major energy projects across Saudi Arabia.",
          )}
        </p>
      </section>
      <section
        className={`section ${styles.partners}`}
        aria-labelledby="project-partners-heading"
      >
        <div className="container">
          <div className={styles.partnersHeading}>
            <div>
              <span className="eyebrow">{t("Project partners")}</span>
              <h2 id="project-partners-heading">
                {t("Organizations we have worked with")}
              </h2>
            </div>
            <p>
              {t(
                "Selected clients and industry partners across energy, infrastructure and manufacturing.",
              )}
            </p>
          </div>
          <div className={styles.logoGrid}>
            {CLIENT_LOGOS.map((client) => (
              <article className={styles.logoCard} key={client.name}>
                <div
                  className={`${styles.logoFrame} ${client.name === "Larsen & Toubro" ? styles.darkLogoFrame : ""}`}
                >
                  <img src={client.src} alt="" loading="lazy" />
                </div>
                <span>{client.name}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`section ${styles.listing}`}>
        <div className="container">
          <div className={styles.listingHeading}>
            <div>
              <span className="eyebrow">{t("Project references")}</span>
              <h2>{t("Selected project experience")}</h2>
            </div>
            <p>
              {t("A selection of fabrication, supply and installation work.")}
            </p>
          </div>
          <div className={styles.stats} aria-label={t("Project summary")}>
            <div>
              <strong>11</strong>
              <span>{t("Reference projects")}</span>
            </div>
            <div>
              <strong>5</strong>
              <span>{t("Principal clients")}</span>
            </div>
            <div>
              <strong>3</strong>
              <span>{t("Project sectors")}</span>
            </div>
          </div>
          <div
            className={styles.filters}
            aria-label={t("Filter project profiles")}
          >
            <span>{t("Filter by project")}</span>
            <div role="group" aria-label={t("Project category")}>
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={activeFilter === filter ? styles.selected : ""}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {t(filter === "All" ? "All projects" : filter)}
                </button>
              ))}
            </div>
          </div>
          {filteredProjects.length ? (
            <ol className={styles.projectList}>
              {filteredProjects.map((project) => (
                <li className={styles.projectItem} key={project.id}>
                  <span className={styles.projectNumber}>
                    {String(project.id).padStart(2, "0")}
                  </span>
                  <div className={styles.projectDetails}>
                    <span className={styles.projectCategory}>
                      {t(project.category)}
                    </span>
                    <h3>{t(project.title)}</h3>
                    <p>{t(project.scope)}</p>
                  </div>
                  <dl className={styles.projectMeta}>
                    <div>
                      <dt>{t("Client")}</dt>
                      <dd>{t(project.client)}</dd>
                    </div>
                    <div>
                      <dt>{t("End user")}</dt>
                      <dd>{t(project.endUser)}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          ) : (
            <div className={styles.empty}>
              <span>
                {t(activeFilter === "All" ? "Project profiles" : activeFilter)}
              </span>
              <h3>
                {t("No approved project profiles have been published yet.")}
              </h3>
              <p>{t("No project records are currently available.")}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
