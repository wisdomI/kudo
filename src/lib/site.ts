function resolveSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  try {
    return new URL(value).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export const siteConfig = {
  name: "KUDO",
  tagline: "Good ideas deserve good websites.",
  proposition: "Good websites shouldn't be out of reach.",
  description:
    "KUDO designs and builds websites for Nigerian businesses, entrepreneurs, and organisations. Professional websites start at $80 or ₦80,000.",
  url: resolveSiteUrl(),
  locale: "en_NG",
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "studios.devcraft@gmail.com").trim(),
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2347042259026").replace(
    /\D/g,
    "",
  ),
  startingPrice: "$80 or ₦80,000",
  acceptingProjects: true,
  copyrightYear: 2026,
  formspreeId: (process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "xnjlddag").trim(),
};

export function phoneLabel(digits = siteConfig.whatsappNumber) {
  if (digits.startsWith("234") && digits.length === 13) {
    return `+234 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
  }

  return digits ? `+${digits}` : "";
}

export function formspreeEndpoint() {
  if (!/^[A-Za-z0-9]+$/.test(siteConfig.formspreeId)) return null;
  return `https://formspree.io/f/${siteConfig.formspreeId}`;
}

export function whatsappHref(message?: string) {
  if (!siteConfig.whatsappNumber) return null;

  const text =
    message ??
    "Hello KUDO, I would like to enquire about a website for my business.";

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function enquiryHref(options?: { type?: string; budget?: string }) {
  const params = new URLSearchParams();

  if (options?.type) params.set("type", options.type);
  if (options?.budget) params.set("budget", options.budget);

  const query = params.toString();
  return `/${query ? `?${query}` : ""}#contact`;
}
