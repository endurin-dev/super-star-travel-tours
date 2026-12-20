import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Sri Lanka Tour FAQs",
  description: "Frequently asked questions about planning a Sri Lanka tour.",
  path: "/faq",
  index: false,
});

export default function FAQPage() { return <main className="container section"><h1 className="section-title">Frequently Asked Questions</h1><p className="muted">Manage questions and answers from the admin panel.</p></main>; }
