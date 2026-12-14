import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import StickyContact from "@/components/common/StickyContact";
import { useLanguage } from "@/context/LanguageContext";

export default function Layout() {
  const { t } = useLanguage();
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <Suspense fallback={<div className="container section">{t("Loading…")}</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <StickyContact />
    </>
  );
}
