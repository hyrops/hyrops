import { contactConfig, WHATSAPP_NUMBER } from "@/config/contactConfig";

const siteUrl = contactConfig.websiteUrl;
const organizationId = `${siteUrl}/#organization`;

export function siteSchema(description: string) {
  const office = contactConfig.offices[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": organizationId,
        name: "HYROPS",
        alternateName: "HYROPS IT Services",
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        image: `${siteUrl}/og-image.png`,
        description,
        email: contactConfig.emails.info,
        telephone: `+${WHATSAPP_NUMBER}`,
        priceRange: "₹₹",
        areaServed: [
          ...["Thiruvananthapuram", "Kollam", "Kochi", "Kottayam", "Thrissur"].map((name) => ({
            "@type": "City",
            name,
          })),
          { "@type": "State", name: "Kerala" },
          { "@type": "Country", name: "India" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: office.address,
          addressLocality: office.city,
          addressRegion: office.region,
          postalCode: office.postalCode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: office.mapCoordinates.lat,
          longitude: office.mapCoordinates.lng,
        },
        sameAs: contactConfig.socialLinks.map((link) => link.url),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "HYROPS",
        url: siteUrl,
        inLanguage: "en-IN",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
  lowPrice?: string;
}

export function serviceSchema({ name, description, path, lowPrice }: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: `${siteUrl}${path}`,
    provider: { "@id": organizationId },
    areaServed: [
      { "@type": "State", name: "Kerala" },
      { "@type": "Country", name: "India" },
    ],
    ...(lowPrice
      ? { offers: { "@type": "AggregateOffer", lowPrice, priceCurrency: "INR" } }
      : {}),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
