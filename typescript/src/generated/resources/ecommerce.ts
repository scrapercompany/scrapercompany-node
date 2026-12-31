// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** Amazon: https://scrapercompany.com/amazon-api */
export class Amazon {
  constructor(private readonly client: Transport) {}

  /**
   * Amazon product search.
   *
   * One page (~48) of Amazon search results.
   *
   * Prices follow the point of sale Amazon picks for the request — a Canadian one answers CAD — so
   * `price_text` keeps the display string verbatim and `currency` carries the best-effort guess
   * from its symbol. Sponsored rows come labelled in `sponsored` rather than dropped.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amazon-search
   */
  search(
    params: T.AmazonSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/amazon/search', { body: params }, options);
  }

  /**
   * A product's histogram and featured reviews.
   *
   * A product's ratings histogram and featured reviews.
   *
   * The `/product-reviews` list requires sign-in, so the answer is the product page's own reviews
   * widget: the 5→1 histogram, the global ratings count, and the featured reviews (title, rating,
   * date, author, body, "Verified Purchase", helpful votes). An answer with the histogram but no
   * reviews is returned free: the route is billed for reviews.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amazon-reviews
   */
  reviews(
    params: T.AmazonReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/amazon/reviews', { body: params }, options);
  }

  /**
   * Amazon Best Sellers & New Releases charts.
   *
   * Ranked products from Amazon Best Sellers, New Releases, Movers & Shakers, or Most Wished For
   * across 22 Amazon storefronts.
   *
   * Supply a `category` slug (e.g. `electronics`, `books`, `home-garden`) or a
   * full Amazon chart `url`, and optional `domain` (`amazon.com`, `amazon.co.uk`,
   * `amazon.de`, etc.).
   *
   * Credits: 2 per chart page (an empty chart and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/amazon-bestsellers
   */
  bestsellers(
    params?: T.AmazonBestsellersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/amazon/bestsellers', { body: params ?? {} }, options);
  }
}

/** Walmart: https://scrapercompany.com/walmart-api */
export class Walmart {
  constructor(private readonly client: Transport) {}

  /**
   * Walmart product search.
   *
   * One page (~40) of Walmart search results.
   *
   * Each item carries name, brand, price with currency, rating, review count, and the item id the
   * reviews call keys off. Sponsored items come labelled in `sponsored` rather than dropped.
   * `brand` is null when Walmart's search listing leaves it out, which since December 2026 is most
   * items; /v1/walmart/product returns it.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/walmart-search
   */
  search(
    params: T.WalmartSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/walmart/search', { body: params }, options);
  }

  /**
   * One page of Walmart reviews with the summary.
   *
   * One page (10) of Walmart reviews for an item.
   *
   * The answer carries the review list (rating, title, text, date normalized from Walmart's
   * M/D/YYYY, the "Verified Purchase" badge) plus the summary: average, total, per-star counts and
   * percentages, recommended percentage, and Walmart's own `next_page` url.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/walmart-reviews
   */
  reviews(
    params: T.WalmartReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/walmart/reviews', { body: params }, options);
  }

  /**
   * One Walmart product: price, seller, stock, specs and variants.
   *
   * One Walmart item by `item_id` or walmart.com/ip/ link.
   *
   * Title, brand, model, UPC, category path, price with was-price and list price, rollback and
   * clearance flags, availability, rating and review count, the seller of the main offer (name,
   * type, rating, Walmart fulfilled), how many other sellers offer it, shipping, pickup and
   * delivery options with dates, return policy, images, description, highlights, specifications,
   * and the variants (size, color, platform) with each one's item id, price and stock. An unknown
   * item is a 404 and is not billed.
   *
   * Credits: 2 (an unknown item and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/walmart-product
   */
  product(
    params?: T.WalmartProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/walmart/product', { body: params ?? {} }, options);
  }

  /**
   * Every seller's offer for one Walmart product.
   *
   * All offers for one item ("compare all sellers"), cheapest first with shipping.
   *
   * Per offer: seller id, name, type and rating, Walmart fulfilled, condition, price and
   * was-price, availability, shipping price and delivery date, order limit, pickup, and the return
   * policy. An item sold by one seller answers that one offer. An unknown item is a 404 and is not
   * billed; no offers is not billed.
   *
   * Credits: 2 (an unknown item, no offers and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/walmart-sellers
   */
  sellers(
    params?: T.WalmartSellersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/walmart/sellers', { body: params ?? {} }, options);
  }
}

/** Shopify: https://scrapercompany.com/apis */
export class Shopify {
  constructor(private readonly client: Transport) {}

  /**
   * Is this a public Shopify store.
   *
   * Whether an address publishes a Shopify catalog.
   *
   * `password_protected` is set only when the shop identity document is a
   * public Shopify catalog and the catalog then answers 401 or redirects
   * to the password page. A 401 on the identity document itself is 422 and
   * is not billed. An address that is not a public https URL is 422. An
   * address that cannot be reached is 503 with Retry-After.
   *
   * Credits: 1 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-store-check
   */
  storeCheck(
    params: T.ShopifyStoreCheckRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/store/check', { body: params }, options);
  }

  /**
   * Shopify store identity.
   *
   * Name, domain, currency, country and published product and collection counts. A
   * password-protected store and an address that is not Shopify are 422 and are not billed.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-store
   */
  store(
    params: T.ShopifyStoreRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/store', { body: params }, options);
  }

