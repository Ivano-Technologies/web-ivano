export const CONTACT_EMAIL = "hi@ivanotechnologies.com";
export const SUPPORT_EMAIL = "support@ivanotechnologies.com";
/** Same mailbox as SUPPORT_EMAIL: Paystack / payment disputes and data requests. */
export const DISPUTES_EMAIL = SUPPORT_EMAIL;

/** Kezie lock: never FCT or dashed forms (not "Abuja – FCT", not "Abuja-FCT"). */
export const LOCATION = "Abuja Nigeria";

/**
 * TODO: set to the go-live date on the day Terms, Refunds and Privacy ship.
 * Do not put a placeholder in the rendered copy.
 */
export const LEGAL_LAST_UPDATED = "9 November 2026";

/** Home hero tagline: sub line under the H1, not the H1 itself. */
export const HERO_TAGLINE =
  "Software products and technology services for growing businesses";

export const PHONES = [
  { display: "+234 806 784 4858", href: "tel:+2348067844858" },
  { display: "+234 903 223 3420", href: "tel:+2349032233420" },
] as const;

/**
 * Registered/office postal address parts. SITE.legalAddress (Privacy Policy
 * only) is built from this so it cannot drift.
 * FCT is allowed here; the LOCATION lock does not apply.
 * Do not use the street parts on other public pages or in JSON-LD.
 */
export const POSTAL_ADDRESS = {
  streetAddress: "Shop B18, Saham Plaza, No. 10 Alexandria Crescent",
  addressLocality: "Wuse 2, Abuja",
  addressRegion: "FCT",
  addressCountry: "Nigeria",
} as const;

export const LEGAL_ADDRESS =
  `${POSTAL_ADDRESS.streetAddress}, ${POSTAL_ADDRESS.addressLocality}, ${POSTAL_ADDRESS.addressRegion}, ${POSTAL_ADDRESS.addressCountry}` as const;

/** Short public line for pages other than Privacy. */
export const PUBLIC_ADDRESS_LINE =
  "Ivano Technologies Ltd, RC 9326735, Abuja, Nigeria" as const;

export const SITE = {
  name: "Ivano Technologies",
  legalName: "IVANO TECHNOLOGIES LTD",
  rc: "RC 9326735",
  description:
    "Software, IT and consultancy for Nigerian organisations. Products and technology services from Ivano Technologies, Abuja.",
  email: CONTACT_EMAIL,
  supportEmail: SUPPORT_EMAIL,
  disputesEmail: DISPUTES_EMAIL,
  phoneDisplay: PHONES[0].display,
  phoneHref: PHONES[0].href,
  phoneAltDisplay: PHONES[1].display,
  phoneAltHref: PHONES[1].href,
  socialHandle: "@techivano",
  webDisplay: "www.ivanotechnologies.com",
  webHref: "https://www.ivanotechnologies.com",
  location: LOCATION,
  /** City line on About. */
  officeArea: "Abuja, Nigeria",
  /** Contact page Office line. */
  contactOffice: "Abuja, Nigeria",
  /**
   * Registered/office postal address. Use on Privacy only.
   * FCT is allowed here; the LOCATION lock does not apply to this line.
   */
  legalAddress: LEGAL_ADDRESS,
  /** Short public address for Terms, Refunds, Cookies and similar footers. */
  publicAddressLine: PUBLIC_ADDRESS_LINE,
  // ?v=5: fresh CDN cache key for the v2.4 profile (RC 9326735).
  pdfHref: "/company-profile.pdf?v=5",
  pdfFilename: "Ivano Technologies Company Profile.pdf",
  pdfLabel: "Company profile (PDF)",
  incorporated: "Incorporated 27 January 2026 (Corporate Affairs Commission)",
  copyright: "© 2026 Ivano Technologies Ltd · RC 9326735",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
] as const;

export const FOOTER_EXPLORE = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOCIAL_LINKS = [
  {
    name: "X",
    label: "X",
    href: "https://x.com/techivano",
  },
  {
    name: "Instagram",
    label: "Instagram",
    href: "https://www.instagram.com/techivano/",
  },
  {
    name: "YouTube",
    label: "YouTube",
    href: "https://www.youtube.com/@techivano",
  },
  {
    name: "Facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61588362925973",
  },
] as const;

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/refunds", label: "Refunds" },
  { href: "/cookies", label: "Cookies" },
] as const;
