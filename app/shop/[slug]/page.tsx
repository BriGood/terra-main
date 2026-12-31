import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { descriptiveTitle, getProduct, getProducts } from '@/lib/shopify';
import { resolveNotices } from '@/lib/product-notices';
import { SITE_URL } from '@/lib/site';
import ProductImageCarousel from '@/app/components/ProductImageCarousel';
import VariantSelector from '@/app/components/VariantSelector';
import { ProductImageJumpProvider } from '@/app/components/ProductImageJump';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import ProductNotices from '@/app/components/ProductNotices';
import { StickyBarSlot } from '@/app/components/AddToCart';
import Link from '@/app/components/HoverPrefetchLink';

// Deduped so generateMetadata and the page share a single Shopify request per render.
const loadProduct = cache(getProduct);

// Old handle → new handle, for products renamed in Shopify. Only consulted once the
// old handle stops resolving, so an entry can ship before the rename happens.
const RENAMED_HANDLES: Record<string, string> = {
  talons: 'talon-fuel-canister-stand',
  sixshooter: 'sixshooter-nicotine-pouch-case',
};

// Prerenders the catalog at build so product pages are served from cache like
// the rest of the site. Products added later render on their first visit and
// are cached from then on; a Shopify outage at build just defers them all.
export async function generateStaticParams() {
  const products = await getProducts().catch(() => []);
  return products.map((p) => ({ slug: p.handle }));
}

function metaDescription(product: { seo: { description: string | null }; description: string }): string {
  const text = product.seo.description || product.description || '';
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await loadProduct(slug);

  if (!product) return { title: 'Product Not Found' };

  const title = product.seo.title || product.title;
  const description = metaDescription(product);
  const images = product.images[0]?.url ? [product.images[0].url] : undefined;

  return {
    title,
    description,
    alternates: { canonical: `/shop/${product.handle}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/shop/${product.handle}`,
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await loadProduct(slug);

  if (!product) {
    const renamed = Object.hasOwn(RENAMED_HANDLES, slug) ? RENAMED_HANDLES[slug] : null;
    if (renamed && (await loadProduct(renamed))) permanentRedirect(`/shop/${renamed}`);
    notFound();
  }

  const { body: descriptionHtml, notices } = resolveNotices(product.descriptionHtml, product.disclosures);

  const inStock = product.variants.some((v) => v.availableForSale);
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: descriptiveTitle(product),
    description: product.description,
    image: product.images.map((img) => img.url),
    ...(product.vendor ? { brand: { '@type': 'Brand', name: product.vendor } } : {}),
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/shop/${product.handle}`,
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      price: product.priceRange.minVariantPrice.amount,
      availability: inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <main className={`min-h-screen flex flex-col bg-black text-white px-6 pt-14 lg:px-20 ${inStock ? '' : 'pb-14'}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="w-full max-w-6xl mx-auto">
        <Breadcrumbs
          crumbs={[
            { label: 'ShØp', href: '/shop' },
            ...(product.primaryCollection
              ? [{ label: product.primaryCollection.title, href: `/collections/${product.primaryCollection.handle}` }]
              : []),
            { label: product.title },
          ]}
        />
      </div>
      <ProductImageJumpProvider>
        {/* On desktop the photo takes whatever the details column leaves, up to the
            width where a 4:3 image and its thumbnails still fit the window height
            (16rem covers the nav, breadcrumb, thumbnail strip and some space below it). It never drops
            below 37.5rem for height alone, so short laptop screens keep a big photo. */}
        <div className={`${inStock ? 'pb-20' : ''} grid grid-cols-1 lg:grid-cols-[minmax(0,min(75rem,max(37.5rem,calc((100svh-16rem)*4/3))))_clamp(22rem,32vw,31rem)] lg:justify-center gap-6 lg:gap-12`}>

          {/* Images */}
          <ProductImageCarousel images={product.images} title={product.title} />

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-4">
              {/* One heading, so it says what the product is and not just its name. */}
              <h1 className="uppercase tracking-widest">
                <span className="block text-3xl font-extrabold">{product.title}</span>
                {product.productType && (
                  <>
                    {' '}
                    <span className="block mt-1 text-sm text-[#888888]">{product.productType}</span>
                  </>
                )}
              </h1>
            </div>

            <VariantSelector
              variants={product.variants}
              storeDomain={process.env.SHOPIFY_STORE_DOMAIN ?? ''}
              productTitle={product.title}
              productHandle={product.handle}
              colorSwatches={product.colorSwatches}
            />

            {descriptionHtml && (
              <div
                className="text-[#888888] mt-8 leading-snug [&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2"
                dangerouslySetInnerHTML={{ __html: descriptionHtml }}
              />
            )}

            {(product.specs.dimensions || product.specs.material || product.specs.weight || product.specs.origin || product.specs.instructions) && (
              <div className="mt-12">
                <div className="flex flex-col gap-3">
                  {product.specs.dimensions && (
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="text-[#555] uppercase tracking-widest text-xs">Dimensions</span>
                      <span className="text-[#888888]">{product.specs.dimensions}</span>
                    </div>
                  )}
                  {product.specs.material && (
                    <div className="flex items-baseline justify-between text-sm border-t border-[#111] pt-3">
                      <span className="text-[#555] uppercase tracking-widest text-xs">Material</span>
                      <span className="text-[#888888]">{product.specs.material}</span>
                    </div>
                  )}
                  {product.specs.weight && (
                    <div className="flex items-baseline justify-between text-sm border-t border-[#111] pt-3">
                      <span className="text-[#555] uppercase tracking-widest text-xs">Weight</span>
                      <span className="text-[#888888]">{product.specs.weight}</span>
                    </div>
                  )}
                  {product.specs.origin && (
                    <div className="flex items-baseline justify-between text-sm border-t border-[#111] pt-3">
                      <span className="text-[#555] uppercase tracking-widest text-xs">Origin</span>
                      <span className="text-[#888888]">{product.specs.origin}</span>
                    </div>
                  )}
                  {product.specs.instructions && (
                    <div className="flex items-baseline justify-between gap-6 text-sm border-t border-[#111] pt-3">
                      <span className="text-[#555] uppercase tracking-widest text-xs">Instructions</span>
                      <Link
                        href={product.specs.instructions.href}
                        className="text-right text-link underline underline-offset-4 hover:text-white transition-colors"
                      >
                        {product.specs.instructions.text}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            <ProductNotices notices={notices} />
          </div>

        </div>
      </ProductImageJumpProvider>
      {inStock && <StickyBarSlot />}
    </main>
  );
}
