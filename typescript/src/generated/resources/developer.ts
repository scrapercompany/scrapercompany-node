// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** Internet Archive: https://scrapercompany.com/apis */
export class Archive {
  constructor(private readonly client: Transport) {}

  /**
   * Search archive.org books, movies, audio, software and more.
   *
   * One page of archive.org items matching the filters.
   *
   * Each item carries identifier, title, creators, media type, year, language, subjects,
   * collections (personal favourites lists are dropped), download counts, average rating, and the
   * item, download and thumbnail URLs. Search free text, titles or creators; filter by media type,
   * collection, language and year range; sort by relevance, downloads, date, title, creator or
   * rating. An empty page is not charged.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/archive-search
   */
  search(
    params?: T.ArchiveSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/archive/search', { body: params ?? {} }, options);
  }

  /**
   * One archive.org item, optionally with download links.
   *
   * One archive.org item by identifier or archive.org URL.
   *
   * Returns the item record plus its license URL and rights statement when the uploader set them
   * (check them before reusing files). With include_files, every file follows with format, source,
   * size and a direct download URL, optionally kept to the named formats. An unknown identifier is
   * a 404 and is not charged.
   *
   * Credits: 2 (an unknown item and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/archive-item
   */
  item(params: T.ArchiveItemRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/archive/item', { body: params }, options);
  }

  /**
   * Wayback Machine snapshots of one URL.
   *
   * Wayback Machine captures of one URL.
   *
   * mode=available answers the closest snapshot (optionally near a timestamp); mode=snapshots
   * lists captures oldest first with their snapshot URLs. A URL with no snapshot is a 404 and is
   * not charged.
   *
   * Credits: 2 (a URL with no snapshot and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/archive-wayback
   */
  wayback(
    params: T.ArchiveWaybackRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/archive/wayback', { body: params }, options);
  }
}

/** arXiv: https://scrapercompany.com/apis */
export class Arxiv {
  constructor(private readonly client: Transport) {}

  /**
   * Search arXiv scientific preprints by keyword and category.
   *
   * Search arXiv research papers with titles, abstracts, authors, categories, DOIs, and PDF links.
   *
   * Credits: 2 per page of up to 50 papers (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/arxiv-search
   */
  search(
    params: T.ArxivSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/arxiv/search', { body: params }, options);
  }

  /**
   * Read full arXiv paper metadata by arXiv ID or URL.
   *
   * Fetch complete arXiv paper metadata including authors, abstract, categories, DOI, and PDF URL.
   *
   * Credits: 2 (an unknown paper and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/arxiv-paper
   */
  paper(params: T.ArxivPaperRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/arxiv/paper', { body: params }, options);
  }
}

/** ClinicalTrials.gov: https://scrapercompany.com/apis */
export class Clinicaltrials {
  constructor(private readonly client: Transport) {}

