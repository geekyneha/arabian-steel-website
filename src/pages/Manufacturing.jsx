import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageBanner from "@/components/common/PageBanner";
import { MANUFACTURING_PRODUCTS } from "@/data/products";
import { IMAGES, MANUFACTURING_IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import useReveal from "@/hooks/useReveal";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Manufacturing.module.css";

const categories = ["Vessels & Tanks", "Process & Injection Skids", "Oilfield Equipment"];

export default function Manufacturing() {
  const { t } = useLanguage();
  useDocumentTitle("Manufacturing");
  const reveal = useReveal();

  return (
    <>
      <PageBanner title="Manufacturing" trail={[{ label: "Manufacturing" }]} image={IMAGES.workshop} eyebrow="Our manufacturing products" />
      <section className={`container ${styles.intro}`}>
        <span className="eyebrow">{t("Our Manufacturing Products")}</span>
        <p className="lead">{t("Arabian Steel specializes in the manufacturing and fabrication of industrial equipment and engineered solutions for the oil & gas, petrochemical and industrial sectors. We manufacture a range of vessels, tanks, process skids and specialized equipment to meet diverse project specifications and operational requirements.")}</p>
      </section>
      <section className={`section ${styles.catalog}`}>
        <div className={`container ${reveal.className}`} ref={reveal.ref}>
          {categories.map((category) => {
            const categoryProducts = MANUFACTURING_PRODUCTS.filter((product) => product.category === category);
            return (
              <section className={styles.category} key={category}>
                <div className={styles.categoryHeading}>
                  <span className="eyebrow">{t(category)}</span>
                  <h2>{t(category)}</h2>
                </div>
                <div className={styles.cardGrid}>
                  {categoryProducts.map((product, index) => (
                    <article key={product.id} className={styles.card}>
                      <Link to={`/products/${product.id}`} className={styles.image}>
                        <img src={MANUFACTURING_IMAGES[product.id]} alt={`${t(product.title)} manufactured by Arabian Steel`} loading="lazy" />
                        <span>{String(index + 1).padStart(2, "0")}</span>
                      </Link>
                      <div className={styles.cardCopy}>
                        <h3>{t(product.title)}</h3>
                        <p>{t(product.summary)}</p>
                        <Link to={`/products/${product.id}`} className="text-link">{t("View product")} <ArrowUpRight aria-hidden="true" /></Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
      <section className={styles.cta}>
        <div className="container">
          <span className="eyebrow">{t("Project enquiries")}</span>
          <h2>{t("Enquire about manufacturing and fabrication")}</h2>
          <Link to="/contact" className="btn btn--light">{t("Contact Arabian Steel")} <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