  /**
   * Shopify store profile and published contacts.
   *
   * Theme, installed storefront apps, policy links, menus, and the business emails, phones and
   * social profiles the store publishes on its homepage or contact page. Lists are empty when the
   * store publishes none. Personal names from structured data are not returned.
   *
   * Credits: 14 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-store-profile
   */
  storeProfile(
    params: T.ShopifyProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/store/profile', { body: params }, options);
  }

  /**
   * Shopify products, one page.
   *
   * One page of the public product catalog. Prices are the store's own currency. `quantity` is
   * present only when the store publishes a stock count; this list feed does not. A page keeps at
   * most 100 variants and 25 images per product. `variants_omitted` and `images_omitted` count
   * what was left off. Price and stock still use every variant. Past 25,000 products the walk
   * continues through collection feeds. When another page exists, `next_cursor` is the cursor for
   * it. An empty page is not billed.
   *
   * Credits: 3 with `limit` 50 or less (the default), 9 for a larger page (an empty page and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-products
   */
  products(
    params: T.ShopifyProductsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products', { body: params }, options);
  }

  /**
   * One Shopify product.
   *
   * One product, with every variant and image, plus barcodes and selling plans when the store
   * publishes them. List pages cap variants at 100 and images at 25 and report `variants_omitted`
   * and `images_omitted`; this route does not. An unknown handle is 404 and is not billed.
   * Repeated lookups of the same product are served from a 15-minute cache.
   *
   * Credits: 2 (an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-product
   */
  product(
    params: T.ShopifyProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/detail', { body: params }, options);
  }

  /**
   * Several Shopify products.
   *
   * Up to 50 products. A repeated handle is read once. Each found
   * product is billed at 2 credits. A missing handle is a per-row
   * `not_found` and is not billed. A handle that could not be read is a
   * per-row `unavailable` and is not billed. When every handle is missing
   * the call is not billed. When every handle is unavailable, the call is
   * 503.
   *
   * Credits: 2 per product found (missing and unreadable handles and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-products-batch
   */
  productsBatch(
    params: T.ShopifyBatchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/batch', { body: params }, options);
  }

  /**
   * Search a Shopify catalog.
   *
   * Search the store's catalog through the suggest feed. Both modes cost 2 credits. A result keeps
   * at most 100 variants and 25 images per product. `variants_omitted` and `images_omitted` count
   * what was left off. An empty result is not billed.
   *
   * Credits: 2 in either mode (an empty result and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-product-search
   */
  productSearch(
    params: T.ShopifySearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/search', { body: params }, options);
  }

  /**
   * Shopify products currently on sale.
   *
   * Products on this page whose compare-at price is higher than the current price. A page keeps at
   * most 100 variants and 25 images per product. `variants_omitted` and `images_omitted` count
   * what was left off. When another page exists, `next_cursor` is the cursor for it. A page with
   * none is an empty list and is not billed.
   *
   * Credits: 3 with `limit` 50 or less (the default), 9 for a larger page (an empty page and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-products-on-sale
   */
  productsOnSale(
    params: T.ShopifyProductsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/on-sale', { body: params }, options);
  }

  /**
   * Newest Shopify products.
   *
   * The catalog sorted newest first (`created-descending`). A page keeps
   * at most 100 variants and 25 images per product. `variants_omitted` and
   * `images_omitted` count what was left off. When another page exists,
   * `next_cursor` is the cursor for it.
   *
   * Credits: 3 with `limit` 50 or less (the default), 9 for a larger page (an empty page and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-products-new
   */
  productsNew(
    params: T.ShopifyProductsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/new-arrivals', { body: params }, options);
  }

  /**
   * Best-selling Shopify products.
   *
   * The catalog in the store's best-selling order. A page keeps at most
   * 100 variants and 25 images per product. `variants_omitted` and
   * `images_omitted` count what was left off. When another page exists,
   * `next_cursor` is the cursor for it.
   *
   * Credits: 3 with `limit` 50 or less (the default), 9 for a larger page (an empty page and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-products-best
   */
  productsBest(
    params: T.ShopifyProductsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/best-sellers', { body: params }, options);
  }

  /**
   * Products recommended alongside one product.
   *
   * The store's own related products for one handle. A result keeps at
   * most 100 variants and 25 images per product. `variants_omitted` and
   * `images_omitted` count what was left off. An unknown handle is 404.
   * A `variants` value that is not a list on that product is 503 and is
   * not billed. An empty recommendation list is not billed.
   *
   * Credits: 2 (an empty list, an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-recommendations
   */
  recommendations(
    params: T.ShopifyProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/recommendations', { body: params }, options);
  }

  /**
   * Published stock for one Shopify product.
   *
   * Variant availability. `quantity` is null when the store does not publish a count, and
   * `low_stock` is true only when a published count is between 1 and 5. Repeated lookups are
   * cached for 15 minutes.
   *
   * Credits: 2 (an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-inventory
   */
  inventory(
    params: T.ShopifyProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/inventory', { body: params }, options);
  }

