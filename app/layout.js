import "./globals.css";
import { MainHeader } from "@/components/MainHeader";
import { MainFooter } from "@/components/MainFooter";
import FloatingActions from "@/components/FloatingActions";

export const metadata = {
  metadataBase: new URL("https://www.thelosttribeusa.com"),
  title: "The Lost Tribe | Halal Pakistani & Bangladeshi Restaurant in Upper Darby, PA",
  description:
    "100% halal Pakistani & Bangladeshi restaurant in Upper Darby, PA. Lamb shank pulao, kachi biryani, karahi, charcoal BBQ, mix grill feasts and Royal Mandi. Open every day 10 AM–12 AM. Catering available.",
  openGraph: {
    title: "The Lost Tribe | Halal Restaurant in Upper Darby, PA",
    description:
      "Lamb shank pulao, karahi, charcoal BBQ and Royal Mandi. 100% halal, made fresh.",
    url: "https://www.thelosttribeusa.com",
    siteName: "The Lost Tribe",
    images: ["/images/menu2/mix-grill.jpg"],
    type: "website",
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "The Lost Tribe Halal",
  url: "https://www.thelosttribeusa.com",
  telephone: "+1-610-862-6680",
  servesCuisine: ["Pakistani", "Bangladeshi", "Halal"],
  priceRange: "$$",
  sameAs: ["https://www.instagram.com/thelosttribeeats"],
  menu: "https://www.thelosttribeusa.com/menu",
  acceptsReservations: "True",
  image: "https://www.thelosttribeusa.com/images/menu2/mix-grill.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8925 West Chester Pike",
    addressLocality: "Upper Darby",
    addressRegion: "PA",
    postalCode: "19082",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 39.9678445, longitude: -75.2898852 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "23:59",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <MainHeader />
        {/* offset for fixed header */}
        <div className="pt-16 md:pt-18">{children}</div>
        <MainFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
