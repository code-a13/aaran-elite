import React from 'react';
import { Helmet } from 'react-helmet-async';
import { HOSTEL_INFO } from '../data/hostelData';

export default function SEO({ title, description, path = '/', keywords }) {
  const fullTitle = title
    ? `${title} | ${HOSTEL_INFO.name}`
    : `${HOSTEL_INFO.name} | Best Men's PG in Anna Nagar West, Chennai`;
  const canonicalUrl = `${HOSTEL_INFO.siteUrl}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${HOSTEL_INFO.siteUrl}/og-cover.jpg`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}