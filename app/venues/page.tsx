import type { Metadata } from "next";
import VenuesHome from "@/components/site/VenuesHome";

const description =
  "Fill your quiet nights. Put your venue in front of Brisbane's going-out crowd, free to join, and only pay for the items members redeem.";

export const metadata: Metadata = {
  title: "OneRound for venues",
  description,
  alternates: { canonical: "https://oneround.au/venues" },
  openGraph: {
    title: "OneRound for venues",
    description,
    url: "https://oneround.au/venues",
    images: [{ url: "/og-venues.png", width: 1200, height: 630, alt: "OneRound for venues" }],
  },
  twitter: { card: "summary_large_image", title: "OneRound for venues", description, images: ["/og-venues.png"] },
};

export default function VenuesPage() {
  return <VenuesHome />;
}
