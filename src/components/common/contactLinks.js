export function getTelephoneHref(phoneNumber = "") {
  if (typeof phoneNumber !== "string") return "";
  const internationalNumber = phoneNumber.replace(/[^\d+]/g, "");
  if (!internationalNumber) return "";
  return `tel:${internationalNumber}`;
}

export function getWhatsAppHref(phoneNumber = "", message = "") {
  if (typeof phoneNumber !== "string") return "";
  const internationalNumber = phoneNumber.replace(/\D/g, "");
  if (!internationalNumber) return "";
  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`;
}