  /**
   * Reviews on a Shopify product.
   *
   * Reviews from Judge.me or the store's own product-review markup on the product page, or from
   * schema.org Review markup when neither is present. Reviewer emails are removed. Names are not
   * returned. No widget and no reviews is an empty list and is not billed. A widget this route
   * cannot read is 422 and is not billed. An unknown product is 404.
   *
   * Credits: 9 for the product page, plus 2 for each further page of 20 reviews read (the default
   * `max_reviews` of 50 holds at most 13). No reviews, an unknown product and failed requests are
   * free
   *
   * @see https://scrapercompany.com/docs/reference/shopify-reviews
   */
  reviews(
    params: T.ShopifyReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/products/reviews', { body: params }, options);
  }

  /**
   * Shopify collections.
   *
   * One page of published collections. When the page is full, `next_page` is the next page number.
   * An empty page is not billed.
   *
   * Credits: 4 (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-collections
   */
  collections(
    params: T.ShopifyCollectionsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/collections', { body: params }, options);
  }

  /**
   * Products in a Shopify collection.
   *
   * One page of products in a collection. A page keeps at most 100
   * variants and 25 images per product. `variants_omitted` and
   * `images_omitted` count what was left off. When another page exists,
   * `next_cursor` is the cursor for it. An unknown collection is 404
   * and is not billed.
   *
   * Credits: 3 with `limit` 50 or less (the default), 9 for a larger page (an empty page and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-collection-products
   */
  collectionProducts(
    params: T.ShopifyCollectionProductsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/collections/products', { body: params }, options);
  }

  /**
   * Shopify search suggestions.
   *
   * The store's suggest feed for a query. A result keeps at most 100
   * variants and 25 images per product. `variants_omitted` and
   * `images_omitted` count what was left off. An empty result is not billed.
   *
   * Credits: 2 (an empty result and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-suggestions
   */
  suggestions(
    params: T.ShopifySuggestionsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/search/suggestions', { body: params }, options);
  }

  /**
   * Shopify store sitemap.
   *
   * Locations in the store's sitemap index. An empty sitemap is not billed.
   *
   * Credits: 9 (an empty sitemap and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-sitemap
   */
  sitemap(
    params: T.ShopifySitemapRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/store/sitemap', { body: params }, options);
  }

  /**
   * Shopify catalog counts.
   *
   * Products seen, vendors and the price span across `max_pages` catalog pages (at most 5). Each
   * page costs 9 credits. An empty scan is not billed.
   *
   * Credits: 9 per catalog page scanned (`max_pages` 1-5, so at most 45); an empty scan and failed
   * requests are free
   *
   * @see https://scrapercompany.com/docs/reference/shopify-catalog-stats
   */
  catalogStats(
    params: T.ShopifyCatalogStatsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/store/catalog-stats', { body: params }, options);
  }

  /**
   * Shopify pages.
   *
   * Published pages. An empty list is not billed.
   *
   * Credits: 3 (an empty list, an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-pages
   */
  pages(
    params: T.ShopifyPagesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/pages', { body: params }, options);
  }

  /**
   * One Shopify page.
   *
   * One page by handle. An unknown handle is 404.
   *
   * Credits: 3 (an empty list, an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-page
   */
  page(params: T.ShopifyPageRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/pages/detail', { body: params }, options);
  }

  /**
   * Shopify blogs.
   *
   * Blogs named in the store's sitemap. An empty list is not billed.
   *
   * Credits: 3 (an empty list, an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-blogs
   */
  blogs(
    params: T.ShopifyBlogsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/blogs', { body: params }, options);
  }

  /**
   * Articles in a Shopify blog.
   *
   * Articles from the blog's Atom feed, including the store's byline. An unknown blog is 404.
   *
   * Credits: 3 (an empty list, an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-articles
   */
  articles(
    params: T.ShopifyArticlesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/blogs/articles', { body: params }, options);
  }

  /**
   * One Shopify article.
   *
   * One article by handle. An unknown article is 404.
   *
   * Credits: 3 (an empty list, an unknown handle and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-article
   */
  article(
    params: T.ShopifyArticleRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/blogs/article', { body: params }, options);
  }

  /**
   * Find Shopify merchants.
   *
   * Merchants that sell what you describe. `detail=full` (the default)
   * includes published business contacts and costs 5 credits per store;
   * `detail=light` costs 1. Any non-empty page costs at least 5 credits.
   * Visiting a merchant's own site (`enrich_website`) costs 14 credits only
   * when it finds a new email or phone. An empty page is not billed. When
   * the byte budget cuts the scan short, `truncated` is true, `exhausted`
   * is false, and `next_cursor` resumes the page in progress. When the
   * next upstream cursor cannot be kept whole, `paging_stopped` is true,
   * `exhausted` is true, and `next_cursor` is absent. When discovery does
   * not answer, the call is 503 with Retry-After and is not billed.
   *
   * Credits: 5 per store with `detail: full` (the default), 1 per store with `detail: light`, and
   * at least 5 for any page with stores; plus 14 for each `enrich_website` visit that finds a new
   * email or phone. An empty page and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/shopify-stores-search
   */
  storesSearch(
    params?: T.ShopifyStoresSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/stores/search', { body: params ?? {} }, options);
  }

  /**
   * Look up Shopify merchants.
   *
   * Merchant records for up to 50 handles, merchant-page URLs or domains. A repeated handle is
   * read once. Each store found costs 5 credits. An unknown handle is a per-row 404. A reference
   * that is not a handle or a domain is 422. When the byte budget cuts the lookup short,
   * `truncated` is true and handles not yet read are omitted. When none are found the call is not
   * billed. When discovery does not answer, the call is 503 with Retry-After and is not billed.
   *
   * Credits: 5 per store found, plus 14 for each `enrich_website` visit that finds a new email or
   * phone (unknown handles, unfinished rows and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/shopify-stores-lookup
   */
  storesLookup(
    params: T.ShopifyStoresLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/shopify/stores/lookup', { body: params }, options);
  }
}

