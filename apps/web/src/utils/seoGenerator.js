/**
 * ByLian Gadget - SEO Structured Data Generator (Step 76)
 * Senior Architecture: High-visibility Organic Growth
 */

/**
 * Generate JSON-LD for Search Engines
 * @param {Object} product - Product model data
 */
exports.generateProductSchema = (product) => {
  if (!product) return null;

  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": `ByLian Gadget: ${product.name}`,
    "image": [product.mainImage, ...(product.gallery || [])],
    "description": product.description || `Beli ${product.name} original garansi resmi hanya di ByLian Gadget Tegal.`,
    "sku": product.sku || `BYL-${product._id.toString().substring(0, 8)}`,
    "brand": {
      "@type": "Brand",
      "name": product.brand || "ByLian Gadget"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://bylian.com/p/${product.slug}`,
      "priceCurrency": "IDR",
      "price": product.price,
      "itemCondition": "https://schema.org/NewCondition",
      "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "seller": {
        "@type": "Organization",
        "name": "ByLian Gadget Indonesia"
      }
    }
  };

  // 1. ADD RATINGS (Super Logic: Dynamic aggregation)
  if (product.avgRating) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": product.avgRating,
      "reviewCount": product.reviewCount || 10
    };
  }

  return JSON.stringify(schema, null, 2);
};
