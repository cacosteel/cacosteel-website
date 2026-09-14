const officeAddress = "Meltem Mahallesi, Muratpaşa, Antalya, 07090, Türkiye";
const officeCoordinates = "36.893134,30.666729";

export const siteConfig = {
  name: "CACO Steel",
  alternateName: "CACO",
  email: "info@cacosteel.com",
  logoPath: "/images/logo.png",
  socialImagePath: "/images/caco-steel-social.jpg",
  office: {
    streetAddress: "Meltem Mahallesi",
    postalCode: "07090",
    addressLocality: "Muratpaşa",
    addressRegion: "Antalya",
    addressCountry: "TR",
    displayAddress: officeAddress,
    latitude: 36.893134,
    longitude: 30.666729,
  },
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeCoordinates)}`,
  googleMapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(officeCoordinates)}&z=17&output=embed`,
  socialProfiles: ["https://www.linkedin.com/company/cacosteel/"],
} as const;