/** Google Play: https://scrapercompany.com/google-play-api */
export class GooglePlay {
  constructor(private readonly client: Transport) {}

  /**
   * One app's Google Play listing.
   *
   * One app's Play Store listing.
   *
   * No login needed. The answer carries title, developer (name, Play's developer id, email,
   * website), rating with ratings and review counts and the 1-5 star histogram, installs (Play's
   * text, the minimum and Play's unrounded count), price, ads and in-app purchases, content
   * rating, genre, release and update dates (Play's text verbatim plus ISO UTC from its epoch),
   * version and minimum Android when the listing states them, description, what's new, icon,
   * header, screenshots, video and the data-safety highlights. `gl` sets the storefront (currency,
   * country histogram), `hl` the language. An unknown package is a 404 and is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-play-app
   */
  app(
    params: T.GooglePlayAppRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google_play/app', { body: params }, options);
  }

  /**
   * One page of an app's Google Play reviews.
   *
   * One page of an app's Google Play reviews.
   *
   * `sort` is Play's order (`most_relevant`,
   * `newest`, `rating`), `rating` keeps one star level, `count` sets the
   * page size (up to 200). Each review: id, author name and avatar, stars,
   * text, date (ISO UTC from Play's epoch), thumbs-up count, the app
   * version it was written against, and the developer's reply with its
   * date. Pass `next_page_token` back as `page_token` (same app_id, sort
   * and rating) for the next page; it is absent on the last page. One page
   * is one charge; an empty page is free; an unknown package is a 404.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-play-reviews
   */
  reviews(
    params: T.GooglePlayReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google_play/reviews', { body: params }, options);
  }

  /**
   * Google Play app search.
   *
   * One Play Store search page: up to ~30 apps in Play's order.
   *
   * Each app: `app_id` (the package for
   * `/v1/google_play/app` and `/reviews`), title, developer, rating,
   * price, genre, installs text, description, icon and link. A
   * navigational query ("spotify") puts Play's featured card first,
   * flagged `featured`. Play serves no second page (its own next-page
   * token is empty). An empty answer is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/google-play-search
   */
  search(
    params: T.GooglePlaySearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/google_play/search', { body: params }, options);
  }
}

/** Apple App Store: https://scrapercompany.com/app-store-api */
export class AppStore {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch Apple App Store top free/paid charts.
   *
   * Fetch ranked Apple App Store top-free or top-paid app charts by country.
   *
   * Credits: 2 per chart of up to 100 apps (an empty chart and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/app-store-charts
   */
  charts(
    params?: T.AppstoreChartsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/appstore/charts', { body: params ?? {} }, options);
  }

  /**
   * One app's App Store record with rating histogram.
   *
   * One app's record from Apple's public iTunes lookup API.
   *
   * By numeric `app_id` or by `bundle_id`, in one storefront (`country`).
   * The answer carries name, developer and seller, price with currency,
   * the all-time and current-version rating and counts, version, release
   * notes, release and update dates (Apple's ISO), size in bytes, minimum
   * iOS, genres, content rating and advisories, description, icon,
   * screenshots and languages, plus the 1-5 star `histogram`; if the
   * histogram cannot be read the record still answers and
   * `meta.histogram_error` says why.
   * An app missing from the storefront is a 404 and is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/app-store-app
   */
  app(params?: T.AppStoreAppRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/app_store/app', { body: params ?? {} }, options);
  }

  /**
   * One page of an app's App Store reviews.
   *
   * One page (up to 20, Apple's cap) of written App Store reviews.
   *
   * `sort`: `most_helpful` (the App Store page's order),
   * `most_recent`, `most_favorable`, `most_critical`. Each review: id,
   * title, text, stars, author, date (Apple's ISO), whether it was edited,
   * and the developer's response with its date. Page with `offset` =
   * the previous answer's `next_offset` (absent on the last page). Ratings
   * without text are not reviews and never appear here. An empty page is
   * free; an unknown app is a 404.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/app-store-reviews
   */
  reviews(
    params: T.AppStoreReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/app_store/reviews', { body: params }, options);
  }

  /**
   * App Store app search via the iTunes Search API.
   *
   * Apps matching `q` in one storefront, from Apple's iTunes Search API.
   *
   * One call, up to `limit` apps (Apple caps it at 200 and may answer a
   * few fewer). Each app: `app_id` (for `/v1/app_store/app` and
   * `/reviews`), bundle id, title, developer, rating and count, price,
   * primary genre, version, last update, icon and App Store URL. No
   * paging: the API has no offset. An empty answer is not charged.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/app-store-search
   */
  search(
    params: T.AppStoreSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/app_store/search', { body: params }, options);
  }
}

/** 1688: https://scrapercompany.com/apis */
export class Alibaba1688 {
  constructor(private readonly client: Transport) {}

  /**
   * 1688.com wholesale products by keyword.
   *
   * One page (up to 60) of 1688.com products for a keyword.
   *
   * Each product carries its price in yuan, quantity price tiers, minimum order quantity, units
   * sold, repeat-buyer rate, image, province and city, and the supplier: company, business type
   * (manufacturer or wholesaler), verified years, factory badges and service scores. Sponsored
   * products are flagged with ``is_ad``. Sort by price or sales, or filter by price range or
   * province. An empty page is not charged.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/alibaba1688-search
   */
  search(
    params: T.Alibaba1688SearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/1688/search', { body: params }, options);
  }

