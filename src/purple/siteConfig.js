const pending = (label) => `À compléter avant publication — ${label}`;

const legalName = String(import.meta.env.VITE_LEGAL_NAME || "").trim();
const legalForm = String(import.meta.env.VITE_LEGAL_FORM || "").trim();
const legalAddress = String(import.meta.env.VITE_LEGAL_ADDRESS || "").trim();
const legalRegistration = String(import.meta.env.VITE_LEGAL_REGISTRATION || "").trim();
const legalEmail = String(import.meta.env.VITE_LEGAL_EMAIL || "").trim();
const legalPhone = String(import.meta.env.VITE_LEGAL_PHONE || "").trim();
const privacyEmail = String(import.meta.env.VITE_PRIVACY_EMAIL || legalEmail).trim();
const retentionMonths = String(import.meta.env.VITE_CONTACT_RETENTION_MONTHS || "").trim();

export const corporateIdentity = Object.freeze({
  name: "Purple Orchid Group S.à r.l.",
  form: "Société à responsabilité limitée (Luxembourg)",
  address: "14, rue de la Fonderie, L-1531 Luxembourg",
  registration: "RCS Luxembourg B315464",
  permit: "10202578 / 0",
  website: "https://www.purpleorchidgroup.com/",
});
const identityMatches = (value, canonical) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "") === canonical.toLowerCase().replace(/[^a-z0-9]/g, "");

export const siteConfig = {
  legalName: corporateIdentity.name,
  legalForm: corporateIdentity.form,
  legalAddress: corporateIdentity.address,
  legalRegistration: corporateIdentity.registration,
  businessPermit: corporateIdentity.permit,
  legalEmail: legalEmail || pending("e-mail public"),
  legalPhone: legalPhone || pending("téléphone public"),
  privacyEmail: privacyEmail || pending("contact vie privée"),
  retentionMonths: retentionMonths || pending("durée de conservation"),
  isLaunchReady: Boolean(
    identityMatches(legalName, corporateIdentity.name) && legalForm && identityMatches(legalAddress, corporateIdentity.address) && identityMatches(legalRegistration, corporateIdentity.registration) && legalEmail && legalPhone && privacyEmail && /^\d{1,2}$/.test(retentionMonths),
  ),
};
