import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Languages, Menu, Search, X } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { COMPANY } from "@/data/company";
import { MAIN_PRODUCTS } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Header.module.css";

const linkClass = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { isArabic, t, toggleLanguage } = useLanguage();

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [location.pathname]);

  const onSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
    setMobileOpen(false);
  };

  const closeMenu = () => {
    setMobileOpen(false);
    setProductsOpen(false);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">{t("Skip to content")}</a>
      <div className={styles.meta}>
        <div className={`container ${styles.metaInner}`}>
          <span>{t("Serving the MENA Region")}</span>
          <span>{t(COMPANY.fullName)}</span>
        </div>
      </div>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.logo} aria-label={`${t(COMPANY.fullName)} ${t("home")}`} onClick={closeMenu}>
            <img
              className={styles.brandImage}
              src="/logo.png"
              alt={t("Arabian Steel Products Factory")}
            />
          </Link>
          <button
            className={styles.burger}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="main-nav"
            aria-label={t(mobileOpen ? "Close navigation" : "Open navigation")}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav id="main-nav" className={`${styles.nav} ${mobileOpen ? styles.open : ""}`} aria-label={t("Main navigation")}>
            <NavLink to="/" end className={linkClass} onClick={closeMenu}>{t("Home")}</NavLink>
            <NavLink to="/about" className={linkClass} onClick={closeMenu}>{t("About us")}</NavLink>
            <div className={styles.item}>
              <button
                type="button"
                className={`${styles.link} ${styles.trigger} ${location.pathname.startsWith("/products") ? styles.active : ""}`}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                aria-controls="products-menu"
                onClick={() => setProductsOpen((value) => !value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setProductsOpen(false);
                    event.currentTarget.blur();
                  }
                }}
              >
                {t("Products & Services")} <ChevronDown aria-hidden="true" />
              </button>
              <div id="products-menu" className={`${styles.dropdown} ${productsOpen ? styles.dropdownOpen : ""}`}>
                <div className={styles.menuIntro}>
                  <span className="eyebrow">{t("Our expertise")}</span>
                  <p>{t("Integrated steel solutions, from engineering through fabrication and site services.")}</p>
                  <Link to="/products" className={styles.allLink} onClick={closeMenu}>{t("Explore all capabilities")} <ArrowUpRight aria-hidden="true" /></Link>
                </div>
                <div className={styles.menuList}>
                  {MAIN_PRODUCTS.map((product, index) => (
                    <Link key={product.id} to={`/products/${product.id}`} onClick={closeMenu}>
                      <span className={styles.menuNumber}>0{index + 1}</span>
                      <span>{t(product.title)}</span>
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <NavLink to="/manufacturing" className={linkClass} onClick={closeMenu}>{t("Manufacturing")}</NavLink>
            <NavLink to="/projects" className={linkClass} onClick={closeMenu}>{t("Projects")}</NavLink>
            <NavLink to="/clients" className={linkClass} onClick={closeMenu}>{t("Clients")}</NavLink>
            <NavLink to="/career" className={linkClass} onClick={closeMenu}>{t("Careers")}</NavLink>
            <NavLink to="/contact" className={`${linkClass({ isActive: location.pathname === "/contact" })} ${styles.contactLink}`} onClick={closeMenu}>{t("Contact us")} <ArrowUpRight aria-hidden="true" /></NavLink>
            <form className={styles.search} onSubmit={onSearch} role="search">
              <input aria-label={t("Search products and services")} placeholder={t("Search")} value={query} onChange={(event) => setQuery(event.target.value)} />
              <button type="submit" aria-label={t("Submit search")}><Search aria-hidden="true" /></button>
            </form>
            <button type="button" className={styles.languageToggle} onClick={toggleLanguage} aria-label={isArabic ? t("Switch to English") : "التبديل إلى العربية"}>
              <Languages aria-hidden="true" />
              <span>{isArabic ? "English" : "العربية"}</span>
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