  /**
   * One 1688.com product's prices, variants and supplier.
   *
   * One 1688.com product by link or offer id.
   *
   * Returns the price range and quantity price tiers in yuan, minimum order quantity, stock, every
   * variant with its options, stock, image, weight and package size, the product attributes,
   * images, ships-from place, dispatch time, rating, category and the supplier. A product that no
   * longer exists is a 404 and is not charged.
   *
   * Credits: 12 (a removed listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/alibaba1688-product
   */
  product(
    params?: T.Alibaba1688ProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/1688/product', { body: params ?? {} }, options);
  }
}

/** Autoscout24: https://scrapercompany.com/apis */
export class Autoscout24 {
  constructor(private readonly client: Transport) {}

  /**
   * AutoScout24 European vehicles by make and model.
   *
   * One AutoScout24 search page (up to 20 vehicles).
   *
   * Each vehicle carries price and currency, condition, make, model, version, mileage, first
   * registration, power, fuel, transmission, seller, location and photos. Pass a search URL or
   * make/model.
   *
   * Credits: 2 per page (an empty page, an unknown make or model and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/autoscout24-search
   */
  search(
    params?: T.AutoScoutSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/autoscout24/search', { body: params ?? {} }, options);
  }

  /**
   * One AutoScout24 listing's full details.
   *
   * One AutoScout24 listing: price and tax treatment, full description, equipment by category,
   * dimensions, seller phones and location, availability, warranty and photos.
   *
   * Credits: 2 (a removed listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/autoscout24-detail
   */
  detail(
    params: T.AutoScoutDetailRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/autoscout24/detail', { body: params }, options);
  }
}

/** Autotrader: https://scrapercompany.com/apis */
export class Autotrader {
  constructor(private readonly client: Transport) {}

  /**
   * AutoTrader US vehicles by make, model and ZIP.
   *
   * One AutoTrader search page (up to 25 vehicles).
   *
   * Each vehicle carries VIN, condition, price, year, make, model, mileage, colors, engine,
   * transmission, drivetrain, fuel economy, photo and dealer location. Pass a search URL or
   * make/model with a ZIP.
   *
   * Credits: 2 per page (an empty page, an unknown make or model and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/autotrader-search
   */
  search(
    params?: T.AutoTraderSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/autotrader/search', { body: params ?? {} }, options);
  }
}

/** CarGurus: https://scrapercompany.com/apis */
export class Cargurus {
  constructor(private readonly client: Transport) {}

  /**
   * CarGurus US vehicle listings search.
   *
   * One page (up to 48) of CarGurus US vehicle listings.
   *
   * Give a 5-digit US `zip_code`, optional `make`/`model` or CarGurus
   * `entity_id` (`m7` Toyota, `d292` Camry), `body_type`, `condition`
   * (`used`, `new`, `all`), price/year/mileage caps, and `sort`. Each listing
   * carries `listing_id` (feed it to `/v1/cargurus/listing`), title, year,
   * make, model, trim, VIN, price, expected price, deal rating & score, days
   * on market, mileage, powertrain, MPG, options, seller info, and photo.
   *
   * Empty pages and 503 refusals are not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cargurus-search
   */
  search(
    params: T.CarGurusSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cargurus/search', { body: params }, options);
  }

  /**
   * One CarGurus vehicle listing in full.
   *
   * Full details for one CarGurus listing by `listing_id` or `url`.
   *
   * Includes full specs, dealer description, vehicle history (accidents and owners), listing price
   * history, NCAP safety ratings, fee/tax details, seller address & rating, and all photos.
   * Removed or unknown listings return 404 and are not billed.
   *
   * Credits: 2 (an unavailable listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cargurus-listing
   */
  listing(
    params?: T.CarGurusListingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cargurus/listing', { body: params ?? {} }, options);
  }
}

/** Craigslist: https://scrapercompany.com/apis */
export class Craigslist {
  constructor(private readonly client: Transport) {}

  /**
   * Craigslist search results for a city.
   *
   * One page of Craigslist results (up to about 350).
   *
   * Title, view URL, price and neighbourhood for each result.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/craigslist-search
   */
  search(
    params: T.CraigslistSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/craigslist/search', { body: params }, options);
  }
}

/** eBay: https://scrapercompany.com/apis */
export class Ebay {
  constructor(private readonly client: Transport) {}

  /**
   * eBay search: one page of listings.
   *
   * One page (up to 60) of eBay listings on the market's eBay site.
   *
   * Each listing carries the price (or price range) in the site's currency, the crossed-out price,
   * auction bids and time left, best offer, delivery cost, item location, units sold, watchers and
   * the seller with their feedback. Sold listings are not offered: eBay sends a signed-out visitor
   * to its sign-in page for them.
   *
   * Credits: 8 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ebay-search
   */
  search(
    params: T.EbaySearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/ebay/search', { body: params }, options);
  }
}

/** Etsy: https://scrapercompany.com/apis */
export class Etsy {
  constructor(private readonly client: Transport) {}

