import { useEffect } from "react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";

export default function useDocumentTitle(title) {
  const { t } = useLanguage();
  useEffect(() => {
    const companyName = t(COMPANY.fullName);
    document.title = title ? `${t(title)} | ${companyName}` : companyName;
  }, [title, t]);
}
