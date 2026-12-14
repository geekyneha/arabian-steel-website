import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import PageBanner from "@/components/common/PageBanner";
import { COMPANY } from "@/data/company";
import { IMAGES } from "@/data/imagery";
import useDocumentTitle from "@/hooks/useDocumentTitle";
import { useLanguage } from "@/context/LanguageContext";
import { getTelephoneHref, getWhatsAppHref } from "@/components/common/contactLinks";
import styles from "./Contact.module.css";

export default function Contact() {
  const { t } = useLanguage();
  useDocumentTitle("Contact us");
  const [submissionState, setSubmissionState] = useState("idle");
  const whatsappHref = getWhatsAppHref(
    COMPANY.phoneNumber,
    t("Hello, I would like to enquire about your products and services."),
  );

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSubmissionState("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      await response.json();

      if (!response.ok) {
        setSubmissionState("error");
        return;
      }

      form.reset();
      setSubmissionState("sent");
    } catch {
      setSubmissionState("error");
    }
  };

  return (
    <>
      <PageBanner title="Contact Arabian Steel" trail={[{ label: "Contact us" }]} image={IMAGES.process} eyebrow="Contact information" />
      <section className={`container ${styles.contact}`}>
        <div className={styles.details}>
          <span className="eyebrow">{t("Enquiry details")}</span>
          <h2>{t("Share your requirements.")}</h2>
          <p className="lead">{t("Send your project enquiry to our team using the form.")}</p>
          <div className={styles.address}>
            <span>{t("Head office")}</span>
            <p>{t(COMPANY.fullName)}<br />{t(COMPANY.address)}</p>
          </div>
          <div className={styles.registration}>
            <p><span>{t("Commercial registration")}</span>{COMPANY.crNumber}</p>
          </div>
          <p className={styles.contactPlaceholder}>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <a href={getTelephoneHref(COMPANY.phoneNumber)}>{t("Call now")}: {COMPANY.phoneNumber}</a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">{t("WhatsApp")}</a>
          </p>
        </div>
        <div className={styles.formColumn}>
          {submissionState === "sent" ? (
            <div className={styles.success} role="status">
              <span className="eyebrow">{t("Enquiry sent")}</span>
              <h3>{t("Thank you for contacting Arabian Steel.")}</h3>
              <p>{t("Your enquiry has been sent to our team.")}</p>
            </div>
          ) : (
            <form className={`form ${styles.form}`} onSubmit={submit}>
              <label className={styles.honeypot} aria-hidden="true">Website<input name="website" tabIndex="-1" autoComplete="off" /></label>
              <label>{t("Your name (required)")}<input name="name" autoComplete="name" required maxLength="120" /></label>
              <label>{t("Work email (required)")}<input name="email" type="email" autoComplete="email" required maxLength="254" /></label>
              <label>{t("Company")} <span className={styles.optional}>{t("Optional")}</span><input name="organization" autoComplete="organization" maxLength="160" /></label>
              <label>{t("How can we help? (required)")}<textarea name="message" rows="5" required minLength="10" maxLength="3000" /></label>
              <button className="btn" type="submit" disabled={submissionState === "sending"}>
                {submissionState === "sending" ? t("Sending enquiry…") : t("Send enquiry")}
                <ArrowUpRight aria-hidden="true" />
              </button>
              {submissionState === "error" ? (
                <p className={styles.formError} role="alert">
                  {t("We could not send your enquiry. Please try again or email")} <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
                </p>
              ) : (
                <p className={styles.formNote}>{t("Your details are sent securely to our enquiry team.")}</p>
              )}
            </form>
          )}
        </div>
      </section>
    </>
  );
}