  /**
   * Etsy search results.
   *
   * One Etsy search page (48).
   *
   * Listing id, URL, title, image, brand, price and currency. A search can take up to 90 s.
   *
   * Credits: 17 per page (48 listings at limit 48; an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/etsy-search
   */
  search(
    params: T.EtsySearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/etsy/search', { body: params }, options);
  }
}

/** Home Depot: https://scrapercompany.com/apis */
export class Homedepot {
  constructor(private readonly client: Transport) {}

  /**
   * Home Depot products for a search or category, 24 a page.
   *
   * One page of Home Depot products for a `query` or a `category`.
   *
   * Each row has the `item_id` (feed it to `/v1/homedepot/product` or
   * `/v1/homedepot/stock`), title, brand, model, store SKU, link, price,
   * was-price, discount, clearance price, special-buy flag, rating, review
   * count, image, and whether pickup and delivery are offered. Give
   * `store_id` for that store's prices. A search Home Depot sends to a
   * category is followed there (`search_information.redirected_to`). An empty
   * page is not billed; a failed call is 503 with
   * `Retry-After` and is not billed.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/homedepot-search
   */
  search(
    params?: T.HomeDepotSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/homedepot/search', { body: params ?? {} }, options);
  }

  /**
   * One Home Depot product with store price and shelf stock.
   *
   * One product in full by `item_id` or link.
   *
   * Title, brand, model, store SKU, price, was-price, discount, clearance,
   * rating, review count, description, highlights, specifications, images,
   * availability, and every fulfillment option: in-store pickup with the
   * store's shelf quantity, ship to store, and delivery with dates. Give
   * `store_id` (and `zip_code`) for that store's price and stock. An unknown
   * item is a 404 and is not billed.
   *
   * Credits: 2 (an unknown item and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/homedepot-product
   */
  product(
    params?: T.HomeDepotProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/homedepot/product', { body: params ?? {} }, options);
  }

  /**
   * A Home Depot product's price and shelf stock in stores near a ZIP.
   *
   * One product checked in the nearest stores to a ZIP code.
   *
   * For each store (nearest first, up to `max_stores`): its id, name, city, phone and distance,
   * the store's price and clearance price, and whether the shelf has it with the quantity Home
   * Depot shows for in-store pickup (`sold_in_store` is false where the store does not carry it).
   * A summary counts stores in stock and total units. An unknown item or ZIP is a 404 and is not
   * billed; no store in range is an empty answer, not billed.
   *
   * Credits: 3 (an unknown item or ZIP and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/homedepot-stock
   */
  stock(
    params: T.HomeDepotStockRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/homedepot/stock', { body: params }, options);
  }

  /**
   * Home Depot stores near a ZIP code or address.
   *
   * Stores near a place, nearest first: store id (for `store_id`), name, address, phone, distance,
   * coordinates, hours and services. An unknown place is a 404 and is not billed.
   *
   * Credits: 1 (an unknown place and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/homedepot-stores
   */
  stores(
    params: T.HomeDepotStoresRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/homedepot/stores', { body: params }, options);
  }

  /**
   * One page of a Home Depot product's reviews with the rating histogram.
   *
   * Ten reviews a page for one product, newest first by default.
   *
   * Each review has its rating, title, text, date, the reviewer's display
   * name and location as shown on the site, whether they recommend it,
   * helpful votes, badges (such as verified purchaser), photo links, replies
   * from the brand, and `reviewed_item_id`: Home Depot pools reviews across a
   * product's sizes and colors, so a review may be for a sibling item.
   * `summary` has the average rating, the review count, recommend counts and
   * the 1-5 star histogram; with `rating` set it counts only that star
   * level. Page with `page` while `search_information.has_more` is true. An
   * unknown item is a 404 and is not billed; an empty page is not billed.
   *
   * Credits: 2 per page (an unknown item, an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/homedepot-reviews
   */
  reviews(
    params?: T.HomeDepotReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/homedepot/reviews', { body: params ?? {} }, options);
  }
}

/** Idealo: https://scrapercompany.com/apis */
export class Idealo {
  constructor(private readonly client: Transport) {}

  /**
   * Idealo price comparison: one page of products.
   *
   * One page of Idealo search results (idealo.de, .at, .fr, .it, .es, .co.uk).
   *
   * Each product carries Idealo's lowest offer price ("from"), the number
   * of merchant offers and the product's Idealo page. Prices are in the
   * domain's currency and usually exclude shipping. `product_id` feeds
   * `POST /v1/retail/idealo/offers` for the per-merchant offers. A query
   * with no match is an empty list and is not billed.
   *
   * Credits: 13 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/idealo-search
   */
  search(
    params: T.IdealoSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/idealo/search', { body: params }, options);
  }

  /**
   * Idealo per-merchant offers for one product.
   *
   * The merchant offers on one Idealo product page.
   *
   * One row per merchant: its name, Idealo's shop id and its price in the domain's currency, in
   * Idealo's own order (the first page of offers). An unknown `product_id` is a 404 and is not
   * billed; a product with no current offers is an empty list and is not billed.
   *
   * Credits: 13 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/idealo-offers
   */
  offers(
    params: T.IdealoOffersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/idealo/offers', { body: params }, options);
  }
}

/** Karrot: https://scrapercompany.com/apis */
export class Karrot {
  constructor(private readonly client: Transport) {}

