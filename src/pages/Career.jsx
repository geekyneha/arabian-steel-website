import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import PageBanner from "@/components/common/PageBanner";
import { CAREER_CATEGORIES } from "@/data/company";
import { IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Career.module.css";

const OPENINGS = [];

export default function Career() {
  const { t } = useLanguage();
  useDocumentTitle("Careers");
  const [keywords, setKeywords] = useState("");
  const [category, setCategory] = useState("");
  const [filters, setFilters] = useState({ keywords: "", category: "" });
  const [searched, setSearched] = useState(false);
  const matches = useMemo(
    () =>
      OPENINGS.filter((opening) => {
        const text =
          `${opening.title} ${opening.category} ${opening.location}`.toLowerCase();
        return (
          text.includes(filters.keywords.toLowerCase()) &&
          (!filters.category || opening.category === filters.category)
        );
      }),
    [filters],
  );

  const reset = () => {
    setKeywords("");
    setCategory("");
    setFilters({ keywords: "", category: "" });
    setSearched(false);
  };

  const submit = (event) => {
    event.preventDefault();
    setFilters({ keywords: keywords.trim(), category });
    setSearched(true);
  };

  return (
    <>
      <PageBanner
        title="Careers"
        trail={[{ label: "Careers" }]}
        image={IMAGES.career}
        eyebrow="Career information"
      />
      <section className={`container ${styles.intro}`}>
        <div>
          <span className="eyebrow">{t("Careers at Arabian Steel")}</span>
          <h2>{t("Current opportunities")}</h2>
        </div>
        <p className="lead">
          {t(
            "No current vacancy information has been provided. Available positions will be listed here when confirmed.",
          )}
        </p>
      </section>
      <section className={styles.jobs}>
        <div className="container">
          <div className={styles.heading}>
            <div>
              <span className="eyebrow">{t("Opportunities")}</span>
              <h2>{t("Search current openings")}</h2>
            </div>
            <p>
              {t("Search current openings by role keywords or area of work.")}
            </p>
          </div>
          <form className={styles.searchForm} onSubmit={submit}>
            <label>
              {t("Keywords")}
              <input
                aria-label={t("Keywords")}
                placeholder={t("Job title or keyword")}
                value={keywords}
                onChange={(event) => setKeywords(event.target.value)}
              />
            </label>
            <label>
              {t("Area of work")}
              <select
                aria-label={t("Area of work")}
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">{t("All areas")}</option>
                {CAREER_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {t(item)}
                  </option>
                ))}
              </select>
            </label>
            <div className={styles.actions}>
              <button className="btn" type="submit">
                <Search aria-hidden="true" /> {t("Search roles")}
              </button>
              <button
                className={`btn btn--outline ${styles.clear}`}
                type="button"
                onClick={reset}
              >
                <X aria-hidden="true" /> {t("Clear")}
              </button>
            </div>
          </form>
          <div className={styles.results} aria-live="polite">
            {matches.length ? (
              matches.map((opening) => (
                <article key={opening.id}>{opening.title}</article>
              ))
            ) : (
              <>
                <span>
                  {t(searched ? "Search results" : "Current openings")}
                </span>
                <h3>{t("No open positions are listed at this time.")}</h3>
                <p>{t("Please check back later for new opportunities.")}</p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
