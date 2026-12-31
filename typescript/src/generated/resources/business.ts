// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** BBB: https://scrapercompany.com/apis */
export class Bbb {
  constructor(private readonly client: Transport) {}

  /**
   * Search Better Business Bureau (BBB) business directory.
   *
   * Search BBB businesses in the US and Canada with ratings, accreditation, phones, and
   * categories.
   *
   * Credits: 2 per page of up to 50 businesses (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bbb-search
   */
  search(params: T.BbbSearchRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bbb/search', { body: params }, options);
  }

  /**
   * Read a full BBB business profile with principals, website, rating, and complaint counts.
   *
   * Fetch a complete BBB business profile from its BBB profile URL or path.
   *
   * Credits: 2 (an unknown profile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bbb-business
   */
  business(
    params: T.BbbBusinessRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bbb/business', { body: params }, options);
  }

  /**
   * Read paginated customer reviews for a BBB business.
   *
   * Fetch paginated customer reviews and business responses for a BBB business.
   *
   * Credits: 2 per page of up to 50 reviews (an empty page, an unknown profile and failed requests
   * are free)
   *
   * @see https://scrapercompany.com/docs/reference/bbb-reviews
   */
  reviews(
    params?: T.BbbReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bbb/reviews', { body: params ?? {} }, options);
  }
}

/** Brazil CNPJ: https://scrapercompany.com/apis */
export class BrazilCnpj {
  constructor(private readonly client: Transport) {}

  /**
   * Lookup a Brazilian company by 14-digit CNPJ (Receita Federal).
   *
   * Look up a Brazilian company by 14-digit CNPJ in Receita Federal, returning status, CNAE
   * activity, address, and partners.
   *
   * Credits: 2 per company (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/brazil-cnpj-lookup
   */
  lookup(
    params: T.BrazilCnpjLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/brazil_cnpj/lookup', { body: params }, options);
  }
}

/** Businesses for sale: https://scrapercompany.com/apis */
export class BusinessesForSale {
  constructor(private readonly client: Transport) {}

  /**
   * Empire Flippers: online businesses for sale or sold.
   *
   * One page of Empire Flippers listings, newest first: asking price, monthly and annual revenue
   * and net profit, profit margin, the multiple (monthly and annual, on SDE or net profit),
   * business model, niche, platforms, MRR and churn for SaaS, age, the seller's summary, risks,
   * opportunities, reason for sale, and a link. `sold` lists businesses already sold, with the
   * asking price and multiple they were listed at (the sale price is not published).
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/empireflippers-listings
   */
  empireflippersListings(
    params?: T.EmpireFlippersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/businesses_for_sale/empireflippers', { body: params ?? {} }, options);
  }
}

/** California State Bar: https://scrapercompany.com/apis */
export class CaliforniaBar {
  constructor(private readonly client: Transport) {}

  /**
   * Search California State Bar licensed attorneys.
   *
   * Search California State Bar attorneys by name or Bar number with license status, city, and
   * admission date.
   *
   * Credits: 2 per call of up to 100 attorneys (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/california-bar-search
   */
  search(
    params: T.CaliforniaBarSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/california_bar/search', { body: params }, options);
  }

  /**
   * Read full California State Bar attorney profile with email and history.
   *
   * Fetch complete California State Bar profile: status, email, address, phone, law school, and
   * status/disciplinary history.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/california-bar-attorney
   */
  attorney(
    params: T.CaliforniaBarAttorneyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/california_bar/attorney', { body: params }, options);
  }
}

/** Capterra: https://scrapercompany.com/apis */
export class Capterra {
  constructor(private readonly client: Transport) {}

  /**
   * Capterra product search.
   *
   * Software products matching a name, as Capterra's search lists them.
   *
   * Each row carries the `product_id` that `POST /v1/capterra/reviews` takes, the name, Capterra's
   * average rating and review count, the short description, logo and links. No match is an empty
   * list and is not charged.
   *
   * Credits: 2 (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/capterra-search
   */
  search(
    params: T.CapterraSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/capterra/search', { body: params }, options);
  }

  /**
   * Capterra product reviews, 25 a page.
   *
   * One page (25) of a product's reviews, newest first, with its ratings.
   *
   * The product block carries the overall rating, the review count and the
   * ease-of-use, features, customer-support and value-for-money averages.
   * Each review carries its overall and detailed ratings (likelihood to
   * recommend is 0-10), title, text, pros, cons, reviewer (name, job
   * title, industry, company size, time used), incentive and channel, and
   * the products considered or switched from. `source` says where the
   * review was written: Capterra's page also shows reviews written on G2,
   * and labels them. `summary_only` reviews carry a one-paragraph
   * `summary` instead of title, pros and cons. An unknown product is a 404
   * and a page past the last one is empty; neither is charged.
   *
   * Credits: 2 per page of 25 (an unknown product, a page past the last one and failed requests
   * are free)
   *
   * @see https://scrapercompany.com/docs/reference/capterra-reviews
   */
  reviews(
    params: T.CapterraReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/capterra/reviews', { body: params }, options);
  }
}

/** CFPB Consumer Complaints: https://scrapercompany.com/apis */
export class Cfpb {
  constructor(private readonly client: Transport) {}

  /**
   * Search US CFPB consumer complaints against banks, lenders, and fintechs.
   *
   * Search US CFPB consumer financial complaints by keyword, company, product, state, and date
   * range.
   *
   * Credits: 2 per page of up to 100 complaints (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cfpb-search
   */
  search(
    params?: T.CfpbSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cfpb/search', { body: params ?? {} }, options);
  }

  /**
   * Read a single US CFPB consumer complaint record by ID.
   *
   * Fetch complete CFPB complaint details including product, issue, consumer narrative, and
   * company response.
   *
   * Credits: 2 (an unknown complaint and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cfpb-complaint
   */
  complaint(
    params: T.CfpbComplaintRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/cfpb/complaint', { body: params }, options);
  }
}

/** Clutch: https://scrapercompany.com/apis */
export class Clutch {
  constructor(private readonly client: Transport) {}