  /**
   * Karrot second-hand search by region.
   *
   * One page (60) of Karrot second-hand products.
   *
   * Name, URL, image, price and currency for each product.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/karrot-search
   */
  search(
    params: T.KarrotSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/karrot/search', { body: params }, options);
  }
}

/** Kickstarter: https://scrapercompany.com/apis */
export class Kickstarter {
  constructor(private readonly client: Transport) {}

  /**
   * Search Kickstarter crowdfunding projects with funding totals, backers and deadlines.
   *
   * Search live and successful crowdfunding campaigns on Kickstarter by keyword, sort, and state.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/kickstarter-search
   */
  search(
    params?: T.KickstarterSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.KickstarterSearchResponse>> {
    return this.client.request<T.KickstarterSearchResponse>('POST', '/v1/kickstarter/search', { body: params ?? {} }, options);
  }
}

/** Kijiji: https://scrapercompany.com/apis */
export class Kijiji {
  constructor(private readonly client: Transport) {}

  /**
   * Kijiji search results for a search URL.
   *
   * One page of Kijiji ads for a search URL.
   *
   * Title, URL, price, location, image and posted time for each ad.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/kijiji-search
   */
  search(
    params: T.KijijiSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/kijiji/search', { body: params }, options);
  }
}

/** Kleinanzeigen.de: https://scrapercompany.com/apis */
export class Kleinanzeigen {
  constructor(private readonly client: Transport) {}

  /**
   * Search Germany's #1 classifieds marketplace (Kleinanzeigen.de) with EUR prices, locations and
   * shipping.
   *
   * Search Kleinanzeigen.de ads by keyword, min/max EUR price, and page.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/kleinanzeigen-search
   */
  search(
    params: T.KleinanzeigenSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.KleinanzeigenSearchResponse>> {
    return this.client.request<T.KleinanzeigenSearchResponse>('POST', '/v1/kleinanzeigen/search', { body: params }, options);
  }
}

/** Open Food Facts: https://scrapercompany.com/apis */
export class OpenFoodFacts {
  constructor(private readonly client: Transport) {}

