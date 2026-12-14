import { ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageBanner from "@/components/common/PageBanner";
import ProductSidebar from "@/components/products/ProductSidebar";
import { getProductById, MAIN_PRODUCTS, SKID_PRODUCTS } from "@/data/products";
import { IMAGES, PRODUCT_IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import useReveal from "@/hooks/useReveal";
import { useLanguage } from "@/context/LanguageContext";
import NotFound from "./NotFound";
import styles from "./ProductDetail.module.css";

const productImages = PRODUCT_IMAGES;
const bannerImages = {
  structural: IMAGES.structure,
  tanks: IMAGES.tanks,
  skids: IMAGES.process,
  "process-equipment": IMAGES.engineering,
  "weld-overlay": IMAGES.workshop,
  "plant-maintenance": IMAGES.maintenance,
};

export default function ProductDetail() {
  const { t } = useLanguage();
  const { productId } = useParams();
  const product = getProductById(productId);
  const reveal = useReveal();
  useDocumentTitle(product?.title ?? "Page not found");
  if (!product) return <NotFound />;

  const trail = [{ label: "Products & Services", to: "/products" }];
  if (product.parent) trail.push({ label: getProductById(product.parent)?.title ?? "Products", to: `/products/${product.parent}` });
  trail.push({ label: product.title });
  const rootProduct = product.parent ? getProductById(product.parent) : product;
  const related = MAIN_PRODUCTS.filter((item) => item.id !== rootProduct.id).slice(0, 3);
  const skidDetails = rootProduct.id === "skids" ? SKID_PRODUCTS : [];

  return (
    <>
      <PageBanner title={product.title} trail={trail} image={bannerImages[rootProduct.id] ?? IMAGES.process} eyebrow={product.subtitle} />
      <section className={`container ${styles.overview} ${reveal.className}`} ref={reveal.ref}>
        <ProductSidebar product={product} />
        <div className={styles.content}>
          <span className="eyebrow">{t(product.subtitle)}</span>
          {product.intro.map((text, index) => <p key={text} className={index === 0 ? "lead" : ""}>{t(text)}</p>)}
          <div className={styles.image}><img src={productImages[rootProduct.id]} alt={t("Industrial fabrication")} loading="lazy" /></div>
          <div className={styles.specifications}>
            <span className="eyebrow">{t(product.items.length > 1 ? "Products & scope" : "Service scope")}</span>
            <h2>{t(product.parent ? "In this range" : "Products, services and applications")}</h2>
            <table>
              <thead><tr><th scope="col">{t("No.")}</th><th scope="col">{t("Product / service")}</th></tr></thead>
              <tbody>{product.items.map((item, index) => <tr key={item}><td>{String(index + 1).padStart(2, "0")}</td><td>{t(item)}</td></tr>)}</tbody>
            </table>
          </div>
          {skidDetails.length > 0 && (
            <section className={styles.subProducts}>
              <span className="eyebrow">{t("Skid product details")}</span>
              <h2>{t("Specialized skid systems")}</h2>
              <div>{skidDetails.map((item) => (
                <Link key={item.id} to={`/products/${item.id}`}>
                  <span><strong>{t(item.title)}</strong><small>{t(item.summary ?? item.intro[0])}</small></span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}</div>
            </section>
          )}
          <div className={styles.productCta}>
            <div><span className="eyebrow">{t("Product enquiry")}</span><h2>{t("Contact Arabian Steel")}</h2></div>
            <Link to="/contact" className="btn">{t("View contact information")} <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          {related.length > 0 && (
            <div className={styles.related}>
              <span className="eyebrow">{t("Related capabilities")}</span>
              <div>{related.map((item) => <Link key={item.id} to={`/products/${item.id}`}>{t(item.title)}<ArrowUpRight aria-hidden="true" /></Link>)}</div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
