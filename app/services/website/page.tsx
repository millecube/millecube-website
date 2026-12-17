import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ServiceContent from "@/components/ServiceContent";
import CtaStrip from "@/components/CtaStrip";
import ServiceSchema from "@/components/ServiceSchema";

const faqs = [
  {
    q: "How much does a website cost in Malaysia?",
    a: "It depends on the number of pages, the platform and features like e-commerce or booking. Every website we build is fixed-scope and fixed-price: we agree the sitemap and features in the brief, then quote once, with no surprise add-ons after signing. WhatsApp us with what you need and we will send a quote.",
  },
  {
    q: "Which platform should my business website use: WordPress, Webflow or Next.js?",
    a: "WordPress suits businesses that want to edit pages and publish blog posts themselves. Webflow suits design-led sites with a small number of pages. Next.js suits sites where speed and custom functionality matter most, such as high-traffic landing pages. We recommend one in the discovery call based on who will update the site and what it needs to do.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Timelines depend on scope and how quickly content and feedback come in. A single landing page is much faster than a multi-page site with e-commerce. We give you a dated timeline in the proposal covering discovery, design, development and QA before work starts.",
  },
  {
    q: "Will my new website rank on Google?",
    a: "Every site we build ships with the technical SEO foundation in place: schema markup, an XML sitemap, clean URLs, fast Core Web Vitals and correct meta tags. Ranking for competitive keywords also needs content and authority over time, which our SEO service covers.",
  },
  {
    q: "Do you build websites for businesses in Penang?",
    a: "Yes. Our office is in George Town, Penang, and we build websites for businesses across Penang and the rest of Malaysia. We can meet in person in Penang or work fully online.",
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
  title: "Web Design Agency Malaysia",
  description:
    "Web design agency in Malaysia. Business websites, landing pages and e-commerce stores built to convert the paid traffic you send. WhatsApp us for a quote.",
  keywords: [
    "web design agency Malaysia",
    "website design Penang",
    "landing page design Malaysia",
    "WordPress website Malaysia",
    "e-commerce website Malaysia",
  ],
  alternates: { canonical: "https://millecube.com/services/website" },
  openGraph: {
    title: "Web Design Agency Malaysia — Millecube",
    description: "Conversion-first websites and landing pages for Malaysian businesses. WordPress, Next.js, Webflow.",
    url: "https://millecube.com/services/website",
    images: [{ url: "/logo-3d.png", width: 500, height: 500, alt: "Millecube Digital" }],
  },
};

export default function WebsitePage() {
  return (
    <main>
      <ServiceSchema name="Website Design" description="Web design agency in Malaysia. Business websites, landing pages and e-commerce stores built to convert the paid traffic you send. WhatsApp us for a quote." slug="website" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <InnerHero
        bgImage="/hero-bg2.webp"
        labelAsH1
        label="WEB DESIGN AGENCY MALAYSIA"
        title="Pages that convert the traffic you're paying for."
        subtitle="We design and build business websites, landing pages, and e-commerce stores on WordPress, Next.js, and Webflow — fast, mobile-first, and built to rank."
      />
      <ServiceContent
        slug="website"
        stats={[
          { value: "8", label: "Deliverables per project" },
          { value: "30", label: "Day post-launch support" },
          { value: "3", label: "Platforms we build on" },
        ]}
        featuresLabel="WHAT WE BUILD"
        featuresHeadline="Fast, conversion-focused websites — not just pretty ones."
        featuresBody="We build business websites and landing pages designed to convert — not just to look good. Mobile-first, performance-optimised, and connected to your existing marketing stack from day one."
        features={[
          {
            name: "Business websites",
            desc: "Multi-page company sites with service pages, about, contact, and blog — built to rank on Google and convert first-time visitors.",
          },
          {
            name: "Landing pages",
            desc: "Single-purpose pages designed for paid traffic conversion — A/B testable, fast-loading, and integrated with your ad pixels.",
          },
          {
            name: "E-commerce stores",
            desc: "WooCommerce and Shopify stores with product pages, cart, checkout, and payment gateway integration.",
          },
          {
            name: "UI/UX design",
            desc: "Figma wireframes and full design mockups before development begins — you see exactly what you're getting before a line of code is written.",
          },
          {
            name: "SEO foundation",
            desc: "Technical SEO baked in at build time — schema markup, sitemap, robots.txt, and Core Web Vitals from day one.",
          },
          {
            name: "Hosting & maintenance",
            desc: "Optional ongoing hosting, SSL, and plugin or security maintenance so your site stays live, fast, and updated.",
          },
        ]}
        process={[
          {
            num: "01",
            title: "Discovery & brief",
            body: "We define your goals, audience, sitemap, and feature requirements before a single pixel is designed.",
          },
          {
            num: "02",
            title: "Design mockup",
            body: "Full Figma design for desktop and mobile — reviewed and approved by you before development starts.",
          },
          {
            num: "03",
            title: "Development",
            body: "Built on your chosen platform (WordPress, Next.js, or Webflow) with performance and mobile-first as non-negotiable defaults.",
          },
          {
            num: "04",
            title: "QA & launch",
            body: "Cross-browser testing, page speed audit, and pixel verification before go-live. No shortcuts at the finish line.",
          },
        ]}
        deliverablesLabel="WHAT'S INCLUDED"
        deliverablesHeadline="A complete website delivery — design to launch."
        deliverablesBody="Fixed-scope, fixed-price. No surprise add-ons after the brief is signed. What you see in the proposal is what gets built."
        deliverables={[
          "Figma wireframe & design",
          "Responsive development (mobile + desktop)",
          "CMS setup & content migration",
          "Pixel & tracking integration",
          "Speed optimisation",
          "SEO foundation setup",
          "30-day post-launch support",
          "Training documentation",
        ]}
        ctaText="Build my website"
        faqs={faqs}
      />
      <CtaStrip />
    </main>
  );
}
