import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Find Millecube's services, case studies and guides from here.",
};

const LINKS = [
  { label: "Meta Ads & Facebook Ads", href: "/services/media-advertisement" },
  { label: "Social media management", href: "/services/social-media" },
  { label: "SEO", href: "/services/seo" },
  { label: "Shopee, Lazada & TikTok Shop", href: "/services/marketplace-management" },
  { label: "Web design", href: "/services/website" },
  { label: "Blog", href: "/blog" },
];

export default function NotFound() {
  return (
    <main
      style={{
        background: "#061f17",
        minHeight: "70vh",
        padding: "clamp(140px,14vw,180px) 0 clamp(64px,8vw,96px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <h1
          style={{
            fontFamily: "var(--font-bebas)",
            fontWeight: 800,
            fontSize: "clamp(40px, 6vw, 72px)",
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: "#ffffff",
            margin: 0,
          }}
        >
          This page doesn&apos;t exist.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "17px",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.62)",
            maxWidth: 560,
            margin: "20px 0 36px",
          }}
        >
          The link may be old or mistyped. Pick up from one of these pages, or{" "}
          <Link href="/contact" className="nf-inline">
            contact us
          </Link>{" "}
          and tell us what you were looking for.
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: 12 }}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="nf-link">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        .nf-link {
          display: inline-block;
          padding: 12px 18px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.14);
          color: #ffffff;
          font-family: var(--font-montserrat);
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: border-color 200ms cubic-bezier(0.32,0.72,0,1), background-color 200ms cubic-bezier(0.32,0.72,0,1);
        }
        .nf-link:hover { border-color: rgba(50,205,50,0.5); background-color: rgba(50,205,50,0.06); }
        .nf-link:focus-visible { outline: 2px solid #32cd32; outline-offset: 3px; }
        .nf-link:active { background-color: rgba(50,205,50,0.12); }
        .nf-inline { color: #32cd32; text-decoration: underline; text-underline-offset: 3px; }
        .nf-inline:focus-visible { outline: 2px solid #32cd32; outline-offset: 2px; }
      `}</style>
    </main>
  );
}
