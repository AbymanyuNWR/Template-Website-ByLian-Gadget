/**
 * ByLian Gadget - SEO Automator (Step 98)
 * Visual Sovereignty: Search Engine & Social Supremacy
 */
export const generateMetadata = ({ title, description, image, url }) => {
  const siteName = 'ByLian Gadget';
  const fullTitle = `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    openGraph: {
      type: 'website',
      url,
      title: fullTitle,
      description,
      site_name: siteName,
      images: [{ url: image || '/default-share.jpg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image || '/default-share.jpg'],
    },
    robots: 'index, follow',
    viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  };
};

export const injectJsonLd = (product) => {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'ByLian'
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      price: product.price,
      availability: 'https://schema.org/InStock'
    }
  };
};