  /**
   * Search 3.5M+ packaged food products with barcodes, Nutri-Score, allergens and nutrition facts.
   *
   * Search Open Food Facts grocery and CPG products by keyword, category, and brand.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openfoodfacts-search
   */
  search(
    params?: T.OpenFoodFactsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.OpenFoodFactsSearchResponse>> {
    return this.client.request<T.OpenFoodFactsSearchResponse>('POST', '/v1/openfoodfacts/search', { body: params ?? {} }, options);
  }

  /**
   * Look up one packaged food product by EAN/UPC barcode.
   *
   * Fetch complete brand, ingredients, allergens, Nutri-Score, and per-100g nutrition for one
   * barcode.
   *
   * Credits: 2 per barcode lookup (unknown barcodes and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openfoodfacts-product
   */
  product(
    params: T.OpenFoodFactsProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.OpenFoodFactsProductResponse>> {
    return this.client.request<T.OpenFoodFactsProductResponse>('POST', '/v1/openfoodfacts/product', { body: params }, options);
  }
}

/** PriceCharting: https://scrapercompany.com/apis */
export class Pricecharting {
  constructor(private readonly client: Transport) {}

  /**
   * Search PriceCharting trading card & collectible prices.
   *
   * Search PriceCharting for Pokemon, sports card, TCG, and retro game ungraded and graded prices.
   *
   * Credits: 2 per search (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pricecharting-search
   */
  search(
    params: T.PriceChartingSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pricecharting/search', { body: params }, options);
  }
}

/** Product Recalls: https://scrapercompany.com/apis */
export class Recalls {
  constructor(private readonly client: Transport) {}

  /**
   * Search official product recalls (CPSC, FDA, NHTSA and Health Canada).
   *
   * Official safety recalls from one authority per call: CPSC (consumer products), FDA (food,
   * drugs, devices), NHTSA (vehicles, by make, model and year) or Health Canada.
   *
   * Credits: 2 per search of up to 100 recalls (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/recalls-search
   */
  search(
    params?: T.RecallsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/recalls/search', { body: params ?? {} }, options);
  }
}

/** Resy: https://scrapercompany.com/apis */
export class Resy {
  constructor(private readonly client: Transport) {}

  /**
   * Resy restaurant search with optional reservation slots.
   *
   * Search Resy venues near a geo point by keyword/cuisine, with optional real-time reservation
   * slot previews when ``day`` is supplied.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/resy-search
   */
  search(
    params?: T.ResySearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/resy/search', { body: params ?? {} }, options);
  }

  /**
   * Resy restaurant profile and contact details.
   *
   * Fetch full details for one Resy venue by ``venue_id`` or ``url_slug`` + ``location``.
   *
   * Credits: 2 (an unknown restaurant and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/resy-venue
   */
  venue(params?: T.ResyVenueRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/resy/venue', { body: params ?? {} }, options);
  }

  /**
   * Resy real-time reservation slots for one venue.
   *
   * Fetch available reservation time slots for one Resy venue on a date and party size.
   *
   * Credits: 2 (a day with no open tables and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/resy-availability
   */
  availability(
    params: T.ResyAvailabilityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/resy/availability', { body: params }, options);
  }
}

/** Reverb: https://scrapercompany.com/apis */
export class Reverb {
  constructor(private readonly client: Transport) {}

  /**
   * Search musical instruments, guitars, synths and pro audio on Reverb.
   *
   * Search Reverb listings by keyword, make, condition, price range and sort order.
   *
   * Credits: 2 per page of up to 50 listings (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/reverb-search
   */
  search(
    params: T.ReverbSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/reverb/search', { body: params }, options);
  }

  /**
   * Fetch full details for a Reverb musical instrument listing.
   *
   * Fetch complete specs, price, shipping, seller shop info and photos for a Reverb listing ID or
   * URL.
   *
   * Credits: 2 (an unknown listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/reverb-listing
   */
  listing(
    params: T.ReverbListingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/reverb/listing', { body: params }, options);
  }
}

/** Subito.it Italy: https://scrapercompany.com/apis */
export class Subito {
  constructor(private readonly client: Transport) {}

  /**
   * Search Italy's #1 classifieds, cars & real estate marketplace (Subito.it) with EUR prices and
   * geo.
   *
   * Search Subito.it listings by keyword, category, ad type, and price range.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/subito-search
   */
  search(
    params?: T.SubitoSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.SubitoSearchResponse>> {
    return this.client.request<T.SubitoSearchResponse>('POST', '/v1/subito/search', { body: params ?? {} }, options);
  }
}

/** Target: https://scrapercompany.com/apis */
export class Target {
  constructor(private readonly client: Transport) {}

  /**
   * Target search: one page of products priced at a store.
   *
   * One page (up to 24) of Target products.
   *
   * Target prices by store, so every price is the one for `store_id` /
   * `zip_code` (defaults: store 3991, ZIP 10001, New York), echoed in
   * `search_parameters`. Each product carries the current and regular
   * price, brand, rating, image and link. Stock status is not reported.
   *
   * Credits: 6 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/target-search
   */
  search(
    params: T.TargetSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/target/search', { body: params }, options);
  }

  /**
   * Target stores near a ZIP: the store ids prices use.
   *
   * Target stores near a US ZIP (or a place such as `Chicago, IL`), nearest first, with the
   * `store_id` and `zip_code` the Target search and product routes price at, the address,
   * distance, phone, today's hours and whether the store is open now. No store in range is an
   * empty list and is not charged; a place Target cannot find is a 422.
   *
   * Credits: 1 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/target-stores
   */
  stores(
    params?: T.TargetStoresRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/target/stores', { body: params ?? {} }, options);
  }

  /**
   * One Target product by TCIN, priced at a store.
   *
   * One Target product by TCIN: title, brand, current and regular price at `store_id` /
   * `zip_code`, UPC, rating, image and link.
   *
   * An unknown TCIN is a 404 and is not billed.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/target-product
   */
  product(
    params: T.TargetProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/target/product', { body: params }, options);
  }
}

/** TCGplayer: https://scrapercompany.com/apis */
export class Tcgplayer {
  constructor(private readonly client: Transport) {}

  /**
   * TCGplayer marketplace search: market price and supply.
   *
   * One page (up to 24) of TCGplayer products.
   *
   * Each product carries TCGplayer's market price, the lowest live listing (with and without
   * shipping), the number of live listings, and the cheapest listing's quantity and seller. That
   * is marketplace supply, not one store's stock. A query with no match is an empty list and is
   * not billed.
   *
   * Credits: 13 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tcgplayer-search
   */
  search(
    params: T.TCGplayerSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/tcgplayer/search', { body: params }, options);
  }

  /**
   * One TCGplayer product's market price per printing.
   *
   * One TCGplayer product: name, set, product line and the market and listed-median price for each
   * printing (Normal, Foil, ...).
   *
   * `market_price` is the Normal printing's, or the first printing that has
   * one. An unknown `product_id` is a 404 and is not billed.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tcgplayer-product
   */
  product(
    params: T.TCGplayerProductRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/tcgplayer/product', { body: params }, options);
  }
}

/** Ubereats: https://scrapercompany.com/apis */
export class Ubereats {
  constructor(private readonly client: Transport) {}

  /**
   * Uber Eats store listings by city and optional category.
   *
   * Fetch Uber Eats restaurant and store listings for a city slug and optional category.
   *
   * Credits: 2 (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ubereats-search
   */
  search(
    params: T.UberEatsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/ubereats/search', { body: params }, options);
  }
}

/** Vinted: https://scrapercompany.com/apis */
export class Vinted {
  constructor(private readonly client: Transport) {}

  /**
   * Search secondhand fashion listings on Vinted across US and Europe.
   *
   * Search Vinted listings by keyword, country storefront, price range and sort order.
   *
   * Credits: 2 per page of up to 96 listings (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vinted-search
   */
  search(
    params: T.VintedSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/vinted/search', { body: params }, options);
  }

  /**
   * Fetch full details for a Vinted fashion item by URL or ID.
   *
   * Fetch complete price, brand, condition, description and photo for a Vinted item.
   *
   * Credits: 2 (an unknown listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vinted-item
   */
  item(params: T.VintedItemRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/vinted/item', { body: params }, options);
  }
}

/** Zalando: https://scrapercompany.com/apis */
export class Zalando {
  constructor(private readonly client: Transport) {}

  /**
   * Zalando search: one page of products.
   *
   * One page (24) of Zalando products on the market's Zalando site.
   *
   * Each product carries the price shown, the regular price and the amount off, the currency,
   * brand, category, image and link; `total_results` is the search's result count.
   *
   * Credits: 5 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/zalando-search
   */
  search(
    params: T.ZalandoSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/retail/zalando/search', { body: params }, options);
  }
}