  /**
   * Clutch.co B2B agency directory listings (up to 50 per page).
   *
   * One page (up to 50) of B2B agencies from a Clutch.co directory category.
   *
   * Give a `category` path (such as ``developers``, ``developers/new-york``,
   * ``us/developers``, ``agencies/digital-marketing``, ``seo-firms``) or a full
   * Clutch.co directory `url`, plus optional `min_budget`, `hourly_rate`,
   * `agency_size`, `min_reviews`, `sort_by`, and `page`. Each row includes
   * `provider_id`, `name`, `slug`, `url`, clean decoded `website`, `rating`,
   * `review_count`, verification tier, `min_project_size`, `hourly_rate`,
   * `employees`, `location`, `services` mix, and `description`.
   *
   * Empty pages, unknown categories (404), and 503 refusals are not billed.
   *
   * Credits: 2 per page of up to 80 (an empty page, an unknown category and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/clutch-directory
   */
  directory(
    params?: T.ClutchDirectoryRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/clutch/directory', { body: params ?? {} }, options);
  }

  /**
   * Search Clutch.co for matching B2B companies and directory categories.
   *
   * Search Clutch.co by keyword or company name.
   *
   * Returns matching `companies` (with `slug` to feed into `/v1/clutch/company`
   * or `/v1/clutch/reviews`, rating, and review count) and matching directory
   * `categories` (with `path` to feed into `/v1/clutch/directory`). Empty
   * answers are not billed.
   *
   * Credits: 1 (no matches and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/clutch-search
   */
  search(
    params: T.ClutchSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/clutch/search', { body: params }, options);
  }

  /**
   * One Clutch.co B2B company profile in full.
   *
   * Full profile of one Clutch.co B2B agency by `slug` or profile `url`.
   *
   * Includes clean decoded `website`, `phone`, `address`, `founded` year,
   * `rating`, `review_count`, verification tier, `min_project_size`,
   * `hourly_rate`, `employees`, `locations_summary`, `languages_summary`,
   * `timezones_summary`, `social_links`, `certifications`, `service_lines`
   * with percentage splits, `industries`, `client_sizes`, and `focus_areas`.
   * Unknown companies return 404 and are not billed.
   *
   * Credits: 2 (an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/clutch-company
   */
  company(
    params?: T.ClutchCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/clutch/company', { body: params ?? {} }, options);
  }

  /**
   * Verified B2B client reviews of a Clutch.co company.
   *
   * One page (up to 10) of verified B2B client reviews for a Clutch.co company.
   *
   * Give `slug` or profile `url`, plus `page` (1-indexed). Each review carries
   * `review_id`, `title`, `date`, overall `rating` and sub-ratings (`quality`,
   * `schedule`, `cost`, `willing_to_refer`), `quote`, `summary`, `feedback`,
   * `services`, `project_size`, `project_length`, and reviewer details
   * (`reviewer_title`, `reviewer_name`, `reviewer_industry`, `reviewer_location`,
   * `reviewer_company_size`, `review_type`, `verified`). Empty pages and
   * unknown companies (404) are not billed.
   *
   * Credits: 2 per page of 10 (an empty page, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/clutch-reviews
   */
  reviews(
    params?: T.ClutchReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/clutch/reviews', { body: params ?? {} }, options);
  }
}

/** CMS US Hospitals: https://scrapercompany.com/apis */
export class CmsHospitals {
  constructor(private readonly client: Transport) {}

  /**
   * Search 5,400+ US Medicare hospitals with phones, star ratings, ownership and quality metrics.
   *
   * Search official US CMS Hospital General Information records by state, name, city, type, and
   * rating.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/cms-hospitals-search
   */
  search(
    params?: T.CmsHospitalsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CmsHospitalsSearchResponse>> {
    return this.client.request<T.CmsHospitalsSearchResponse>('POST', '/v1/cms_hospitals/search', { body: params ?? {} }, options);
  }
}

/** Code Violations: https://scrapercompany.com/apis */
export class CodeViolations {
  constructor(private readonly client: Transport) {}

  /**
   * Search Chicago municipal building code violations.
   *
   * Search official Chicago municipal building code violations and inspector comments.
   *
   * Credits: 2 per search of up to 100 violations (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/code-violations-search
   */
  search(
    params?: T.CodeViolationsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/code_violations/search', { body: params ?? {} }, options);
  }
}

/** Brazil ComexStat: https://scrapercompany.com/apis */
export class Comexstat {
  constructor(private readonly client: Transport) {}

  /**
   * Query Brazil import/export trade flows (USD FOB & KG) from ComexStat.
   *
   * Query MDIC ComexStat bilateral import/export totals by country, state, NCM/HS code or port.
   *
   * Credits: 2 per call of up to 500 rows (no rows and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/comexstat-trade
   */
  trade(
    params?: T.ComexStatTradeRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/comexstat/trade', { body: params ?? {} }, options);
  }

  /**
   * Look up ComexStat filter codes and latest release date.
   *
   * Look up MDIC ComexStat country, state, NCM/HS code or port IDs plus latest data release date.
   *
   * Credits: 2 per call of up to 200 codes (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/comexstat-metadata
   */
  metadata(
    params?: T.ComexStatMetadataRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/comexstat/metadata', { body: params ?? {} }, options);
  }
}

/** Companies House: https://scrapercompany.com/apis */
export class CompaniesHouse {
  constructor(private readonly client: Transport) {}

  /**
   * Search UK Companies House by company name or number.
   *
   * Search the UK Companies House register (20 companies per page).
   *
   * Credits: 2 per page of 20 companies (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/companies-house-search
   */
  search(
    params: T.CompaniesHouseSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/companies_house/search', { body: params }, options);
  }

  /**
   * Read a UK company overview from Companies House.
   *
   * Fetch a UK company's status, type, incorporation date, registered office address, and SIC
   * codes.
   *
   * Credits: 2 (an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/companies-house-company
   */
  company(
    params: T.CompaniesHouseCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/companies_house/company', { body: params }, options);
  }

  /**
   * List directors and secretaries for a UK company.
   *
   * Fetch paginated company officers (directors and secretaries) from UK Companies House.
   *
   * Credits: 2 per page (an empty page, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/companies-house-officers
   */
  officers(
    params: T.CompaniesHouseOfficersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/companies_house/officers', { body: params }, options);
  }

  /**
   * List statutory filing history for a UK company.
   *
   * Fetch paginated statutory filings (date, form type, description, and PDF link) from UK
   * Companies House.
   *
   * Credits: 2 per page (an empty page, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/companies-house-filings
   */
  filings(
    params: T.CompaniesHouseFilingsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/companies_house/filings', { body: params }, options);
  }
}

/** Company Enrichment: https://scrapercompany.com/apis */
export class CompanyEnrichment {
  constructor(private readonly client: Transport) {}

