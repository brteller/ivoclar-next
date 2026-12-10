import { SITE } from '@/lib/site';
import { TETRIC_PLUS_URL } from '@/lib/tetricPlus';

/** Site identity is product-led: Tetric® plus. */
export const CREATOR = {
  name: 'Tetric® plus',
  shortName: 'Tetric® plus',
  title: SITE.keepTetricLine
    ? `Tetric® plus | Simplified Universal Composite & the Tetric® Line`
    : 'Tetric® plus | Simplified Universal Composite',
  description:
    'Tetric® plus is a simplified universal composite for all five cavity classes. Four shades, layers up to 4 mm and curing times from 3 seconds for efficient, esthetic direct restorations.',
  siteName: SITE.siteName,
  /** Tetric plus product page (US) — used when a page has no single shop destination. */
  shopUrl: process.env.NEXT_PUBLIC_SHOP_URL || TETRIC_PLUS_URL,
};

function humanizeSlug(value = '') {
  return String(value)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export function getSEOMetadataFromParams(params, data, origin) {
  const isHome = !params?.category && !params?.country;
  if (isHome) {
    return {
      title: CREATOR.title,
      description: CREATOR.description,
      canonical: origin || '',
      categoryName: CREATOR.name,
      locationStr: '',
      keywords: ['tetric plus', 'universal composite', 'simplified universal composite', 'dental composites', 'restorative materials', 'tetric'],
    };
  }
  const category = data?.category?.name || humanizeSlug(params?.category) || CREATOR.name;
  const parts = [];
  if (params?.country) parts.push(humanizeSlug(params.country));
  if (params?.state) parts.push(humanizeSlug(params.state));
  if (params?.city) parts.push(humanizeSlug(params.city));
  const locationStr = parts.join(', ');
  const title = locationStr
    ? `${category} provider in ${locationStr} | ${CREATOR.siteName}`
    : `${category} | ${CREATOR.siteName}`;
  const description = locationStr
    ? `${category.toLowerCase()} provider in ${locationStr}. ${CREATOR.description}`
    : `${category.toLowerCase()}. ${CREATOR.description}`;
  const pathname = [params?.country, params?.state, params?.city, params?.category].filter(Boolean).join('/');
  return {
    title,
    description,
    canonical: origin ? `${origin}/${pathname}` : `/${pathname}`,
    categoryName: category,
    locationStr,
    keywords: [
      category,
      `${category} dental composite`,
      `tetric plus ${category}`.toLowerCase(),
      locationStr ? `${category} in ${locationStr}` : category,
      'universal composite',
      'dental composites',
      'restorative materials',
      'tetric plus',
    ],
  };
}

export function getRouteMetadataFromParams(params, data, origin) {
  const seo = getSEOMetadataFromParams(params, data, origin);
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    category: seo.categoryName,
    alternates: seo.canonical ? { canonical: seo.canonical } : undefined,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      type: 'website',
      siteName: CREATOR.siteName,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
