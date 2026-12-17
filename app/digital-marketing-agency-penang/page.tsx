import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ServiceContent from "@/components/ServiceContent";
import CtaStrip from "@/components/CtaStrip";
import ServiceSchema from "@/components/ServiceSchema";

const DESCRIPTION =
  "Millecube is a digital marketing agency in George Town, Penang: Meta Ads, Google Ads, social media, SEO and Shopee management. No lock-in contract.";

const faqs = [
  {
    q: "What does Millecube do as a digital marketing agency in Penang?",
    a: "We manage Meta Ads (Facebook and Instagram), Google Ads, social media, SEO, websites, and Shopee, Lazada and TikTok Shop stores for Penang businesses. Every campaign is tracked to a business result such as a WhatsApp enquiry, a lead or a sale.",
  },
  {
    q: "Where is your Penang office?",
    a: "2-5-9, Gat Lebuh Macallum, 10300 George Town, Pulau Pinang. Office hours are Monday to Friday, 9am to 6pm. You can WhatsApp us on +60 16-496 3875 or email hello@millecube.com.",
  },
  {
    q: "How much does a digital marketing agency in Penang cost?",
    a: "At Millecube, paid media management starts from RM2,000 per month per channel, and marketplace management from RM2,000 per month per platform. Ad spend is separate and paid directly to Meta, Google or the marketplace. Websites are quoted per project.",
  },
  {
    q: "Do you require a long-term contract?",
    a: "No. Clients work with us month to month. We keep clients by showing results in a monthly report, not by locking them in.",
  },
  {
    q: "Which Penang areas do you serve?",
    a: "All of Penang: George Town, Bayan Lepas, Bayan Baru, Tanjung Tokong and Air Itam on the island, and Butterworth, Bukit Mertajam and Seberang Perai on the mainland. We also work with clients across Malaysia online.",
  },
  {
    q: "Can you market to Chinese-speaking customers in Penang?",
    a: "Yes. We write ads, social content and landing pages in English and Simplified Chinese, and manage Xiaohongshu as well as Facebook, Instagram and TikTok.",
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
  title: { absolute: "Digital Marketing Agency Penang | Millecube Digital" },
  description: DESCRIPTION,
  keywords: [
    "digital marketing agency Penang",
    "digital marketing Penang",
    "marketing agency Penang",
    "social media marketing Penang",
    "Facebook ads Penang",
    "advertising agency Penang",
  ],
  alternates: { canonical: "https://millecube.com/digital-marketing-agency-penang" },
  openGraph: {
    title: "Digital Marketing Agency Penang — Millecube Digital",
    description: "Meta Ads, Google Ads, social media, SEO and marketplace management from a George Town team. Month-to-month, tracked to revenue.",
    url: "https://millecube.com/digital-marketing-agency-penang",
    images: [{ url: "/logo-3d.png", width: 500, height: 500, alt: "Millecube Digital" }],
  },
};

export default function DigitalMarketingAgencyPenangPage() {
  return (
    <main>
      <ServiceSchema
        name="Digital Marketing Agency Penang"
        description={DESCRIPTION}
        path="/digital-marketing-agency-penang"
        areaServed={[
          { type: "City", name: "George Town" },
          { type: "State", name: "Penang" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <InnerHero
        bgImage="/hero-bg.webp"
        labelAsH1
        label="DIGITAL MARKETING AGENCY PENANG"
        title="A Penang team that tracks every ringgit you spend."
        subtitle="Millecube Digital is a digital marketing agency based in George Town, Penang. We run Meta Ads, Google Ads, social media, SEO and Shopee, Lazada and TikTok Shop stores for Penang businesses, month to month, with every campaign tracked to enquiries and sales."
        breadcrumbs={[{ label: "Digital Marketing Agency Penang", href: "/digital-marketing-agency-penang" }]}
      />
      <ServiceContent
        slug="digital-marketing-agency-penang"
        stats={[
          { value: "RM2k", label: "Management from, per channel/month" },
          { value: "0", label: "Lock-in contracts" },
          { value: "5", label: "Platforms: Meta, Google, Shopee, Lazada, TikTok Shop" },
        ]}
        featuresLabel="WHAT WE DO FOR PENANG BUSINESSES"
        featuresHeadline="Every channel a Penang business sells through, run by one team."
        featuresBody="Penang customers find businesses on Facebook, Instagram, Google Search, Google Maps, Shopee and Xiaohongshu — often all in the same week. We run those channels together, so your ads, content and listings tell one story and you get one report that shows what each ringgit returned."
        features={[
          {
            name: "Meta Ads (Facebook & Instagram)",
            desc: "Lead generation and sales campaigns with Conversions API tracking, built for WhatsApp enquiries — the way most Penang customers prefer to contact a business.",
          },
          {
            name: "Google Ads",
            desc: "Search and Performance Max campaigns for people already searching for what you sell in Penang.",
          },
          {
            name: "Social media management",
            desc: "Content strategy, creative and community management for Facebook, Instagram, TikTok, LinkedIn and Xiaohongshu.",
          },
          {
            name: "SEO & Google Maps",
            desc: "Technical SEO, local keyword targeting and Google Business Profile optimisation so you show up for Penang searches.",
          },
          {
            name: "Shopee, Lazada & TikTok Shop",
            desc: "Store setup, listing optimisation, in-platform ads and campaign planning for 9.9, 11.11 and 12.12.",
          },
          {
            name: "Websites & landing pages",
            desc: "Fast, mobile-first pages built to convert the traffic you pay for, with tracking installed before launch.",
          },
        ]}
        process={[
          {
            num: "01",
            title: "Audit",
            body: "We review your current ads, website, tracking and listings to find where budget is being wasted before we propose anything.",
          },
          {
            num: "02",
            title: "Plan",
            body: "A channel plan with budget split, targets and the conversion actions we will track, agreed before launch.",
          },
          {
            num: "03",
            title: "Launch & optimise",
            body: "Campaigns go live with tracking verified. We optimise weekly on cost per enquiry and cost per sale, not reach.",
          },
          {
            num: "04",
            title: "Report",
            body: "A monthly report on leads, sales and return on ad spend, with the priorities for next month.",
          },
        ]}
        deliverablesLabel="HOW WE WORK"
        deliverablesHeadline="What every Penang client gets."
        deliverablesBody="Month-to-month engagement, with results reported against the conversion actions we agree before launch."
        deliverables={[
          "Account & tracking audit",
          "Channel and budget plan",
          "Meta CAPI & Google conversion tracking",
          "WhatsApp lead tracking",
          "Weekly optimisation",
          "Monthly performance report",
          "Multi-channel campaign planning",
          "No lock-in contract",
        ]}
        ctaText="Plan my marketing"
        faqs={faqs}
        relatedGuide={{ title: "What Does a Digital Marketing Agency in Malaysia Do?", href: "/blog/digital-marketing-agency-malaysia-guide" }}
      />
      <CtaStrip />
    </main>
  );
}
