import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ServiceContent from "@/components/ServiceContent";
import CtaStrip from "@/components/CtaStrip";
import ServiceSchema from "@/components/ServiceSchema";

const faqs = [
  {
    q: "What does a branding agency in Malaysia actually deliver?",
    a: "Brand positioning (who you serve and why you are different), a visual identity (logo, colours, typography), brand guidelines so everyone uses it consistently, and a 90-day marketing plan that puts the brand to work across your channels.",
  },
  {
    q: "Do I need branding before running ads?",
    a: "If customers cannot tell what makes you different, ads cost more to convert because every click starts from zero trust. Clear positioning makes every ringgit of ad spend work harder. That is why we often fix positioning before scaling ad budgets.",
  },
  {
    q: "We already have a logo. Can you just help with strategy?",
    a: "Yes. Many clients keep their existing logo and engage us only for positioning, messaging and the 90-day marketing strategy.",
  },
  {
    q: "Do you work with businesses in Penang and Kuala Lumpur?",
    a: "Yes. We are based in George Town, Penang and work with brands across Malaysia, including the Klang Valley, in person or online.",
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
  title: "Branding & Brand Strategy Malaysia",
  description:
    "Branding agency in Malaysia: brand strategy, positioning, visual identity and a 90-day marketing plan for SMEs. Know what you stand for before you spend.",
  keywords: [
    "branding agency Malaysia",
    "brand strategy agency Malaysia",
    "brand strategy consulting Malaysia",
    "brand strategy Malaysia",
    "branding consultant Malaysia",
    "brand identity design Penang",
    "brand positioning agency",
    "corporate branding Malaysia",
    "marketing strategy Malaysia",
    "brand positioning Malaysia",
  ],
  alternates: { canonical: "https://millecube.com/services/branding-strategy" },
  openGraph: {
    title: "Branding & Brand Strategy Malaysia — Millecube",
    description: "Brand strategy consulting, positioning, visual identity, and 90-day marketing strategy for Malaysian SMEs. Penang, Kuala Lumpur, and nationwide.",
    url: "https://millecube.com/services/branding-strategy",
    images: [{ url: "/logo-3d.png", width: 500, height: 500, alt: "Millecube Digital" }],
  },
};

export default function BrandingStrategyPage() {
  return (
    <main>
      <ServiceSchema name="Branding & Brand Strategy" description="Branding agency in Malaysia: brand strategy, positioning, visual identity and a 90-day marketing plan for SMEs. Know what you stand for before you spend." slug="branding-strategy" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <InnerHero
        bgImage="/hero-bg.webp"
        labelAsH1
        label="BRANDING AGENCY MALAYSIA"
        title="Know what you stand for before you spend on ads."
        subtitle="A branding agency and brand strategy consultancy for businesses across Malaysia, including Penang and Kuala Lumpur — we build brand positioning, visual identity, and go-to-market strategy for companies ready to grow with clarity, not guesswork."
      />
      <ServiceContent
        slug="branding-strategy"
        stats={[
          { value: "7", label: "Brand deliverables" },
          { value: "90", label: "Day strategy roadmap" },
          { value: "1", label: "Clear positioning, not three options" },
        ]}
        featuresLabel="WHAT WE BUILD"
        featuresHeadline="A brand that earns trust before you say a word."
        featuresBody="As a brand strategy agency for Malaysian SMEs, we don't believe great brands happen by accident. We research your market, define your positioning, and design the identity that makes your business recognisable, credible, and worth paying a premium for — for businesses across Malaysia, including Penang and Kuala Lumpur."
        features={[
          {
            name: "Brand positioning",
            desc: "Brand positioning agency work: we define your target audience, competitive differentiation, and brand promise — the strategic layer everything else is built on.",
          },
          {
            name: "Brand identity design",
            desc: "Logo, colour palette, typography system, and usage guidelines — designed to work across print, digital, and packaging.",
          },
          {
            name: "Marketing strategy",
            desc: "90-day go-to-market plan covering channel mix, messaging framework, and campaign priorities aligned to your growth stage.",
          },
          {
            name: "Analytics setup",
            desc: "GA4, Meta Pixel, and GTM configured so every marketing ringgit you spend is traceable from day one.",
          },
        ]}
        process={[
          {
            num: "01",
            title: "Discovery workshop",
            body: "We run a structured session to understand your business, customers, competitors, and growth ambitions before any creative work begins.",
          },
          {
            num: "02",
            title: "Positioning development",
            body: "We define your brand's unique position in market — your audience, your difference, and your promise — in writing.",
          },
          {
            num: "03",
            title: "Identity design",
            body: "Logo, colours, typography, and brand guidelines designed and refined through structured revision rounds with clear criteria.",
          },
          {
            num: "04",
            title: "Strategy delivery",
            body: "A 90-day marketing strategy document with prioritised channel mix and campaign frameworks you can execute immediately.",
          },
        ]}
        deliverablesLabel="WHAT'S INCLUDED"
        deliverablesHeadline="A complete brand foundation ready for growth."
        deliverablesBody="Everything you need to brief a designer, run ads, and present to investors — built to last, not to impress for a month."
        deliverables={[
          "Brand positioning document",
          "Logo design (3 variants)",
          "Colour palette & typography",
          "Brand style guide",
          "Marketing strategy (90-day)",
          "Analytics tracking setup",
          "Messaging framework",
        ]}
        ctaText="Build my brand"
        faqs={faqs}
      />
      <CtaStrip />
    </main>
  );
}
