import { useSearchParams } from "react-router-dom";
import PageBanner from "@/components/common/PageBanner";
import ProductGrid from "@/components/common/ProductGrid";
import { PRODUCTS, MANUFACTURING_PRODUCTS, searchProducts } from "@/data/products";
import { IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { useLanguage } from "@/context/LanguageContext";

export default function SearchResults() {
  const { isArabic, t } = useLanguage();
  const [params] = useSearchParams();
  const q = params.get("q") ?? "";
  const results = isArabic
    ? q.trim() ? [...PRODUCTS, ...MANUFACTURING_PRODUCTS].filter((product) => [product.title, product.subtitle, product.summary, ...product.intro, ...(product.items ?? [])].filter(Boolean).some((value) => t(value).toLowerCase().includes(q.trim().toLowerCase()))) : []
    : searchProducts(q);
  useDocumentTitle("Search");

  return (
    <>
      <PageBanner title={isArabic ? `نتائج البحث عن «${q || t("all capabilities")}»` : `Results for “${q || "all capabilities"}”`} trail={[{ label: "Search" }]} image={IMAGES.process} eyebrow="Search" />
      <div className="container section">
        {results.length ? (
          <>
            <p className="lead">{isArabic ? `تم العثور على ${results.length} نتائج مطابقة لبحثك.` : `${t("Found")} ${results.length} ${t(results.length === 1 ? "capability" : "capabilities")} ${t("matching your search.")}`}</p>
            <ProductGrid products={results} />
          </>
        ) : (
          <div className="placeholder">{t("Nothing matches that search. Try a product or service such as structural steel, tanks or skids.")}</div>
        )}
      </div>
    </>
  );
}
