import Script from 'next/script';

export default function Analytics() {
  const enabled =
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true';

  const scriptUrl =
    process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;

  const websiteId =
    process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

  if (
    !enabled ||
    !scriptUrl ||
    !websiteId
  ) {
    return null;
  }

  return (
    <Script
      id="portfolio-analytics"
      src={scriptUrl}
      data-website-id={websiteId}
      data-domains="localhost,127.0.0.1,www.eddymouity.dev,eddymouity.dev"
      data-do-not-track="true"
      data-exclude-search="true"
      data-exclude-hash="true"
      strategy="afterInteractive"
    />
  );
}
