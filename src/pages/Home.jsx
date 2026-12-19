import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "@/components/home/Hero";
import { COMPANY, VISION_MISSION } from "@/data/company";
import { MAIN_PRODUCTS } from "@/data/products";
import { CLIENT_LOGOS, PRODUCT_IMAGES } from "@/data/imagery";
import { useLanguage } from "@/context/LanguageContext";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import styles from "./Home.module.css";

const productImages = PRODUCT_IMAGES;

const TECHNICAL_NOTES = {
  structural: [
    [
      "Engineering",
      "In-house engineering team working to international codes and standards.",
    ],
    [
      "Processing",
      "CNC machines linked directly to engineering for accurate processing.",
    ],
    [
      "Scope",
      "Design, connection design, detailing, fabrication, surface treatment, supply and delivery.",
    ],
  ],
  tanks: [
    [
      "Design and execution",
      "Engineering support from pre-bid design through project execution.",
    ],
    ["Codes stated", "API, ASME, AWWA and UL."],
    [
      "Configurations",
      "Cone roof, dome roof, internal and external floating roof, and open top tanks.",
    ],
  ],
  skids: [
    [
      "Integration",
      "Designed, developed, manufactured, installed and integrated.",
    ],
    ["Verification", "Skids are integrated and tested before shipment."],
    ["Applications", "Upstream, midstream and downstream oil and gas."],
  ],
  "process-equipment": [
    [
      "Engineering and fabrication",
      "Complete design, detail engineering and fabrication.",
    ],
    [
      "Testing and treatment",
      "Non-destructive testing (NDT) and post-weld heat treatment (PWHT).",
    ],
    [
      "Equipment",
      "Pressure vessels, shell and tube heat exchangers, tanks, ducts, stacks and piping.",
    ],
  ],
  "weld-overlay": [
    [
      "Application",
      "Weld overlay cladding for vessel internal surfaces, nozzles and pipework.",
    ],
  ],
  "plant-maintenance": [
    [
      "Site scope",
      "Design, fabrication, assembly and erection at site for shutdown and maintenance activities.",
    ],
    [
      "Repair references",
      "Pressure vessel repair and modification (ASME “R” stamp); storage tank repair and modification (API 653).",
    ],
    [
      "Services",
      "Heat exchanger maintenance and repair; air cooler, column, pipeline, flare and stack work.",
    ],
  ],
};

