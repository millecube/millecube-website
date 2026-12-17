import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ServiceContent from "@/components/ServiceContent";
import CtaStrip from "@/components/CtaStrip";
import ServiceSchema from "@/components/ServiceSchema";

const DESCRIPTION =
  "Google Ads agency in Malaysia. Search, Performance Max and Shopping campaigns tracked to leads and sales. Management from RM2,000/month, no contract.";

const faqs = [
  {
    q: "How much does a Google Ads agency cost in Malaysia?",
    a: "Millecube's paid media management starts from RM2,000 per month per channel. Your ad spend is separate and is paid directly to Google, so you see exactly where every ringgit of budget goes.",
  },
  {
    q: "How much should I spend on Google Ads?",
    a: "It depends on how many people search for what you sell and what a click costs in your industry. Before launch we estimate search volume and cost per click for your keywords, then recommend a budget large enough to get conversion data within the first month.",
  },
  {
    q: "How long until Google Ads brings in leads?",
    a: "Search campaigns can produce enquiries in the first week, because they reach people who are already searching. The first 2–4 weeks are a learning phase in which we adjust keywords, negatives and bids before scaling spend.",
  },
  {
    q: "Should I run Google Ads or Meta Ads?",
    a: "They reach different buyers. Google Ads reaches people already searching for what you sell; Meta Ads reaches people who are not searching yet but match your best customers. Most clients start with whichever matches their budget and add the other once the first is profitable.",
  },
  {
    q: "Do you track WhatsApp enquiries from Google Ads?",
    a: "Yes. We set up conversion tracking for form submissions, calls and WhatsApp clicks through Google Tag Manager and GA4, so campaigns are optimised on real enquiries rather than clicks.",
  },
  {
    q: "Do you run Google Ads for businesses in Penang?",
    a: "Yes. We are based in George Town, Penang, and run Google Ads for businesses in Penang and across Malaysia, including Kuala Lumpur, Petaling Jaya and Johor Bahru.",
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
  title: { absolute: "Google Ads Agency Malaysia | Millecube Digital" },
  description: DESCRIPTION,
  keywords: [
    "Google Ads agency Malaysia",
    "Google Ads management Malaysia",
    "Google Ads agency Penang",
    "SEM agency Malaysia",
    "PPC agency Malaysia",
    "Performance Max Malaysia",
  ],
  alternates: { canonical: "https://millecube.com/services/google-ads" },
  openGraph: {
    title: "Google Ads Agency Malaysia — Millecube Digital",
    description: "Search, Performance Max and Shopping campaigns for Malaysian businesses, tracked to leads and sales. No contract.",
    url: "https://millecube.com/services/google-ads",
    images: [{ url: "/logo-3d.png", width: 500, height: 500, alt: "Millecube Digital" }],
  },
};

export default function GoogleAdsPage() {
  return (
    <main>
      <ServiceSchema name="Google Ads Management" description={DESCRIPTION} slug="google-ads" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <InnerHero
        bgImage="/hero-bg2.webp"
        labelAsH1
        label="GOOGLE ADS AGENCY MALAYSIA"
        title="Be the answer when buyers search."
        subtitle="Millecube is a Google Ads agency based in Penang, managing Search, Performance Max and Shopping campaigns for Malaysian businesses. Management starts from RM2,000 per month, with every campaign tracked to enquiries and sales, month to month."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Google Ads", href: "/services/google-ads" },
        ]}
      />
      <ServiceContent
        slug="google-ads"
        stats={[
          { value: "RM2k", label: "Management from, per month" },
          { value: "2–4", label: "Week learning phase" },
          { value: "0", label: "Lock-in contracts" },
        ]}
        featuresLabel="WHAT WE MANAGE"
        featuresHeadline="Campaigns built around the searches that turn into sales."
        featuresBody="Google Ads works when you pay for the right searches and nothing else. We build the keyword structure from your best-selling products and services, cut wasted spend with negative keywords, and track every form, call and WhatsApp click so bidding is based on real enquiries."
        features={[
          {
            name: "Search campaigns",
            desc: "Keyword architecture by product and location, ad copy that matches search intent, and negative keyword lists maintained every week.",
          },
          {
            name: "Performance Max",
            desc: "Asset groups and audience signals built from your converting customers, with search term and placement checks to keep spend on target.",
          },
          {
            name: "Shopping campaigns",
            desc: "Merchant Center feed setup and product campaigns for e-commerce stores that sell on their own website.",
          },
          {
            name: "Display & remarketing",
            desc: "Reach people who visited your site but did not enquire, with frequency caps so ads stay helpful rather than annoying.",
          },
          {
            name: "Conversion tracking",
            desc: "Google Tag Manager, GA4 and Google Ads conversions for forms, calls and WhatsApp clicks, verified before launch.",
          },
          {
            name: "Landing page fixes",
            desc: "Recommendations, or a rebuild by our web team, for landing pages that get clicks but no enquiries.",
          },
        ]}
        process={[
          {
            num: "01",
            title: "Account audit",
            body: "We review your existing campaigns, search terms, spend history and tracking before changing anything.",
          },
          {
            num: "02",
            title: "Keyword & budget plan",
            body: "Search volume and cost-per-click estimates for your keywords, turned into a campaign structure and a starting budget.",
          },
          {
            num: "03",
            title: "Build & launch",
            body: "Campaigns, ads, extensions and conversion tracking set up and checked, then launched into a 2–4 week learning phase.",
          },
          {
            num: "04",
            title: "Optimise & scale",
            body: "Weekly search term reviews, bid and budget changes, and scaling into the campaigns that bring in enquiries at your target cost.",
          },
        ]}
        deliverablesLabel="WHAT'S INCLUDED"
        deliverablesHeadline="Everything to run a profitable Google Ads account."
        deliverablesBody="No black box. You see the keywords, the search terms, the spend and the results in plain language every month."
        deliverables={[
          "Google Ads account structure",
          "Keyword research & negative lists",
          "Ad copy & extensions",
          "GA4 & GTM conversion tracking",
          "WhatsApp click tracking",
          "Weekly search term review",
          "Monthly performance report",
          "No lock-in contract",
        ]}
        ctaText="Start my Google Ads"
        faqs={faqs}
        relatedGuide={{ title: "What Does a Digital Marketing Agency in Malaysia Do?", href: "/blog/digital-marketing-agency-malaysia-guide" }}
      />
      <CtaStrip />
    </main>
  );
}