  /**
   * Search 500,000+ clinical trials by condition, drug/intervention, sponsor and status.
   *
   * Search ClinicalTrials.gov v2 studies with sponsor, phase, enrollment, conditions, and
   * completion dates.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/clinicaltrials-search
   */
  search(
    params?: T.ClinicalTrialsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.ClinicalTrialsSearchResponse>> {
    return this.client.request<T.ClinicalTrialsSearchResponse>('POST', '/v1/clinicaltrials/search', { body: params ?? {} }, options);
  }

  /**
   * Fetch one ClinicalTrials.gov study record by NCT ID.
   *
   * Fetch full protocol summary, eligibility, interventions, sponsor, and status for one NCT
   * study.
   *
   * Credits: 2 per study lookup (unknown NCT IDs and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/clinicaltrials-study
   */
  study(
    params: T.ClinicalTrialsStudyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.ClinicalTrialsStudyResponse>> {
    return this.client.request<T.ClinicalTrialsStudyResponse>('POST', '/v1/clinicaltrials/study', { body: params }, options);
  }
}

/** CrossRef DOIs: https://scrapercompany.com/apis */
export class Crossref {
  constructor(private readonly client: Transport) {}

  /**
   * Search 160M+ scholarly works and DOIs with citation counts, authors, journals and funders.
   *
   * Search CrossRef scholarly articles, conference papers, and books by keyword, type, and year.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/crossref-search
   */
  search(
    params?: T.CrossRefSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CrossRefSearchResponse>> {
    return this.client.request<T.CrossRefSearchResponse>('POST', '/v1/crossref/search', { body: params ?? {} }, options);
  }

  /**
   * Look up complete bibliographic metadata and citation counts for one DOI.
   *
   * Fetch complete CrossRef bibliographic metadata, authors, citations, funders, and licenses by
   * DOI.
   *
   * Credits: 2 per DOI lookup (unknown DOIs and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/crossref-doi
   */
  doi(
    params: T.CrossRefDoiRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CrossRefDoiResponse>> {
    return this.client.request<T.CrossRefDoiResponse>('POST', '/v1/crossref/doi', { body: params }, options);
  }
}

/** Docker Hub: https://scrapercompany.com/apis */
export class DockerHub {
  constructor(private readonly client: Transport) {}

  /**
   * Search public Docker Hub container repositories.
   *
   * Search public Docker Hub repositories with pull counts, star counts, and Docker Official Image
   * flags.
   *
   * Credits: 2 per page of up to 100 repositories (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dockerhub-search
   */
  search(
    params: T.DockerHubSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dockerhub/search', { body: params }, options);
  }

  /**
   * Read Docker Hub repository metadata and recent tags.
   *
   * Fetch Docker Hub repository pull count, stars, last updated timestamp, and recent published
   * tags.
   *
   * Credits: 2 (an unknown repository and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dockerhub-repository
   */
  repository(
    params: T.DockerHubRepositoryRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dockerhub/repository', { body: params }, options);
  }
}

/** Email: https://scrapercompany.com/apis */
export class Email {
  constructor(private readonly client: Transport) {}

  /**
   * Disposable / throwaway email and free webmail checker.
   *
   * Check an email address or domain against 11,000+ known disposable providers and major free
   * webmail domains.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/email-disposable
   */
  disposable(
    params: T.EmailDisposableRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/email/disposable', { body: params }, options);
  }
}

/** Firefox Add-ons: https://scrapercompany.com/apis */
export class FirefoxAddons {
  constructor(private readonly client: Transport) {}

  /**
   * Search 40,000+ Firefox extensions with daily active users, ratings, authors and support links.
   *
   * Search the official Mozilla Firefox Add-ons directory by keyword, type, category, and sort
   * order.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/firefox-addons-search
   */
  search(
    params?: T.FirefoxAddonsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FirefoxAddonsSearchResponse>> {
    return this.client.request<T.FirefoxAddonsSearchResponse>('POST', '/v1/firefox_addons/search', { body: params ?? {} }, options);
  }
}

/** Geo: https://scrapercompany.com/apis */
export class Geo {
  constructor(private readonly client: Transport) {}

  /**
   * IPv4/IPv6 geolocation, timezone, ISP, and ASN lookup.
   *
   * Look up geolocation, timezone, ISP, and ASN metadata for any public IPv4 or IPv6 address.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geo-ip
   */
  ip(params: T.GeoIpRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/geo/ip', { body: params }, options);
  }

  /**
   * Global current weather and up to 16-day forecast.
   *
   * Fetch live current weather and multi-day forecast for any city or lat/lon worldwide.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geo-weather
   */
  weather(
    params?: T.GeoWeatherRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/geo/weather', { body: params ?? {} }, options);
  }

  /**
   * Global live US/EU Air Quality Index (AQI) and pollutants.
   *
   * Fetch live US AQI, European AQI, PM2.5, PM10, CO, NO2, SO2, and ozone readings worldwide.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geo-air-quality
   */
  airQuality(
    params?: T.GeoAirQualityRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/geo/air_quality', { body: params ?? {} }, options);
  }

  /**
   * Postal / ZIP code lookup across 60+ countries.
   *
   * Look up city, state, and coordinates for postal/ZIP codes across 60+ countries.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geo-zipcode
   */
  zipcode(
    params: T.GeoZipcodeRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/geo/zipcode', { body: params }, options);
  }

  /**
   * Search 70,000+ global airports by IATA, ICAO, city, or country.
   *
   * Search global airports by IATA, ICAO, name/city substring, or country code.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geo-airports
   */
  airports(
    params?: T.GeoAirportsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/geo/airports', { body: params ?? {} }, options);
  }

  /**
   * Current local time, UTC offset, and DST status by timezone or city.
   *
   * Return current local ISO timestamp, UTC offset, and DST status for any IANA timezone or city.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geo-timezone
   */
  timezone(
    params?: T.GeoTimezoneRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/geo/timezone', { body: params ?? {} }, options);
  }
}

/** GitHub: https://scrapercompany.com/apis */
export class Github {
  constructor(private readonly client: Transport) {}

  /**
   * Search public GitHub repositories.
   *
   * Search public GitHub repositories by query, sort order, and page.
   *
   * Credits: 2 per page of up to 30 repositories (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/github-search
   */
  search(
    params: T.GitHubSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/github/search', { body: params }, options);
  }

  /**
   * Read full metadata for one public GitHub repository.
   *
   * Fetch complete metadata for a GitHub repository by owner/repo or URL.
   *
   * Credits: 2 (an unknown repository and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/github-repo
   */
  repo(params: T.GitHubRepoRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/github/repo', { body: params }, options);
  }

  /**
   * Read a public GitHub user or organization profile.
   *
   * Fetch a public GitHub user or organization profile by username or URL.
   *
   * Credits: 2 (an unknown user or organization and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/github-user
   */
  user(params: T.GitHubUserRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/github/user', { body: params }, options);
  }

  /**
   * Fetch trending GitHub repositories by language and timeframe.
   *
   * Fetch GitHub Trending repositories for a language and daily/weekly/monthly timeframe.
   *
   * Credits: 2 per trending list (an empty list and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/github-trending
   */
  trending(
    params?: T.GitHubTrendingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/github/trending', { body: params ?? {} }, options);
  }

  /**
   * Discover GitHub organizations by keyword and date.
   *
   * Discover public GitHub organizations filtered by keyword and creation date.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/github-orgs
   */
  orgs(params?: T.GithubOrgsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/github/orgs', { body: params ?? {} }, options);
  }
}

/** Hacker News: https://scrapercompany.com/apis */
export class HackerNews {
  constructor(private readonly client: Transport) {}

  /**
   * Search Hacker News stories, comments, Ask HN, Show HN, jobs, or front page.
   *
   * Search Hacker News by keyword, tag, author, points, and comments sorted by relevance or date.
   *
   * Credits: 2 per page of up to 100 items (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hacker-news-search
   */
  search(
    params?: T.HackerNewsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/hacker_news/search', { body: params ?? {} }, options);
  }

  /**
   * Read a Hacker News story, job, or comment with its comment tree.
   *
   * Fetch a Hacker News item by ID or URL along with flattened nested comments.
   *
   * Credits: 2 per item with its comments (an unknown item and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hacker-news-item
   */
  item(
    params: T.HackerNewsItemRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/hacker_news/item', { body: params }, options);
  }

  /**
   * Read a Hacker News user profile and karma.
   *
   * Fetch a Hacker News user's karma, bio, and submission/comment counts.
   *
   * Credits: 2 (an unknown user and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hacker-news-user
   */
  user(
    params: T.HackerNewsUserRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/hacker_news/user', { body: params }, options);
  }
}

/** Hugging Face Hub: https://scrapercompany.com/apis */
export class Huggingface {
  constructor(private readonly client: Transport) {}

  /**
   * Search 1M+ AI models on Hugging Face Hub with downloads, likes, pipeline tags and trending
   * scores.
   *
   * Search open-source AI models on Hugging Face Hub by keyword, task pipeline, author, and sort
   * order.
   *
   * Credits: 2 per models search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/huggingface-models
   */
  models(
    params?: T.HuggingFaceModelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HuggingFaceModelsResponse>> {
    return this.client.request<T.HuggingFaceModelsResponse>('POST', '/v1/huggingface/models', { body: params ?? {} }, options);
  }

  /**
   * Search open-source AI datasets on Hugging Face Hub with downloads, likes and tags.
   *
   * Search AI datasets on Hugging Face Hub by keyword, author, and sort order.
   *
   * Credits: 2 per datasets search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/huggingface-datasets
   */
  datasets(
    params?: T.HuggingFaceDatasetsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HuggingFaceDatasetsResponse>> {
    return this.client.request<T.HuggingFaceDatasetsResponse>('POST', '/v1/huggingface/datasets', { body: params ?? {} }, options);
  }
}

/** OpenStreetMap Nominatim: https://scrapercompany.com/apis */
export class Nominatim {
  constructor(private readonly client: Transport) {}

  /**
   * Forward-geocode addresses and places via OpenStreetMap Nominatim.
   *
   * Convert an address, landmark, or city query into latitude/longitude, bounding box, and
   * structured address.
   *
   * Credits: 2 per call of up to 40 places (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nominatim-search
   */
  search(
    params: T.NominatimSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nominatim/search', { body: params }, options);
  }

  /**
   * Reverse-geocode coordinates into a structured OpenStreetMap address.
   *
   * Convert latitude and longitude coordinates into a structured street address, city, postcode,
   * and OSM link.
   *
   * Credits: 2 (coordinates with no address and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nominatim-reverse
   */
  reverse(
    params: T.NominatimReverseRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nominatim/reverse', { body: params }, options);
  }
}

/** npm Registry: https://scrapercompany.com/apis */
export class Npm {
  constructor(private readonly client: Transport) {}

  /**
   * Search npm Registry packages by keyword, author, or scope.
   *
   * Search npm packages with monthly/weekly downloads, dependents, publisher, and quality scores.
   *
   * Credits: 2 per page of up to 100 packages (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/npm-search
   */
  search(params: T.NpmSearchRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/npm/search', { body: params }, options);
  }

  /**
   * Read full npm package metadata and monthly downloads.
   *
   * Fetch latest npm package metadata, dependencies, maintainers, repository URL, and last-month
   * downloads.
   *
   * Credits: 2 (an unknown package and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/npm-package
   */
  package(
    params: T.NpmPackageRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/npm/package', { body: params }, options);
  }
}

/** NuGet: https://scrapercompany.com/apis */
export class Nuget {
  constructor(private readonly client: Transport) {}

  /**
   * Search .NET / C# packages on the NuGet gallery.
   *
   * Search NuGet packages with total downloads, verified publisher flag, authors, tags, and
   * project links.
   *
   * Credits: 2 per page of up to 100 packages (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nuget-search
   */
  search(
    params: T.NuGetSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nuget/search', { body: params }, options);
  }
}

/** NVD CVE: https://scrapercompany.com/apis */
export class Nvd {
  constructor(private readonly client: Transport) {}

  /**
   * Search NIST NVD CVE vulnerability records.
   *
   * Search 430,000+ NIST NVD CVEs by keyword, CVSS severity, CWE ID, CPE name, or CISA KEV status.
   *
   * Credits: 2 per page of up to 100 CVEs (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nvd-search
   */
  search(
    params?: T.NvdSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nvd/search', { body: params ?? {} }, options);
  }

  /**
   * Read full details for a single CVE by ID or URL.
   *
   * Fetch complete NIST NVD record for one CVE including CVSS score/vector, CWEs, affected CPEs,
   * and references.
   *
   * Credits: 2 (an unknown CVE and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nvd-cve
   */
  cve(params: T.NvdCveRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nvd/cve', { body: params }, options);
  }
}

/** NWS Weather: https://scrapercompany.com/apis */
export class Nws {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch official NOAA / NWS 7-day weather forecast.
   *
   * Fetch official NOAA / National Weather Service 7-day forecast periods for a US latitude and
   * longitude.
   *
   * Credits: 2 per forecast (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/nws-forecast
   */
  forecast(
    params: T.NwsForecastRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/nws/forecast', { body: params }, options);
  }
}

/** OpenAlex: https://scrapercompany.com/apis */
export class Openalex {
  constructor(private readonly client: Transport) {}

  /**
   * Search 260M+ academic papers, preprints, and citation graphs.
   *
   * Search OpenAlex academic works by keyword, citing graph (`cites`), or `author_id`.
   *
   * Give `query` (e.g. ``attention is all you need``), `cites` (OpenAlex work ID
   * such as ``W2626778328`` to list papers citing it), or `author_id` (such as
   * ``A5108093963``), with optional `year_from`/`year_to`, `open_access`,
   * `work_type`, `sort` (`relevance`, `cited_by_count`, `publication_date`),
   * `page`, and `page_size` (1-50). Each work carries `openalex_id`, `doi`,
   * `title`, reconstructed `abstract`, `authors` with institutions & ORCID,
   * `venue`, `pdf_url`, `is_open_access`, `cited_by_count`, `counts_by_year`,
   * `topics`, and `keywords`. Empty pages are not billed.
   *
   * Credits: 2 per page for a filter-only list (cites, author_id); 11 per page with a keyword
   * query (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openalex-works
   */
  works(
    params?: T.OpenAlexWorksRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/openalex/works', { body: params ?? {} }, options);
  }

  /**
   * One academic paper in full by OpenAlex ID, DOI, or PMID.
   *
   * Full OpenAlex work record by `work_id` (`W2626778328`), `doi`, or `url`.
   *
   * Includes reconstructed `abstract`, `authors` with affiliations and ORCID,
   * `venue` and `biblio`, open-access `locations` and PDF links, `cited_by_count`,
   * `counts_by_year`, `referenced_works`, `related_works`, `funders`, and
   * `topics`. Unknown works return 404 and are not billed.
   *
   * Credits: 2 (an unknown work or DOI and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openalex-work
   */
  work(
    params?: T.OpenAlexWorkRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/openalex/work', { body: params ?? {} }, options);
  }

  /**
   * Search 100M+ researchers and academics on OpenAlex.
   *
   * Search OpenAlex authors by name.
   *
   * Returns `author_id` (feed it to `/v1/openalex/author` or
   * `/v1/openalex/works`), `orcid`, `name`, `works_count`, `cited_by_count`,
   * `h_index`, `i10_index`, `institutions`, and top `topics`. Empty pages are
   * not billed.
   *
   * Credits: 11 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openalex-authors
   */
  authors(
    params: T.OpenAlexAuthorsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/openalex/authors', { body: params }, options);
  }

  /**
   * One researcher profile with h-index, citation history, and top papers.
   *
   * Full OpenAlex researcher profile by `author_id` (`A5108093963`), `orcid`, or `url`.
   *
   * Returns `h_index`, `i10_index`, `two_year_mean_citedness`, `works_count`,
   * `cited_by_count`, `counts_by_year`, `institutions`, historical
   * `affiliations`, `topics`, and (by default) their top `works`. Unknown
   * authors return 404 and are not billed.
   *
   * Credits: 2 (an unknown author or ORCID and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/openalex-author
   */
  author(
    params?: T.OpenAlexAuthorRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/openalex/author', { body: params ?? {} }, options);
  }
}

/** ORCID: https://scrapercompany.com/apis */
export class Orcid {
  constructor(private readonly client: Transport) {}

  /**
   * Search ORCID researchers by name, topic, or institution.
   *
   * Search 20M+ global researchers in ORCID with names, public emails, and institutional
   * affiliations.
   *
   * Credits: 2 per page of up to 100 researchers (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/orcid-search
   */
  search(
    params: T.OrcidSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/orcid/search', { body: params }, options);
  }

  /**
   * Read a full ORCID researcher profile by ORCID iD or URL.
   *
   * Fetch complete public ORCID researcher profile: biography, emails, keywords, employments,
   * educations, and works.
   *
   * Credits: 2 (an unknown ORCID iD and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/orcid-profile
   */
  profile(
    params: T.OrcidProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/orcid/profile', { body: params }, options);
  }
}

/** Packagist: https://scrapercompany.com/apis */
export class Packagist {
  constructor(private readonly client: Transport) {}

  /**
   * Search PHP / Composer packages on Packagist.
   *
   * Search Packagist Composer packages with download totals, favers, and GitHub links.
   *
   * Credits: 2 per page of up to 100 packages (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/packagist-search
   */
  search(
    params: T.PackagistSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/packagist/search', { body: params }, options);
  }

  /**
   * Read full Packagist PHP package metadata and GitHub metrics.
   *
   * Fetch Packagist package downloads (total/monthly/daily), maintainers, latest version, and
   * GitHub stars.
   *
   * Credits: 2 (an unknown package and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/packagist-package
   */
  package(
    params: T.PackagistPackageRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/packagist/package', { body: params }, options);
  }
}

/** PubMed: https://scrapercompany.com/apis */
export class Pubmed {
  constructor(private readonly client: Transport) {}

  /**
   * PubMed search: one page of full article records.
   *
   * One page of full PubMed records for a query, in PubMed's own ranking.
   *
   * Each article carries the title, the labelled abstract (`abstract_sections`, plus the joined
   * `abstract`), authors with affiliations and ORCID, the journal block, `doi`/`pmcid`,
   * publication types, MeSH terms and the canonical article `link`.
   *
   * `term` is PubMed's query language verbatim (field tags, MeSH,
   * booleans); `query_translation` in the answer is PubMed's own
   * expansion of it. `total` is the full match count; `next_page` is set
   * while more remain. An empty result is a normal empty page and is not
   * charged.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pubmed-search
   */
  search(
    params: T.PubMedSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pubmed/search', { body: params }, options);
  }

  /**
   * One PubMed article record by PMID or article URL.
   *
   * One PubMed record by `pmid` or article `url`.
   *
   * Carries everything `POST /v1/pubmed/search`
   * returns per article: labelled abstract sections and the joined
   * abstract, authors (name parts, ORCID, affiliations), journal (title,
   * ISO abbreviation, ISSN, volume, issue, publication date), `doi`,
   * `pmcid` and `pii`, publication types, MeSH descriptors with major-
   * topic flags and qualifiers, keywords, languages, the received /
   * accepted / published `history`, `reference_count` and any conflict-
   * of-interest statement. An unknown PMID is a 404 and is not charged.
   *
   * This is the record the article page shows.
   *
   * Credits: 2 (an unknown PMID and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pubmed-article
   */
  article(
    params?: T.PubMedArticleRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pubmed/article', { body: params ?? {} }, options);
  }
}

/** Reference: https://scrapercompany.com/apis */
export class Reference {
  constructor(private readonly client: Transport) {}

  /**
   * Search 10,000+ global universities by name, country, or domain.
   *
   * Search global universities by name, country, or email/web domain.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/reference-universities
   */
  universities(
    params?: T.ReferenceUniversitiesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/reference/universities', { body: params ?? {} }, options);
  }
}

/** Stack Exchange: https://scrapercompany.com/apis */
export class StackExchange {
  constructor(private readonly client: Transport) {}

  /**
   * Search Stack Overflow and Stack Exchange questions.
   *
   * Search questions on Stack Overflow or any Stack Exchange site by keyword, tags, and sort
   * order.
   *
   * Credits: 2 per page of up to 50 questions (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stackexchange-search
   */
  search(
    params?: T.StackExchangeSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/stackexchange/search', { body: params ?? {} }, options);
  }

  /**
   * Read a Stack Exchange question with body and top answers.
   *
   * Fetch full Stack Overflow / Stack Exchange question details along with top-voted answers.
   *
   * Credits: 2 (an unknown question and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stackexchange-question
   */
  question(
    params: T.StackExchangeQuestionRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/stackexchange/question', { body: params }, options);
  }

  /**
   * Read a Stack Overflow / Stack Exchange user profile.
   *
   * Fetch public Stack Overflow / Stack Exchange developer profile, reputation, badges, and
   * website.
   *
   * Credits: 2 (an unknown user and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stackexchange-user
   */
  user(
    params: T.StackExchangeUserRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/stackexchange/user', { body: params }, options);
  }
}

/** Tech Stack & RDAP: https://scrapercompany.com/apis */
export class TechStack {
  constructor(private readonly client: Transport) {}

  /**
   * Detect website technologies, headers, DNS verifications and RDAP registration.
   *
   * Fingerprint 60+ web technologies (CMS, frameworks, analytics, CDN, payments) plus DNS and
   * RDAP.
   *
   * Credits: 2 per site scan (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tech-stack-analyze
   */
  analyze(
    params: T.TechStackAnalyzeRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tech_stack/analyze', { body: params }, options);
  }

  /**
   * Look up authoritative WHOIS/RDAP domain registration data.
   *
   * Fetch registrar, registration/expiration dates, domain age, nameservers and DNSSEC via RDAP.
   *
   * Credits: 2 per domain lookup (an unregistered domain and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tech-stack-rdap
   */
  rdap(
    params: T.TechStackRdapRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tech_stack/rdap', { body: params }, options);
  }
}

/** Telecom: https://scrapercompany.com/apis */
export class Telecom {
  constructor(private readonly client: Transport) {}

  /**
   * ITU-T E.164 phone number validation, country & line-type parser.
   *
   * Normalize and validate an international phone number to ITU-T E.164 with country and line-type
   * classification.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/telecom-phone
   */
  phone(
    params: T.TelecomPhoneRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/telecom/phone', { body: params }, options);
  }
}

/** VS Code Marketplace: https://scrapercompany.com/apis */
export class VscodeMarketplace {
  constructor(private readonly client: Transport) {}

  /**
   * Search VS Code Marketplace extensions by keyword, category, and sort order.
   *
   * Search Visual Studio Code extensions with install counts, ratings, publisher domains,
   * versions, and repo links.
   *
   * Credits: 2 per page of up to 100 extensions (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vscode-marketplace-search
   */
  search(
    params?: T.VsCodeMarketplaceSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/vscode_marketplace/search', { body: params ?? {} }, options);
  }

  /**
   * Read full VS Code Marketplace extension metadata by publisher.name ID.
   *
   * Fetch complete VS Code extension profile: installs, average rating, publisher verification,
   * version, and GitHub link.
   *
   * Credits: 2 (an unknown extension and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/vscode-marketplace-extension
   */
  extension(
    params: T.VsCodeMarketplaceExtRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/vscode_marketplace/extension', { body: params }, options);
  }
}

/** Weather: https://scrapercompany.com/apis */
export class Weather {
  constructor(private readonly client: Transport) {}

  /**
   * Free weather forecast for any point on Earth.
   *
   * Current conditions, an hourly forecast (48 hours by default) and a
   * daily forecast (7 days by default, up to 10) for any coordinates:
   * temperature, feels-like, precipitation and its probability (where the
   * source has one), wind speed and direction, humidity, cloud cover and a
   * simple condition code (`clear`, `mostly_clear`, `partly_cloudy`,
   * `cloudy`, `fog`, `light_rain`, `rain`, `heavy_rain`, `sleet`, `snow`,
   * `thunderstorm`).
   *
   * Free: 0 credits. Data from MET Norway (CC BY 4.0, global) and the NOAA
   * National Weather Service (US, public domain); every answer carries
   * `attribution` and `license`, and showing the attribution is a condition
   * of the MET Norway licence. Coordinates are rounded to 2 decimals (about
   * 1 km) and answers are cached until the source's next update (at least
   * 10 minutes): `cached`, `fetched_at` and `expires_at` say which you got.
   * Limits: your plan's per-minute limit, 1,000 calls an hour per account
   * and 200 an hour for points not recently asked for.
   *
   * Credits: 0 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/weather-forecast
   */
  forecast(
    params: T.WeatherForecastParams,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('GET', '/v1/weather/forecast', { query: params }, options);
  }
}

/** Wikipedia: https://scrapercompany.com/apis */
export class Wikipedia {
  constructor(private readonly client: Transport) {}

  /**
   * Search Wikipedia articles in any language edition.
   *
   * Search Wikipedia articles with snippets, word counts, page IDs, and canonical URLs.
   *
   * Credits: 2 per page of up to 50 articles (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/wikipedia-search
   */
  search(
    params: T.WikipediaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/wikipedia/search', { body: params }, options);
  }

  /**
   * Read a structured Wikipedia article summary and Wikidata ID.
   *
   * Fetch a Wikipedia article's summary extract, description, Wikidata QID, coordinates, and
   * images.
   *
   * Credits: 2 (an unknown article and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/wikipedia-article
   */
  article(
    params: T.WikipediaArticleRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/wikipedia/article', { body: params }, options);
  }
}

/** WordPress Plugins: https://scrapercompany.com/apis */
export class Wordpress {
  constructor(private readonly client: Transport) {}

  /**
   * Search 60,000+ WordPress.org plugins with active installs, ratings, authors and support
   * metrics.
   *
   * Search or browse the official WordPress.org Plugin Directory.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/wordpress-plugins
   */
  plugins(
    params?: T.WordPressPluginsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.WordPressPluginsResponse>> {
    return this.client.request<T.WordPressPluginsResponse>('POST', '/v1/wordpress/plugins', { body: params ?? {} }, options);
  }
}
