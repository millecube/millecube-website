import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ServiceContent from "@/components/ServiceContent";
import CtaStrip from "@/components/CtaStrip";
import ServiceSchema from "@/components/ServiceSchema";

const DESCRIPTION =
  "Web design in Penang by Millecube, a George Town agency. Business websites, landing pages and online stores built to rank and convert. Fixed-price quotes.";

const faqs = [
  {
    q: "How much does web design cost in Penang?",
    a: "Price depends on page count, platform and features such as e-commerce, booking or multilingual content. Millecube quotes every website as a fixed-scope, fixed-price project: we agree the sitemap and features first, then send one price with no add-ons after signing. WhatsApp us your requirements for a quote.",
  },
  {
    q: "Where is Millecube's office in Penang?",
    a: "Our office is at 2-5-9, Gat Lebuh Macallum, 10300 George Town, Penang. We are open Monday to Friday, 9am to 6pm, and can meet in person or work fully online.",
  },
  {
    q: "Do you only build websites for businesses on Penang island?",
    a: "No. We work with businesses on the island (George Town, Bayan Lepas, Tanjung Tokong), on the mainland (Butterworth, Bukit Mertajam, Seberang Perai) and across the rest of Malaysia.",
  },
  {
    q: "Which platform do you build on?",
    a: "WordPress, Webflow or Next.js. WordPress suits teams that want to edit pages and publish blog posts themselves; Webflow suits design-led sites; Next.js suits fast, custom landing pages and high-traffic sites. We recommend one based on who will update the site and what it needs to do.",
  },
  {
    q: "Will my website show up on Google?",
    a: "Every site ships with the technical SEO foundation: schema markup, XML sitemap, clean URLs, correct meta tags and fast Core Web Vitals. To rank for competitive Penang searches you also need content and authority over time, which our SEO service handles.",
  },
  {
    q: "Can you also run ads to the new website?",
    a: "Yes. We build landing pages with the Meta Pixel, Conversions API and Google Ads conversion tracking installed, so the same team can run Facebook, Instagram and Google Ads to the site and report results down to each WhatsApp enquiry.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export const metadata: Metadata = {
  title: { absolute: "Web Design Penang | Website Design Company — Millecube" },
  description: DESCRIPTION,
  keywords: [
    "web design Penang",
    "website design Penang",
    "web design company Penang",
    "website developer Penang",
    "landing page design Penang",
    "e-commerce website Penang",
  ],
  alternates: { canonical: "https://millecube.com/web-design-penang" },
  openGraph: {
    title: "Web Design Penang — Millecube Digital",
    description: "Business websites, landing pages and online stores for Penang businesses, built in George Town to rank and convert.",
    url: "https://millecube.com/web-design-penang",
    images: [{ url: "/logo-3d.png", width: 500, height: 500, alt: "Millecube Digital" }],
  },
};

export default function WebDesignPenangPage() {
  return (
    <main>
      <ServiceSchema
        name="Web Design Penang"
        description={DESCRIPTION}
        path="/web-design-penang"
        areaServed={[
          { type: "City", name: "George Town" },
          { type: "State", name: "Penang" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <InnerHero
        bgImage="/hero-bg2.webp"
        labelAsH1
        label="WEB DESIGN PENANG"
        title="Websites for Penang businesses that bring in enquiries."
        subtitle="Millecube is a web design agency in George Town, Penang. We design and build business websites, landing pages and online stores on WordPress, Webflow and Next.js, with SEO and conversion tracking set up before launch, quoted as one fixed price."
        breadcrumbs={[{ label: "Web Design Penang", href: "/web-design-penang" }]}
      />
      <ServiceContent
        slug="web-design-penang"
        stats={[
          { value: "8", label: "Deliverables per project" },
          { value: "30", label: "Day post-launch support" },
          { value: "3", label: "Platforms we build on" },
        ]}
        featuresLabel="WHAT WE BUILD IN PENANG"
        featuresHeadline="A website that works as hard as your sales team."
        featuresBody="Most Penang business websites look fine but don't produce enquiries: slow on mobile, no WhatsApp button where people need it, no tracking to show which visitors became customers. We build the opposite — fast, clear pages designed around the action you want a visitor to take, from a team that also runs ads and SEO."
        features={[
          {
            name: "Business websites",
            desc: "Multi-page company sites for Penang manufacturers, clinics, F&B, property and professional services — service pages, about, contact and a blog, built to rank.",
          },
          {
            name: "Landing pages",
            desc: "Single-purpose pages for Facebook, Instagram and Google Ads traffic, with pixels and WhatsApp click tracking installed from day one.",
          },
          {
            name: "Online stores",
            desc: "WooCommerce and Shopify stores with Malaysian payment gateways, shipping rules and product pages that work alongside your Shopee and Lazada listings.",
          },
          {
            name: "Bilingual content",
            desc: "English and Simplified Chinese page versions for businesses that sell to Penang's Chinese-speaking customers as well as English-speaking ones.",
          },
          {
            name: "SEO foundation",
            desc: "Schema markup, XML sitemap, clean URLs, meta tags and Core Web Vitals handled at build time, so Google can index the site properly from launch.",
          },
          {
            name: "Hosting & maintenance",
            desc: "Optional hosting, SSL, backups and security updates so the site stays fast and online after handover.",
          },
        ]}
        process={[
          {
            num: "01",
            title: "Discovery & brief",
            body: "A call or a meeting at our George Town office to agree your goals, audience, sitemap and features, then a fixed-price proposal.",
          },
          {
            num: "02",
            title: "Design mockup",
            body: "Desktop and mobile designs in Figma, reviewed and approved by you before development starts.",
          },
          {
            num: "03",
            title: "Development",
            body: "Built on WordPress, Webflow or Next.js with mobile performance and tracking as defaults, not extras.",
          },
          {
            num: "04",
            title: "QA & launch",
            body: "Cross-browser checks, page speed audit and pixel verification before go-live, then 30 days of post-launch support.",
          },
        ]}
        deliverablesLabel="WHAT'S INCLUDED"
        deliverablesHeadline="Everything a Penang business website needs to launch."
        deliverablesBody="Fixed scope, fixed price. What you approve in the proposal is what gets built."
        deliverables={[
          "Figma wireframe & design",
          "Responsive development (mobile + desktop)",
          "CMS setup & content migration",
          "Pixel & WhatsApp tracking",
          "Speed optimisation",
          "SEO foundation setup",
          "30-day post-launch support",
          "Training documentation",
        ]}
        ctaText="Get a web design quote"
        faqs={faqs}
        relatedGuide={{ title: "What Does a Digital Marketing Agency in Malaysia Do?", href: "/blog/digital-marketing-agency-malaysia-guide" }}
      />
      <CtaStrip />
    </main>
  );
}
