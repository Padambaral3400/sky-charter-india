import { Helmet } from "react-helmet-async";

interface SeoHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  schema?: object | object[];
}

const DEFAULT_OG_IMAGE = "/og-image.svg";
const SITE_NAME = "Sky Charter India";

export function SeoHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  schema,
}: SeoHeadProps) {
  const schemaArray = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
  const absoluteOgImage = ogImage.startsWith("http")
    ? ogImage
    : `https://skycharterindia.com${ogImage}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={absoluteOgImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={SITE_NAME} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteOgImage} />
      <meta name="twitter:site" content="@skychartervip" />
      {canonicalUrl && <meta name="twitter:url" content={canonicalUrl} />}

      {/* Hreflang — verified: en-in targets India, x-default is the global fallback.
           Both tags are intentionally identical since this is an India-focused site. */}
      {canonicalUrl && (
        <>
          <link rel="alternate" hrefLang="en-in" href={canonicalUrl} />
          <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />
        </>
      )}

      {/* JSON-LD Schemas */}
      {schemaArray.map((s) => (
        <script
          key={
            (s as Record<string, string>)["@type"] ??
            JSON.stringify(s).slice(0, 40)
          }
          type="application/ld+json"
        >
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
}
