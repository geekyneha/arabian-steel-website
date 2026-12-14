import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { COMPANY } from "@/data/company";
import { SITE_ORIGIN, SOCIAL_IMAGE } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const PAGE_DESCRIPTIONS = {
  "/": "Arabian Steel manufactures structural steel, storage tanks, skids and process equipment for oil and gas, petrochemical and industrial projects across the MENA region.",
  "/about": "Learn about Arabian Steel Products Factory, its engineering-led industrial manufacturing capabilities, mission, vision and values across the MENA region.",
  "/products": "Explore structural steel, storage tanks, process skids, process equipment, cladding and plant maintenance services from Arabian Steel.",
  "/manufacturing": "Discover Arabian Steel's manufactured pressure vessels, storage tanks, process skids and specialized industrial equipment for MENA projects.",
  "/projects": "Explore Arabian Steel's project capabilities in structural steel, storage tanks, process equipment and industrial services across MENA.",
  "/clients": "Arabian Steel supports oil and gas, power, water and industrial sectors with engineered steel products and fabrication services across MENA.",
  "/career": "Explore career information and engineering, fabrication, quality and site maintenance opportunities at Arabian Steel.",
  "/contact": "Contact Arabian Steel Products Factory to discuss structural steel, storage tank, process skid and industrial equipment enquiries.",
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

export default function useDocumentTitle(title) {
  const { t } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const companyName = t(COMPANY.fullName);
    const pageTitle = title ? `${t(title)} | ${companyName}` : companyName;
    const isSearch = pathname === "/search";
    const isMissing = title === "Page not found";
    const productPath = pathname.startsWith("/products/") && title;
    const description = PAGE_DESCRIPTIONS[pathname]
      ?? (pathname.startsWith("/about/")
        ? PAGE_DESCRIPTIONS["/about"]
        : undefined)
      ?? (productPath
        ? `${t(title)} from Arabian Steel: engineered products and fabrication services for projects across the MENA region.`
        : PAGE_DESCRIPTIONS["/"]);
    const canonicalPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

    document.title = pageTitle;
    setMeta("name", "description", t(description));
    setMeta("name", "robots", isSearch || isMissing ? "noindex,follow" : "index,follow");
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", t(description));
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", companyName);
    setMeta("property", "og:url", `${SITE_ORIGIN}${canonicalPath}`);
    setMeta("property", "og:image", SOCIAL_IMAGE);
    setMeta("property", "og:image:alt", "Illustrative industrial steel manufacturing facility");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", t(description));
    setMeta("name", "twitter:image", SOCIAL_IMAGE);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (isSearch || isMissing) {
      canonical?.remove();
      return;
    }
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = `${SITE_ORIGIN}${canonicalPath}`;
  }, [title, pathname, t]);
}