export default function Home() {
  const { t } = useLanguage();
  useDocumentTitle();
  const [selectedId, setSelectedId] = useState(MAIN_PRODUCTS[0].id);
  const selectedProduct =
    MAIN_PRODUCTS.find((product) => product.id === selectedId) ??
    MAIN_PRODUCTS[0];

  return (
    <>
      <Hero />

      <section
        className={styles.clientStrip}
        aria-labelledby="home-client-heading"
      >
        <div className={`container ${styles.clientStripInner}`}>
          <div className={styles.clientStripHeading}>
            <span className="eyebrow">{t("Selected clients")}</span>
            <h2 id="home-client-heading">{t("Clients we have worked with")}</h2>
          </div>
          <div className={styles.clientLogoViewport}>
            <div className={styles.clientStripTrack} aria-hidden="true">
              {[0, 1].map((group) => (
                <div className={styles.clientLogoGroup} key={group}>
                  {CLIENT_LOGOS.map((client) => (
                    <div className={`${styles.clientLogo} ${client.name === "Larsen & Toubro" ? styles.darkClientLogo : ""}`} key={client.name}>
                      <img src={client.src} alt="" loading="lazy" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="introduction" className={`container ${styles.introduction}`}>
        <div className={styles.introLead}>
          <span className="eyebrow">{t("Company profile")}</span>
          <h2>{t(COMPANY.fullName)}</h2>
        </div>
        <div className={styles.introCopy}>
          <p className="lead">{t(COMPANY.description)}</p>
          <p>{t(VISION_MISSION.mission)}</p>
          <Link to="/about" className="text-link">
            {t("Company information")} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.companyFacts}>
          <div>
            <span>{t("Head office")}</span>
            <p>{t(COMPANY.address)}</p>
          </div>
        </div>
      </section>

      <section className={`section section--alt ${styles.products}`}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t("Products and services")}</span>
              <h2>{t("Areas of Operation")}</h2>
            </div>
            <p>{t(COMPANY.description)}</p>
          </div>
          <div className={styles.productLayout}>
            <nav
              className={styles.productNav}
              aria-label={t("Product divisions")}
            >
              {MAIN_PRODUCTS.map((product) => (
                <button
                  type="button"
                  key={product.id}
                  className={
                    selectedProduct.id === product.id
                      ? styles.productSelected
                      : ""
                  }
                  aria-pressed={selectedProduct.id === product.id}
                  onClick={() => setSelectedId(product.id)}
                >
                  <span>{t(product.title)}</span>
                  <ArrowUpRight aria-hidden="true" />
                </button>
              ))}
              <Link to="/products" className={styles.productIndex}>
                {t("All products & services")}{" "}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </nav>
            <article className={styles.productDetail}>
              <img
                src={productImages[selectedProduct.id]}
                alt={`${t(selectedProduct.title)}; ${t("Representative industrial imagery")}`}
                loading="lazy"
              />
              <div className={styles.detailBody}>
                <div className={styles.detailHeading}>
                  <div>
                    <span className="eyebrow">
                      {t(selectedProduct.subtitle)}
                    </span>
                    <h3>{t(selectedProduct.title)}</h3>
                  </div>
                  <Link
                    to={`/products/${selectedProduct.id}`}
                    aria-label={`${t("View")} ${t(selectedProduct.title)}`}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
                <p className={styles.summary}>
                  {t(selectedProduct.summary ?? selectedProduct.intro[0])}
                </p>
                <ul className={styles.detailList}>
                  {selectedProduct.items.slice(0, 5).map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
                <Link
                  to={`/products/${selectedProduct.id}`}
                  className="text-link"
                >
                  {t("View division details")}{" "}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={`section ${styles.technical}`}>
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t("Engineering and execution")}</span>
              <h2>{t("Scope, materials and standards")}</h2>
            </div>
            <p>
              {t(
                "Scope, product names and code references below are taken from the current product information.",
              )}
            </p>
          </div>
          <div className={styles.technicalLayout}>
            <div className={styles.technicalImage}>
              <video
                className={styles.workshopVideo}
                controls
                playsInline
                preload="metadata"
                aria-label={t("Workshop video")}
              >
                <source src="/videos/workshop.mp4" type="video/mp4" />
                {t("Your browser does not support video playback.")}
              </video>
              <span>{t("Workshop footage")}</span>
            </div>
            <div>
              {MAIN_PRODUCTS.map((product) => (
                <details className={styles.technicalItem} key={product.id}>
                  <summary>
                    <span>{t(product.title)}</span>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{product.intro.map((text) => t(text)).join(" ")}</p>
                  <dl>
                    {TECHNICAL_NOTES[product.id].map(([label, value]) => (
                      <div key={label}>
                        <dt>{t(label)}</dt>
                        <dd>{t(value)}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link to={`/products/${product.id}`} className="text-link">
                    {t("Product details")} <ArrowUpRight aria-hidden="true" />
                  </Link>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.market}`}>
        <div className="container">
          <div className={styles.marketIntro}>
            <span className="eyebrow">
              {t("Markets and company direction")}
            </span>
            <h2>{t("Serving the MENA Region")}</h2>
            <p>{t(VISION_MISSION.vision)}</p>
          </div>
          <div className={styles.marketDetails}>
            <div className={styles.regionPanel}>
              <span>{t("Regional coverage")}</span>
              <p>
                {t("Middle East")} <span aria-hidden="true">·</span>{" "}
                {t("North Africa")}
              </p>
              <small>
                {t(
                  "Talk to our team about project requirements and delivery locations across the region.",
                )}
              </small>
            </div>
            <div>
              <span>{t("Industries served")}</span>
              <p>{t("Oil and gas · Power · Water · Industrial")}</p>
            </div>
            <div>
              <span>{t("Quality approach")}</span>
              <p>
                {t(
                  "Strict quality control, engineering competence and a customer-focused approach.",
                )}
              </p>
            </div>
            <Link to="/about" className="text-link">
              {t("About the company")} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
