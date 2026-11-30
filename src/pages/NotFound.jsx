import { Link } from "react-router-dom";
import PageBanner from "@/components/common/PageBanner";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  useDocumentTitle("Page not found");
  return (
    <>
      <PageBanner title="Page not found" />
      <div className="container section">
        <p className="lead">{t("The page you are looking for does not exist.")}</p>
        <Link to="/" className="btn">{t("Back to home")}</Link>
      </div>
    </>
  );
}
