// Service + BreadcrumbList JSON-LD for service and location pages (server component).
interface ServiceSchemaProps {
  name: string;
  description: string;
  /** Slug under /services/. Ignored when `path` is given. */
  slug?: string;
  /** Full path for pages outside /services/, e.g. "/web-design-penang". */
  path?: string;
  /** Defaults to Malaysia. Location pages pass the city, e.g. { type: "City", name: "George Town, Penang" }. */
  areaServed?: { type: "Country" | "State" | "City"; name: string }[];
}

const BASE = "https://millecube.com";

export default function ServiceSchema({ name, description, slug, path, areaServed }: ServiceSchemaProps) {
  const isServicePage = !path;
  const url = `${BASE}${path ?? `/services/${slug}`}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType: name,
    provider: { "@id": `${BASE}/#organization` },
    areaServed: (areaServed ?? [{ type: "Country", name: "Malaysia" }]).map((a) => ({ "@type": a.type, name: a.name })),
  };
  const crumbs = [
    { name: "Home", item: BASE },
    ...(isServicePage ? [{ name: "Services", item: `${BASE}/services` }] : []),
    { name, item: url },
  ];
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