  /**
   * Resolve a company name to its canonical domain and website.
   *
   * Resolve a company name to its canonical apex domain, HTTPS website URL, matched company name,
   * confidence score (0.0-1.0), optional logo URL, and ranked candidate alternatives.
   *
   * Provide an optional two-letter ISO `country` hint (for example `DE`, `FR`,
   * `AU`) to prefer regional entities and country-code domains. Social
   * networks, directories, and parked domains are filtered out. Returns HTTP
   * 404 (not billed) when no valid company domain matches.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/company-domain
   */
  domain(
    params: T.CompanyDomainRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CompanyDomainResponse>> {
    return this.client.request<T.CompanyDomainResponse>('POST', '/v1/company/domain', { body: params }, options);
  }
}

/** Corporate: https://scrapercompany.com/apis */
export class Corporate {
  constructor(private readonly client: Transport) {}

  /**
   * WARN Act layoff notices (Texas).
   *
   * WARN Act layoff notices filed with the Texas Workforce Commission, by company, city, date and
   * employees affected.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/corporate-layoffs
   */
  layoffs(
    params?: T.CorporateLayoffsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/corporate/layoffs', { body: params ?? {} }, options);
  }

  /**
   * Official US Federal NAICS industry code hierarchy & search.
   *
   * Look up official US Federal NAICS industry codes and sub-industries by 2-6 digit code or
   * description keyword.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/corporate-naics
   */
  naics(
    params?: T.CorporateNaicsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/corporate/naics', { body: params ?? {} }, options);
  }
}

/** Domains: https://scrapercompany.com/apis */
export class Domains {
  constructor(private readonly client: Transport) {}

  /**
   * Domain RDAP registration metadata + live DNS / MX / SPF / DMARC.
   *
   * Fetch official IANA RDAP registration metadata (registrar, dates, nameservers, DNSSEC) and
   * live DNS / MX / SPF / DMARC security records.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/domains-intel
   */
  intel(
    params: T.DomainsIntelRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/domains/intel', { body: params }, options);
  }

  /**
   * Company logo, apple-touch-icon, favicon & og:image resolver.
   *
   * Resolve high-res company logo, apple-touch-icon, favicon, and og:image URLs for any domain.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/domains-logo
   */
  logo(params: T.DomainsLogoRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/domains/logo', { body: params }, options);
  }
}

/** Email Verifier: https://scrapercompany.com/apis */
export class EmailVerifier {
  constructor(private readonly client: Transport) {}

