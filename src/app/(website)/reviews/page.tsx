import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Sri Lanka Tour Reviews",
  description: "Read traveller reviews of Superstar Travels Tours.",
  path: "/reviews",
  index: false,
});

export default function ReviewsPage() { return <main className="container section"><h1 className="section-title">Traveller Reviews</h1><p className="muted">Approved customer reviews will appear here.</p></main>; }
