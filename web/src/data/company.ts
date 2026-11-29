/**
 * Contact details used across the site.
 * index.html has its own copy of the primary number in the SEO data —
 * update it there too.
 */
export interface PhoneNumber {
  label: string;
  display: string;
  /** International format without spaces, used for tap-to-call links. */
  e164: string;
}

export const PRIMARY_PHONE: PhoneNumber = {
  label: "Primary Phone",
  display: "+91 98490 21477",
  e164: "+919849021477",
};

export const ALTERNATE_PHONE: PhoneNumber = {
  label: "Alternate Phone",
  display: "+91 74167 23948",
  e164: "+917416723948",
};

export const PHONES = [PRIMARY_PHONE, ALTERNATE_PHONE];

/** wa.me links need the number with country code and no "+". */
export const WHATSAPP_URL = `https://wa.me/${PRIMARY_PHONE.e164.slice(1)}`;

export const EMAIL = "info@freeze.net.in";
export const LOCATION = "Hyderabad, India";