  /**
   * Verify a single email address (syntax, MX, SPF, DMARC, optional live mailbox check).
   *
   * Validate an email address via RFC syntax, DNS MX/SPF/DMARC lookup, disposable/role detection
   * and score.
   *
   * Set `check_mailbox: true` to run live mailbox-level deliverability verification (holds up to
   * 10 credits and settles from actual cost, minimum 2 credits; requires paid credits).
   *
   * Credits: 2 for DNS-only checks (default `check_mailbox: false`; no mail is sent and the
   * mailbox is not confirmed). With `check_mailbox: true`, holds 10 credits and settles at 2 to 10
   * credits (`x-credits-charged` shows what a call cost; requires paid credits). Failed requests
   * are free.
   *
   * @see https://scrapercompany.com/docs/reference/email-verify
   */
  verify(
    params: T.EmailVerifyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.EmailVerifyResponse>> {
    return this.client.request<T.EmailVerifyResponse>('POST', '/v1/email/verify', { body: params }, options);
  }

  /**
   * Verify up to 100 email addresses (or up to 25 with live mailbox checks).
   *
   * Validate up to 100 email addresses with shared per-domain DNS MX/SPF/DMARC caching and summary
   * counts.
   *
   * Set `check_mailbox: true` to run live mailbox-level deliverability checks for up to 25
   * addresses (holds up to 10 credits per email and settles from actual cost, minimum 2 credits;
   * requires paid credits).
   *
   * Credits: 2 for a DNS-only batch of up to 100 emails (default `check_mailbox: false`; no mail
   * is sent and no mailbox is confirmed). With `check_mailbox: true` (up to 25 emails), holds 10
   * credits per email and settles at 2 to 10 credits per email (`x-credits-charged` shows what a
   * call cost; requires paid credits). Failed requests are free.
   *
   * @see https://scrapercompany.com/docs/reference/email-verify-batch
   */
  verifyBatch(
    params: T.EmailVerifyBatchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.EmailVerifyBatchResponse>> {
    return this.client.request<T.EmailVerifyBatchResponse>('POST', '/v1/email/verify_batch', { body: params }, options);
  }
}

/** EPA ECHO: https://scrapercompany.com/apis */
export class EpaEcho {
  constructor(private readonly client: Transport) {}

  /**
   * Search US EPA-regulated industrial facilities and compliance history.
   *
   * Search 1.5M+ US industrial facilities in EPA ECHO by name, city, state, ZIP, NAICS, or
   * noncompliance flag.
   *
   * Credits: 2 per page of up to 100 facilities (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/epa-echo-facilities
   */
  facilities(
    params?: T.EpaEchoFacilitiesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/epa_echo/facilities', { body: params ?? {} }, options);
  }

  /**
   * Read an EPA ECHO Detailed Facility Report (DFR) by Registry ID.
   *
   * Fetch Detailed Facility Report permits, NAICS classifications, and statute-level enforcement
   * summaries.
   *
   * Credits: 2 (an unknown facility and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/epa-echo-facility
   */
  facility(
    params: T.EpaEchoFacilityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/epa_echo/facility', { body: params }, options);
  }
}

/** Estonia Companies: https://scrapercompany.com/apis */
export class EstoniaCompanies {
  constructor(private readonly client: Transport) {}

  /**
   * Search Estonian companies in the e-Business Register (Äriregister).
   *
   * Search Estonian legal entities by name or registry code in Äriregister.
   *
   * Credits: 2 per call of up to 50 companies (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/estonia-companies-search
   */
  search(
    params: T.EstoniaCompaniesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/estonia_companies/search', { body: params }, options);
  }

  /**
   * Read full Estonian Äriregister company profile by registry code or URL.
   *
   * Fetch complete Estonian Äriregister profile: EUID, LEI, legal form, share capital, VAT number,
   * address, phone, and website.
   *
   * Credits: 2 (an unknown registry code and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/estonia-companies-company
   */
  company(
    params: T.EstoniaCompaniesCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/estonia_companies/company', { body: params }, options);
  }
}

/** EU TED: https://scrapercompany.com/apis */
export class EuTed {
  constructor(private readonly client: Transport) {}

  /**
   * Search EU TED public procurement tenders.
   *
   * Search EU TED procurement tenders by keyword, buyer country, CPV code, or date range.
   *
   * Credits: 2 per page of up to 100 notices (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/eu-ted-search
   */
  search(
    params?: T.EuTedSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/eu_ted/search', { body: params ?? {} }, options);
  }

  /**
   * Read one EU TED procurement notice by publication number.
   *
   * Fetch full EU TED tender notice metadata, description, and direct HTML/PDF/XML document links.
   *
   * Credits: 2 (an unknown notice and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/eu-ted-notice
   */
  notice(
    params: T.EuTedNoticeRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/eu_ted/notice', { body: params }, options);
  }
}

/** Facebook Marketplace: https://scrapercompany.com/apis */
export class FacebookMarketplace {
  constructor(private readonly client: Transport) {}

  /**
   * Facebook Marketplace listings for a city or a point.
   *
   * Marketplace listings for a city, a pasted Marketplace URL, or a point.
   *
   * Give a `city` as the place name Facebook uses in its Marketplace
   * URLs (`nyc`, `la`, `toronto`, `london_ontario`; `London, Ontario` is
   * turned into `london_ontario`), paste a `url` from
   * facebook.com/marketplace (a city page, a city category such as
   * `/marketplace/toronto/vehicles`, or a city search), or give
   * `latitude` and `longitude` alone to search around that point. A city
   * Facebook does not recognise is a 404 and is not billed, never
   * another city's listings.
   *
   * Each listing carries the title, the price with its formatted text and currency, the
   * struck-through original price when there is one, city/state, photo, seller name and id,
   * live/sold/pending state, category id and delivery types. `sort` is Facebook's own order.
   *
   * `include_details` also reads each listing's own page (description,
   * all photos, attributes, category name, listing date) for up to 20
   * listings; each listing read adds the item price. An empty result is
   * not billed. Can take several seconds, longer with details.
   *
   * Credits: 2 (no listings and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-marketplace-search
   */
  search(
    params?: T.FacebookMarketplaceSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/marketplace/search', { body: params ?? {} }, options);
  }

  /**
   * One Facebook Marketplace listing's detail.
   *
   * One listing by `listing_id` or its item URL.
   *
   * Everything the search card carries, plus the description, every photo, listing attributes, the
   * category name and the listing date when Facebook shows them. An unknown, removed or private
   * listing is a 404 and is not billed.
   *
   * Credits: 2 (an unknown or removed listing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-marketplace-item
   */
  item(
    params?: T.FacebookMarketplaceItemRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/marketplace/item', { body: params ?? {} }, options);
  }
}

/** US Federal Register: https://scrapercompany.com/apis */
export class FederalRegister {
  constructor(private readonly client: Transport) {}

  /**
   * Search US Federal Register rules, proposed rules, notices, and executive orders.
   *
   * Search US Federal Register regulatory filings by keyword, document type, agency, and date
   * range.
   *
   * Credits: 2 per page of up to 100 documents (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/federal-register-search
   */
  search(
    params?: T.FederalRegisterSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/federal_register/search', { body: params ?? {} }, options);
  }

  /**
   * Read full US Federal Register document metadata by document number.
   *
   * Fetch complete Federal Register filing: effective date, comment deadline, CFR references,
   * dockets, and URLs.
   *
   * Credits: 2 (an unknown document and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/federal-register-document
   */
  document(
    params: T.FederalRegisterDocumentRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/federal_register/document', { body: params }, options);
  }
}

/** Florida Bar: https://scrapercompany.com/apis */
export class FloridaBar {
  constructor(private readonly client: Transport) {}

  /**
   * Search Florida Bar licensed attorneys with firms, phones, and emails.
   *
   * Search the Florida Bar Lawyers Directory by name, city, state, and eligibility.
   *
   * Credits: 2 per page of up to 50 attorneys (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/florida-bar-search
   */
  search(
    params?: T.FloridaBarSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/florida_bar/search', { body: params ?? {} }, options);
  }

  /**
   * Look up a Florida Bar attorney by Bar number.
   *
   * Verify Florida Bar license standing, eligibility, firm, address, phone, fax, and email by Bar
   * number.
   *
   * Credits: 2 (an unknown Bar number and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/florida-bar-attorney
   */
  attorney(
    params: T.FloridaBarAttorneyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/florida_bar/attorney', { body: params }, options);
  }
}

/** Florida Sunbiz: https://scrapercompany.com/apis */
export class FloridaSunbiz {
  constructor(private readonly client: Transport) {}

  /**
   * Search Florida Sunbiz corporations and LLCs.
   *
   * Search Florida Division of Corporations (Sunbiz) entities by name, officer, FEI/EIN, or
   * document number.
   *
   * Credits: 2 per page of 20 entities (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/florida-sunbiz-search
   */
  search(
    params?: T.FloridaSunbizSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/florida_sunbiz/search', { body: params ?? {} }, options);
  }

  /**
   * Read a full Florida Sunbiz entity record.
   *
   * Pass `entity` as a Sunbiz detail URL (the `detail_url` of a `POST /v1/florida_sunbiz/search`
   * result) or as a document number (`465121`, `P97000024724`).
   *
   * Fetch full Florida Sunbiz corporation/LLC details: FEI/EIN, status, addresses, registered
   * agent, officers, and annual reports.
   *
   * Credits: 2 (an unknown entity and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/florida-sunbiz-entity
   */
  entity(
    params: T.FloridaSunbizEntityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/florida_sunbiz/entity', { body: params }, options);
  }
}

/** Florida UCC: https://scrapercompany.com/apis */
export class FloridaUcc {
  constructor(private readonly client: Transport) {}

  /**
   * Search Florida UCC debtor lien filings.
   *
   * Search Florida UCC-1/UCC-3 debtor lien records by organization or individual debtor name.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/florida-ucc-search
   */
  search(
    params: T.FloridaUccSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/florida_ucc/search', { body: params }, options);
  }

  /**
   * Read full debtors and secured parties for one Florida UCC filing.
   *
   * Fetch complete Florida UCC filing details: UCC number, status, dates, all debtors, and all
   * secured parties.
   *
   * Credits: 2 (an unknown filing and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/florida-ucc-filing
   */
  filing(
    params: T.FloridaUccFilingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/florida_ucc/filing', { body: params }, options);
  }
}

/** FMCSA Carriers: https://scrapercompany.com/apis */
export class FmcsaCarriers {
  constructor(private readonly client: Transport) {}

  /**
   * Search US DOT / FMCSA trucking carriers and freight brokers by name.
   *
   * Search US DOT FMCSA SAFER carriers and freight brokers by company name.
   *
   * Credits: 2 per call of up to 100 carriers (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/fmcsa-search
   */
  fmcsaSearch(
    params: T.FmcsaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/fmcsa/search', { body: params }, options);
  }

  /**
   * Read full US FMCSA SAFER Company Snapshot by USDOT or MC/MX number.
   *
   * Fetch full FMCSA SAFER Company Snapshot: status, address, phone, power units, drivers, cargo,
   * and safety rating.
   *
   * Credits: 2 (an unknown USDOT or MC number and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/fmcsa-carrier
   */
  fmcsaCarrier(
    params?: T.FmcsaCarrierRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/fmcsa/carrier', { body: params ?? {} }, options);
  }
}

/** France Companies: https://scrapercompany.com/apis */
export class FranceCompanies {
  constructor(private readonly client: Transport) {}

  /**
   * Search French companies in INSEE SIRENE & RNE.
   *
   * Search 16M+ French companies by name, SIREN, postal code, department, or NAF code.
   *
   * Credits: 2 per page of up to 25 companies (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/france-companies-search
   */
  search(
    params?: T.FranceCompaniesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/france_companies/search', { body: params ?? {} }, options);
  }

  /**
   * Read a French company profile by SIREN, SIRET, or portal URL.
   *
   * Fetch full French company details: directors (dirigeants), revenue/net income, VAT,
   * headquarters, and establishments.
   *
   * Credits: 2 (an unknown SIREN and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/france-companies-company
   */
  company(
    params: T.FranceCompaniesCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/france_companies/company', { body: params }, options);
  }
}

/** France RGE: https://scrapercompany.com/apis */
export class FranceRge {
  constructor(private readonly client: Transport) {}

  /**
   * Search French ADEME RGE certified energy contractors.
   *
   * Search the French ADEME RGE registry of certified energy-efficiency contractors by name or
   * department.
   *
   * Credits: 2 per search of up to 100 contractors (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/france-rge-search
   */
  search(
    params?: T.FranceRgeSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/france_rge/search', { body: params ?? {} }, options);
  }
}

/** G2: https://scrapercompany.com/apis */
export class G2 {
  constructor(private readonly client: Transport) {}

  /**
   * G2 reviews for a product.
   *
   * The 25 newest G2 reviews for a product.
   *
   * Each review has the reviewer's star rating, title, answers, role and
   * date; the product's aggregate rating and rating count are null.
   * `stars` keeps one star rating (5 = 4.5-5 stars, 4 = 3.5-4, 3 = 2.5-3,
   * 2 = 1.5-2, 1 = 0-1). Only page 1 is available: a later page is a 422.
   * An unknown product is a 404 and a page G2 refuses is a 503, never an
   * empty result.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/g2-reviews
   */
  reviews(
    params: T.G2ReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/g2/reviews', { body: params }, options);
  }
}

/** GLEIF LEI: https://scrapercompany.com/apis */
export class GleifLei {
  constructor(private readonly client: Transport) {}

  /**
   * Search global legal entities in the GLEIF LEI registry.
   *
   * Search 2.8M+ global legal entities across 200+ jurisdictions by name, country, BIC, or ISIN.
   *
   * Credits: 2 per page of up to 100 entities (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/gleif-search
   */
  gleifSearch(
    params?: T.GleifSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/gleif/search', { body: params ?? {} }, options);
  }

  /**
   * Read a full GLEIF LEI record by 20-character LEI or URL.
   *
   * Fetch complete GLEIF LEI record: legal/HQ addresses, registration authority ID, legal form,
   * BIC, and renewal dates.
   *
   * Credits: 2 (an unknown LEI and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/gleif-entity
   */
  gleifEntity(
    params: T.GleifEntityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/gleif/entity', { body: params }, options);
  }

  /**
   * Read corporate parent and subsidiary ownership tree for an LEI.
   *
   * Fetch direct parent, ultimate parent, direct children, and ultimate children for a GLEIF LEI.
   *
   * Credits: 2 per LEI (an unknown LEI and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/gleif-relationships
   */
  gleifRelationships(
    params: T.GleifRelationshipsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/gleif/relationships', { body: params }, options);
  }
}

/** Grants.gov: https://scrapercompany.com/apis */
export class GrantsGov {
  constructor(private readonly client: Transport) {}

  /**
   * Search US Federal grant opportunities and RFPs.
   *
   * Search official Grants.gov federal grant opportunities and forecasted RFPs by keyword.
   *
   * Credits: 2 per page of up to 100 opportunities (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/grants-gov-search
   */
  search(
    params: T.GrantsGovSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/grants_gov/search', { body: params }, options);
  }
}

/** Greece GEMI: https://scrapercompany.com/apis */
export class GreeceGemi {
  constructor(private readonly client: Transport) {}

  /**
   * Search Greek companies in GEMI by name, GEMI number, or AFM.
   *
   * Search the Greek General Commercial Registry (GEMI) with optional city/postcode filters.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/greece-gemi-search
   */
  search(
    params: T.GreeceGemiSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/greece_gemi/search', { body: params }, options);
  }

  /**
   * Read a Greek GEMI company overview by GEMI number, AFM, or URL.
   *
   * Fetch a Greece GEMI company profile: AFM, legal type, status, dates, address, phone, email,
   * chamber, and objective.
   *
   * Credits: 2 (an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/greece-gemi-company
   */
  company(
    params: T.GreeceGemiCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/greece_gemi/company', { body: params }, options);
  }

  /**
   * List board members, officers, and shareholders for a Greek GEMI company.
   *
   * Fetch Greece GEMI directors, executives, and shareholders with roles, AFM, active status, and
   * term dates.
   *
   * Credits: 2 per company (no people listed, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/greece-gemi-persons
   */
  persons(
    params: T.GreeceGemiPersonsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/greece_gemi/persons', { body: params }, options);
  }
}

/** US Import Records: https://scrapercompany.com/apis */
export class Importyeti {
  constructor(private readonly client: Transport) {}

  /**
   * Find US importers and their foreign suppliers by name or address.
   *
   * One page (10) of companies and suppliers found in US customs bills of lading.
   *
   * Each result carries the name, whether it is a company (US importer) or a supplier (foreign
   * shipper), country, address, total shipments, most recent shipment date and the profile link to
   * pass to /v1/importyeti/profile. Search by name or by address; filter to companies or
   * suppliers. An empty page is not charged.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/importyeti-search
   */
  search(
    params: T.ImportYetiSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/importyeti/search', { body: params }, options);
  }

  /**
   * A US importer's or foreign supplier's shipment profile.
   *
   * One company's or supplier's US import history from customs bills of lading.
   *
   * Returns names it ships under, address, website, total and last-12-month shipments, first and
   * last shipment dates, estimated shipping spend, FCL and LCL share, average TEU, top trading
   * partners (its suppliers for a company, its customers for a supplier) with shipment counts,
   * weight and HS codes, HS and HTS codes, port-to-port lanes, carriers, notify parties,
   * trademarks and the most recent shipments. Set include_time_series for monthly totals. No
   * contact details are returned. An unknown profile is a 404 and is not charged.
   *
   * Credits: 5 (an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/importyeti-profile
   */
  profile(
    params?: T.ImportYetiProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/importyeti/profile', { body: params ?? {} }, options);
  }

  /**
   * US imports under one HS code: totals, origins, top importers and suppliers.
   *
   * US import shipments recorded under one HS code (2, 4 or 6 digits).
   *
   * Returns the code's description, total shipments, weight and TEU, the date range covered, the
   * top origin countries, the top importers and suppliers with their shipment counts, the US
   * tariff lines under the code and the most recent shipments. An unknown code is a 404 and is not
   * charged.
   *
   * Credits: 3 (an unknown code and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/importyeti-hs-code
   */
  hsCode(
    params: T.ImportYetiHsCodeRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/importyeti/hs-code', { body: params }, options);
  }
}

/** NHTSA Vehicles: https://scrapercompany.com/apis */
export class Nhtsa {
  constructor(private readonly client: Transport) {}

  /**
   * Decode a vehicle VIN with US DOT NHTSA data.
   *
   * Decode any 11-17 character VIN to make, model, year, trim, body class, engine, fuel, and
   * assembly plant.
   *
   * Credits: 2 (a VIN that does not decode and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nhtsa-vin
   */
  vin(params: T.NhtsaVinRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nhtsa/vin', { body: params }, options);
  }

  /**
   * Fetch NHTSA vehicle safety recalls by make, model, and year.
   *
   * List US DOT NHTSA safety recall campaigns, affected components, consequences, and remedies.
   *
   * Credits: 2 per call of up to 100 recalls (no recalls and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nhtsa-recalls
   */
  recalls(
    params: T.NhtsaRecallsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nhtsa/recalls', { body: params }, options);
  }

  /**
   * Fetch NHTSA consumer defect complaints by make, model, and year.
   *
   * List NHTSA consumer defect complaints including crash/fire flags, components, and summaries.
   *
   * Credits: 2 per call of up to 100 complaints (no complaints and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nhtsa-complaints
   */
  complaints(
    params: T.NhtsaComplaintsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nhtsa/complaints', { body: params }, options);
  }
}

/** North Data EU Companies: https://scrapercompany.com/apis */
export class Northdata {
  constructor(private readonly client: Transport) {}

  /**
   * Search European companies, register numbers and locations on North Data.
   *
   * Search European companies across DE, FR, AT, CH, BE, UK, and more on North Data.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/northdata-search
   */
  search(
    params: T.NorthDataSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.NorthDataSearchResponse>> {
    return this.client.request<T.NorthDataSearchResponse>('POST', '/v1/northdata/search', { body: params }, options);
  }
}

/** Norway Companies (BRREG): https://scrapercompany.com/apis */
export class NorwayBrreg {
  constructor(private readonly client: Transport) {}

  /**
   * Search Norwegian companies in Brønnøysundregistrene.
   *
   * Search Norwegian legal entities in Brønnøysundregistrene by name, organization form, and
   * municipality.
   *
   * Credits: 2 per page of up to 100 companies (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/norway-brreg-search
   */
  search(
    params: T.NorwayBrregSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/norway_brreg/search', { body: params }, options);
  }

  /**
   * Read a Norwegian company profile by 9-digit org number or URL.
   *
   * Fetch complete Norwegian BRREG company profile: NACE code, employees, share capital, VAT
   * status, and addresses.
   *
   * Credits: 2 (an unknown organization number and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/norway-brreg-company
   */
  company(
    params: T.NorwayBrregCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/norway_brreg/company', { body: params }, options);
  }

  /**
   * Read CEO, board members, and auditors for a Norwegian company.
   *
   * Fetch Brønnøysundregistrene roles (CEO, board chair, directors, auditor) for a 9-digit org
   * number.
   *
   * Credits: 2 per company (no roles listed, an unknown organization number and failed requests
   * are free)
   *
   * @see https://scrapercompany.com/docs/reference/norway-brreg-roles
   */
  roles(
    params: T.NorwayBrregRolesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/norway_brreg/roles', { body: params }, options);
  }
}

/** CMS NPI Registry: https://scrapercompany.com/apis */
export class Npi {
  constructor(private readonly client: Transport) {}

  /**
   * Search US doctors, clinicians, and healthcare organizations (CMS NPI).
   *
   * Search the US CMS NPPES NPI Registry by name, organization, specialty taxonomy, city, state,
   * or ZIP.
   *
   * Credits: 2 per page of up to 200 providers (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/npi-search
   */
  search(
    params?: T.NpiSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/npi/search', { body: params ?? {} }, options);
  }

  /**
   * Look up a US healthcare provider or organization by 10-digit NPI.
   *
   * Fetch full CMS NPI record for one individual clinician or healthcare organization by 10-digit
   * NPI.
   *
   * Credits: 2 (an unknown NPI and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/npi-provider
   */
  provider(
    params: T.NpiProviderRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/npi/provider', { body: params }, options);
  }
}

/** OpenVC Investors: https://scrapercompany.com/apis */
export class Openvc {
  constructor(private readonly client: Transport) {}

  /**
   * Search OpenVC venture capital, angel, and family-office investors.
   *
   * Search OpenVC investors by keyword or curated list with check sizes, funding stages,
   * countries, and theses.
   *
   * Credits: 2 per call of up to 100 investors (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openvc-search
   */
  search(
    params?: T.OpenVcSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/openvc/search', { body: params ?? {} }, options);
  }

  /**
   * Read full OpenVC investor fund profile and team.
   *
   * Fetch full OpenVC investor profile: investor type, check size, stages, countries, description,
   * website, and team.
   *
   * Credits: 2 (an unknown fund and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openvc-fund
   */
  fund(params: T.OpenVcFundRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/openvc/fund', { body: params }, options);
  }
}

/** People: https://scrapercompany.com/apis */
export class People {
  constructor(private readonly client: Transport) {}

  /**
   * Search public professional profiles by name.
   *
   * Find candidate public professional profiles by person name without a company domain.
   *
   * Supply either a full `name` (at least first and last name) or both
   * `first_name` and `last_name`. Optionally narrow results with `location`,
   * `title` (job role keyword), `company` (company name hint), `limit` (1-50,
   * default 10), and `page` (1-20, default 1).
   *
   * Each candidate carries `full_name`, `first_name`, `last_name`,
   * `public_identifier`, canonical `profile_url` and `linkedin_url`
   * (`https://www.linkedin.com/in/<handle>`), `headline`, `title`,
   * `company` / `company_name`, `location`, `about` (when derivable from the
   * snippet), and `snippet`. Non-profile pages are excluded, results are
   * deduplicated by profile handle, and only candidates whose name plausibly
   * matches the requested first and last name are returned.
   *
   * Costs 2 credits when at least one candidate is returned. Empty results, validation errors, and
   * upstream failures are not billed.
   *
   * Credits: 2 when at least one candidate is returned (empty results, validation errors and
   * failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/people-search
   */
  search(
    params?: T.PeopleSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.PeopleSearchResponse>> {
    return this.client.request<T.PeopleSearchResponse>('POST', '/v1/people/search', { body: params ?? {} }, options);
  }
}

/** Portugal Companies: https://scrapercompany.com/apis */
export class PortugalCompanies {
  constructor(private readonly client: Transport) {}

  /**
   * Search Portuguese companies by name or NIPC.
   *
   * Search Portuguese companies by company name or 9-digit NIPC/NIF.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/portugal-companies-search
   */
  search(
    params: T.PortugalCompaniesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/portugal_companies/search', { body: params }, options);
  }

  /**
   * Read a Portuguese company profile by NIPC, slug, or URL.
   *
   * Fetch full Portuguese company registry metadata: NIPC, legal form, share capital, CAE codes,
   * and address.
   *
   * Credits: 2 (an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/portugal-companies-company
   */
  company(
    params: T.PortugalCompaniesCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/portugal_companies/company', { body: params }, options);
  }
}

/** Singapore ACRA: https://scrapercompany.com/apis */
export class SingaporeAcra {
  constructor(private readonly client: Transport) {}

  /**
   * Search Singapore ACRA registered companies and UENs.
   *
   * Search Singapore ACRA corporate entities by company name with UEN, status, SSIC codes, and
   * addresses.
   *
   * Credits: 2 per page of up to 100 companies (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/singapore-acra-search
   */
  search(
    params: T.SingaporeAcraSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/singapore_acra/search', { body: params }, options);
  }

  /**
   * Look up a Singapore ACRA corporate entity by UEN.
   *
   * Fetch Singapore ACRA company details by UEN (optionally pass first letter of company name for
   * 1-call lookup).
   *
   * Credits: 2 (an unknown UEN and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/singapore-acra-company
   */
  company(
    params: T.SingaporeAcraCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/singapore_acra/company', { body: params }, options);
  }
}

/** Switzerland Companies (ZEFIX): https://scrapercompany.com/apis */
export class SwitzerlandZefix {
  constructor(private readonly client: Transport) {}

  /**
   * Search Swiss companies in ZEFIX by name or UID.
   *
   * Search Switzerland's Federal Commercial Register (ZEFIX) by company name or CHE UID.
   *
   * Credits: 2 per page of up to 100 companies (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/switzerland-zefix-search
   */
  search(
    params: T.SwitzerlandZefixSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/switzerland_zefix/search', { body: params }, options);
  }

  /**
   * Read full Swiss ZEFIX company profile by EHRAID or CHE UID.
   *
   * Fetch complete Swiss ZEFIX company profile: UID, CHID, purpose, address, audit firms, and
   * former names.
   *
   * Credits: 2 (an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/switzerland-zefix-company
   */
  company(
    params: T.SwitzerlandZefixCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/switzerland_zefix/company', { body: params }, options);
  }
}

/** Industrial Suppliers: https://scrapercompany.com/apis */
export class Thomasnet {
  constructor(private readonly client: Transport) {}

  /**
   * Find industrial suppliers by product, service or company name on ThomasNet.
   *
   * Suppliers on ThomasNet, in ThomasNet's own relevance order.
   *
   * One page (32) by default: name, type with its label, tier, phone,
   * website, full address with coordinates, annual-sales range, employee
   * range, year founded, the matched heading and brands. Sponsored
   * placements are marked (`sponsored`, `sponsoredPosition`) and keep
   * their slots. ThomasNet walls page 2 and later behind registration
   * (a 503 here, never page 1 repeated); set max_results to collect
   * instead (at most 160 per call): the first page of each coverage
   * area, deduped, with exclude_ids skipping suppliers you already
   * hold. The call stops inside the edge timeout and returns
   * `truncated: true` with the suppliers it has; a larger run is the
   * same operation on `POST /v1/async/jobs`. An empty page is not
   * charged.
   *
   * Credits: 22 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/thomasnet-search
   */
  search(
    params: T.ThomasNetSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/thomasnet/search', { body: params }, options);
  }

  /**
   * One ThomasNet supplier's full company profile.
   *
   * Everything ThomasNet publishes about one supplier.
   *
   * The search fields plus the company's own description, headings, product families, brands,
   * personnel with titles, social profiles, certification totals, products and capabilities, news
   * and whitepapers. Set include_emails to also collect the emails the supplier publishes on its
   * own website (each with its source page) and emailsStatus. The anonymous profile carries
   * certification totals, not the certificate list, and no branch locations; both are returned
   * when ThomasNet includes them.
   *
   * Credits: 22 (an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/thomasnet-profile
   */
  profile(
    params?: T.ThomasNetProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/thomasnet/profile', { body: params ?? {} }, options);
  }
}

/** Trustpilot: https://scrapercompany.com/apis */
export class Trustpilot {
  constructor(private readonly client: Transport) {}

  /**
   * Trustpilot reviews for a company domain.
   *
   * One page (20) of Trustpilot reviews.
   *
   * This call can take several seconds. The answer carries the business name, TrustScore, total
   * reviews, and each review's rating (1-5), title, body, author and date.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/trustpilot-reviews
   */
  reviews(
    params: T.TrustpilotReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/trustpilot/reviews', { body: params }, options);
  }
}

/** UK Charity Commission: https://scrapercompany.com/apis */
export class UkCharities {
  constructor(private readonly client: Transport) {}

  /**
   * Search registered charities in England & Wales.
   *
   * Search UK Charity Commission records by name, keyword, or charity number.
   *
   * Credits: 2 per page of up to 50 charities (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/uk-charities-search
   */
  search(
    params: T.UkCharitiesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/uk_charities/search', { body: params }, options);
  }

  /**
   * Read full UK charity financials, trustees, and contact info.
   *
   * Fetch complete UK Charity Commission overview and contact details by org number, charity
   * number, or URL.
   *
   * Credits: 2 (an unknown charity and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/uk-charities-charity
   */
  charity(
    params: T.UkCharitiesCharityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/uk_charities/charity', { body: params }, options);
  }
}

/** UK Contracts Finder: https://scrapercompany.com/apis */
export class UkContracts {
  constructor(private readonly client: Transport) {}

  /**
   * Search UK Government Contracts Finder OCDS procurement notices.
   *
   * Search published UK public-sector tenders, planning notices, and contract awards (OCDS).
   *
   * Credits: 2 per page of up to 100 notices (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/uk-contracts-search
   */
  search(
    params?: T.UkContractsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/uk_contracts/search', { body: params ?? {} }, options);
  }

  /**
   * Read a full UK Contracts Finder OCDS notice by UUID or URL.
   *
   * Fetch full UK Contracts Finder OCDS notice with buyer/supplier parties, contacts, CPV codes,
   * and documents.
   *
   * Credits: 2 (an unknown notice and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/uk-contracts-notice
   */
  notice(
    params: T.UkContractsNoticeRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/uk_contracts/notice', { body: params }, options);
  }
}

/** US Attorneys: https://scrapercompany.com/apis */
export class UsAttorneys {
  constructor(private readonly client: Transport) {}

  /**
   * Search US licensed attorneys across CA, FL, NY, TX, PA, OH, NC, and CO state bars.
   *
   * Search official US state bar and court registries by state, name, city, firm, or bar number.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-attorneys-search
   */
  search(
    params: T.UsAttorneysSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.UsAttorneysSearchResponse>> {
    return this.client.request<T.UsAttorneysSearchResponse>('POST', '/v1/us_attorneys/search', { body: params }, options);
  }
}

/** US Congress Disclosures: https://scrapercompany.com/apis */
export class UsCongress {
  constructor(private readonly client: Transport) {}

  /**
   * Search US House financial disclosures and congressional stock trade (PTR) filings.
   *
   * Search official US House Clerk financial disclosure filings and Periodic Transaction Reports
   * (stock trades).
   *
   * Credits: 2 per search (empty results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-congress-disclosures
   */
  disclosures(
    params?: T.UsCongressDisclosuresRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.UsCongressDisclosuresResponse>> {
    return this.client.request<T.UsCongressDisclosuresResponse>('POST', '/v1/us_congress/disclosures', { body: params ?? {} }, options);
  }
}

/** US Entities: https://scrapercompany.com/apis */
export class UsEntities {
  constructor(private readonly client: Transport) {}

  /**
   * Search US Secretary of State business entity registries (CO, NY).
   *
   * Search official US Secretary of State corporate and LLC registries (Colorado SOS and New York
   * DOS).
   *
   * Credits: 2 per search of up to 100 entities (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-entities-search
   */
  search(
    params?: T.UsEntitiesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_entities/search', { body: params ?? {} }, options);
  }
}

/** US Licenses: https://scrapercompany.com/apis */
export class UsLicenses {
  constructor(private readonly client: Transport) {}

  /**
   * Search US state contractor & professional license registries (TX, WA, CO, CT, NYC, Chicago).
   *
   * Search official US state contractor and professional license registries (Texas, Washington,
   * Colorado, Connecticut, New York City and Chicago), one per call.
   *
   * Credits: 2 per search of up to 100 licenses (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-licenses-search
   */
  search(
    params?: T.UsLicensesSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_licenses/search', { body: params ?? {} }, options);
  }
}

/** US Nonprofits (IRS 990): https://scrapercompany.com/apis */
export class UsNonprofits {
  constructor(private readonly client: Transport) {}

  /**
   * Search US IRS 501(c) tax-exempt nonprofits by name, state, or NTEE code.
   *
   * Search 1.8M+ US IRS tax-exempt nonprofits with EIN, city, state, NTEE code, and 501(c)
   * subsection.
   *
   * Credits: 2 per page of organizations (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-nonprofits-search
   */
  search(
    params?: T.UsNonprofitsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_nonprofits/search', { body: params ?? {} }, options);
  }

  /**
   * Read full US nonprofit profile and multi-year IRS Form 990 financials by EIN.
   *
   * Fetch the IRS nonprofit profile and Form 990 revenue, expenses, assets, liabilities, and
   * filing PDFs by EIN.
   *
   * Credits: 2 (an unknown EIN and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-nonprofits-organization
   */
  organization(
    params: T.UsNonprofitsOrgRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_nonprofits/organization', { body: params }, options);
  }
}

/** US Permits: https://scrapercompany.com/apis */
export class UsPermits {
  constructor(private readonly client: Transport) {}

  /**
   * Search US municipal building permits (NYC, CHI, AUS, SEA, SF).
   *
   * Search official municipal building permits across New York City, Chicago, Austin, Seattle, and
   * San Francisco.
   *
   * Credits: 2 per search of up to 100 permits (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-permits-search
   */
  search(
    params?: T.UsPermitsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_permits/search', { body: params ?? {} }, options);
  }
}

/** USASpending: https://scrapercompany.com/apis */
export class Usaspending {
  constructor(private readonly client: Transport) {}

  /**
   * Search US Federal contract and grant awards.
   *
   * Search official USASpending federal contract and grant awards by keyword and award type.
   *
   * Credits: 2 per page of up to 100 awards (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/usaspending-awards
   */
  awards(
    params: T.UsaSpendingAwardsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/usaspending/awards', { body: params }, options);
  }
}

/** Website Contacts: https://scrapercompany.com/apis */
export class WebsiteContacts {
  constructor(private readonly client: Transport) {}

  /**
   * Find the emails, phone numbers and social links a business publishes on its website.
   *
   * Read a business website's home page and its contact and about pages for the emails, phone
   * numbers and social profile links published there.
   *
   * Credits: 2 per website (a site with no published contact details and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/website-contacts-extract
   */
  extract(
    params: T.WebsiteContactsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/contacts/extract', { body: params }, options);
  }
}

/** Y Combinator Directory: https://scrapercompany.com/apis */
export class Ycombinator {
  constructor(private readonly client: Transport) {}

  /**
   * Search Y Combinator startups by keyword, batch, industry, hiring status and stage.
   *
   * Search 5,000+ Y Combinator companies via YC's live directory index.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/ycombinator-companies
   */
  companies(
    params?: T.YCombinatorCompaniesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.YCombinatorCompaniesResponse>> {
    return this.client.request<T.YCombinatorCompaniesResponse>('POST', '/v1/ycombinator/companies', { body: params ?? {} }, options);
  }
}
