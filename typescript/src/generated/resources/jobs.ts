// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** Google Jobs: https://scrapercompany.com/serp-api */
export class GoogleJobs {
  constructor(private readonly client: Transport) {}

  /**
   * Google Jobs listings for a query.
   *
   * One page of Google Jobs cards.
   *
   * This call can take several seconds. Each card carries the title, company, location, the
   * upstream publisher (`via`), the relative posting age (Google publishes no absolute dates
   * here), the employment type, and the apply links with their sources.
   *
   * Credits: 4 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/jobs-search
   */
  search(
    params: T.GoogleJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/jobs/search', { body: params }, options);
  }
}

/** LinkedIn: https://scrapercompany.com/linkedin-jobs-api */
export class Linkedin {
  constructor(private readonly client: Transport) {}

  /**
   * LinkedIn job search, one page of up to 10 cards.
   *
   * One page (up to 10) of LinkedIn job cards.
   *
   * LinkedIn's public job search, no login. Each card carries the job id,
   * title, company (+ its
   * LinkedIn page and logo), location, the posting date from the card's own
   * `datetime` plus LinkedIn's relative age verbatim ("3 weeks ago"),
   * LinkedIn's badge verbatim in `insights` ("Actively Hiring", "Be an
   * early applicant"), and the canonical `/jobs/view/<id>/` link. Cards
   * dedupe by `job_id`.
   *
   * Paging: `page` maps to LinkedIn's `start` offset, 10 cards per page, 100 pages at most.
   * `next_page` is set when the page was full; a page past the last result is an empty list and is
   * not billed. LinkedIn answers loose matches rather than nothing (a nonsense keyword returned
   * unrelated postings), so an empty first page is rare.
   *
   * Salary is not on guest search cards — `POST /v1/linkedin/job` carries the poster's pay range
   * when there is one.
   *
   * Credits: 2 (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-jobs
   */
  jobs(
    params?: T.LinkedInJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/linkedin/jobs', { body: params ?? {} }, options);
  }

  /**
   * One LinkedIn posting's detail by id or link.
   *
   * One LinkedIn posting, by `job_id` or a job link.
   *
   * LinkedIn's public posting page, no login. Carries the title, company
   * (+ numeric
   * `company_id`, usable in `company_ids` on `POST /v1/linkedin/jobs`),
   * location, relative age and applicant count verbatim ("Over 200
   * applicants"), the criteria LinkedIn prints (seniority level, employment
   * type, industries — each mapped to a field and also listed verbatim in
   * `criteria`), the poster's pay range with LinkedIn's label for it, and
   * `easy_apply` (true = LinkedIn Easy Apply, false = apply on the
   * company's site, absent when no Apply control is shown).
   *
   * `description` is plain text (line breaks kept); `description_html` is
   * LinkedIn's markup reduced to p/br/strong/em/u/lists/headings with every
   * attribute dropped, safe to render. `closed` is true when LinkedIn shows
   * "No longer accepting applications". `hiring_team` lists the people
   * LinkedIn shows under "Direct message the job poster" (name, profile
   * link).
   *
   * The posting's own public page adds, when LinkedIn serves it: exact
   * `posted_at` and `expires_at` timestamps, `workplace_type` ("Remote"
   * when the poster marked it remote, otherwise empty), `skills`,
   * `education`, `experience_months` and the geocoded place (`country`,
   * `region`, `city`, `latitude`, `longitude`). A closed posting's page
   * redirects away, so those stay empty; `meta.posting_page` says whether
   * they were read. An unknown or deleted id is a 404 and is not billed.
   * LinkedIn does not show signed-out visitors the off-site apply URL, so
   * none is returned.
   *
   * Credits: 2 (an unknown id and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-job
   */
  job(params?: T.LinkedInJobRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/linkedin/job', { body: params ?? {} }, options);
  }

  /**
   * A LinkedIn member profile.
   *
   * One LinkedIn member profile, by profile link or handle.
   *
   * Returns the member's name, headline, location, current role and company, follower and
   * connection counts, the About text, work experience, education, skills, recent activities,
   * people also viewed, projects, publications, honors and awards, volunteering, last-updated
   * timestamp and the canonical profile link. A field the profile does not show is null or
   * omitted. A profile that cannot be found is a 404 and is not billed.
   *
   * Priced by the source that answered: 10 to 20 credits (20 are held).
   *
   * Credits: 10 to 20 per page, depending on how the page was answered; `x-credits-charged` shows
   * what a call cost (an unknown page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-profile
   */
  profile(
    params?: T.LinkedInProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.LinkedInProfileResponse>> {
    return this.client.request<T.LinkedInProfileResponse>('POST', '/v1/linkedin/profile', { body: params ?? {} }, options);
  }

  /**
   * A LinkedIn company page.
   *
   * One LinkedIn company page, by page link or handle.
   *
   * Returns the company's name, description, website, industry, follower count, employee count and
   * range, headquarters and office locations, specialties, featured employees, recent updates,
   * similar and affiliated companies, last-updated timestamp and the canonical page link. A field
   * the page does not show is null or omitted. A page that cannot be found is a 404 and is not
   * billed.
   *
   * Priced by the source that answered: 10 to 20 credits (20 are held).
   *
   * Credits: 10 to 20 per page, depending on how the page was answered; `x-credits-charged` shows
   * what a call cost (an unknown page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-company
   */
  company(
    params?: T.LinkedInCompanyRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.LinkedInCompanyResponse>> {
    return this.client.request<T.LinkedInCompanyResponse>('POST', '/v1/linkedin/company', { body: params ?? {} }, options);
  }

  /**
   * Enrich a public LinkedIn post by URL.
   *
   * One public LinkedIn post, by post or feed-update URL.
   *
   * Reads a publicly accessible LinkedIn post (`linkedin.com/posts/...` or
   * `linkedin.com/feed/update/urn:li:activity:...`) without login. Returns
   * the canonical URN and URL, full commentary text, publication timestamp,
   * author details (`name`, `headline`, `url`, `profile_picture`, `type`),
   * reactions/comments/reposts counts, attached media (`image`, `video`,
   * `article`, `document`), hashtags, and visible sample comments when
   * present.
   *
   * Missing, deleted, or private posts return 404 and are not billed. Invalid or non-LinkedIn URLs
   * return 422 and are not billed.
   *
   * Credits: 2 per post (a missing, deleted or private post and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-post
   */
  post(
    params: T.LinkedInPostRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.LinkedInPostResponse>> {
    return this.client.request<T.LinkedInPostResponse>('POST', '/v1/linkedin/post', { body: params }, options);
  }

  /**
   * Find employees at a company on LinkedIn.
   *
   * Find public LinkedIn employee profiles for a company.
   *
   * Supply at least one of `company_name`, `domain`, or `linkedin_url` (canonical HTTPS
   * `linkedin.com/company/<slug>` link), and optionally filter by `title`, `location`, `limit`
   * (1-50, default 10), and `page` (1-20, default 1).
   *
   * Each returned record carries `name`, `title`, `company`, `location`,
   * canonical `linkedin_url` (`https://www.linkedin.com/in/<handle>`),
   * `headline`, and `snippet`. Non-profile pages (company, job, post, and
   * directory links) are excluded and results are deduplicated by profile
   * handle.
   *
   * An empty result list (no matching profiles found) is not billed.
   *
   * Credits: 2 per page (an empty list and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linkedin-employees
   */
  employees(
    params?: T.LinkedInEmployeesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.LinkedInEmployeesResponse>> {
    return this.client.request<T.LinkedInEmployeesResponse>('POST', '/v1/linkedin/employees', { body: params ?? {} }, options);
  }
}

/** Indeed: https://scrapercompany.com/indeed-api */
export class Indeed {
  constructor(private readonly client: Transport) {}

  /**
   * Indeed job search.
   *
   * One page (~45) of Indeed job records.
   *
   * Each record carries the jobkey, title, company,
   * location, salary (verbatim text plus Indeed's extracted min/max and
   * period), the relative posting age, the creation date from Indeed's
   * epoch, the company's rating, and Indeed's own redirect link.
   * Sponsored rows come labelled, not dropped. When the search page cannot
   * be read, the same search can come from another source that carries
   * fewer fields (for example no verbatim salary text, posting age,
   * snippet or sponsored flag). Those fields are then null or false, and
   * `meta.fields_unavailable` lists them by name (`salary.text`, `posted`,
   * ...) so a null there means "not available", not "none". The key is
   * absent when every field could be read.
   *
   * Credits: 3 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/indeed-jobs
   */
  jobs(params: T.IndeedJobsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/indeed/jobs', { body: params }, options);
  }
}

/** Company careers boards: https://scrapercompany.com/apis */
export class Careers {
  constructor(private readonly client: Transport) {}

  /**
   * Every open job behind a company's careers page.
   *
   * A company's open jobs, normalized, from its own ATS.
   *
   * Pass the careers page or the job-board URL; the API finds the applicant-tracking system
   * (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday, Recruitee, Personio, Pinpoint,
   * Teamtailor, Gem, OracleHCM, Phenom) and reads that ATS's public job board. A board URL is
   * parsed without fetching anything; a careers page is read (plus at most two linked careers
   * pages) to find the board, and a page that names none falls back to the board named after the
   * company's domain on Greenhouse or Ashby, taken only when that ATS says the board belongs to
   * the same company.
   *
   * One call is one board. Greenhouse, Lever, Ashby, Workable, Recruitee
   * and Personio answer the whole board in one upstream request;
   * SmartRecruiters is paged 100 at a time (at most 20 pages) and Workday
   * 20 at a time (at most 50 pages) until `limit` jobs match.
   * `include_description` on SmartRecruiters and Workday costs one detail
   * request per returned job, at most 100. `total` is the ATS's own count
   * before filters; `truncated` says more jobs matched than were returned
   * (or paging stopped at its bound). Each job carries `posted_at` /
   * `updated_at` only from the ATS field that means that,
   * `employment_type` verbatim, and `compensation` only
   * when the ATS publishes a range.
   *
   * No supported board found is a 422 that lists the supported ATSs; a board the ATS says does not
   * exist is a 404. An empty board is not charged.
   *
   * Credits: 2 (a board with no jobs and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/careers-jobs
   */
  jobs(params: T.CareersJobsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/careers/jobs', { body: params }, options);
  }

  /**
   * Which ATS and job board a careers page uses.
   *
   * The applicant-tracking system and board behind a URL, no jobs.
   *
   * A job-board URL is parsed without any request. Otherwise the careers page is read (direct,
   * every redirect DNS-validated) and scanned for embedded or linked boards — links, iframes, the
   * Greenhouse embed script, URLs inside the page's JSON state, a Recruitee custom domain's own
   * subdomain — following at most two same-site careers links when the first page has none. The
   * board seen most often is `company`; other boards the page also linked are `candidates`. A page
   * that names no board (or refuses this client) falls back to the board named after the company's
   * domain on Greenhouse or Ashby, taken only when that ATS says it belongs to the same company
   * (`meta.board_probes` counts those probes). Nothing found is a 422 listing the supported ATSs.
   *
   * Credits: 1 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/careers-detect
   */
  detect(
    params: T.CareersDetectRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/careers/detect', { body: params }, options);
  }
}

/** Arbeitnow Jobs: https://scrapercompany.com/apis */
export class Arbeitnow {
  constructor(private readonly client: Transport) {}

  /**
   * Search European and remote tech jobs on Arbeitnow.
   *
   * Search Arbeitnow European and remote job listings with keyword, location, tag, and remote-only
   * filters.
   *
   * Credits: 2 per page of up to 100 jobs (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/arbeitnow-jobs
   */
  jobs(
    params?: T.ArbeitnowJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/arbeitnow/jobs', { body: params ?? {} }, options);
  }
}

/** Bayt Jobs: https://scrapercompany.com/apis */
export class Bayt {
  constructor(private readonly client: Transport) {}

  /**
   * Search Bayt.com MENA job listings.
   *
   * Search Bayt.com jobs across UAE, Saudi Arabia, Qatar, Egypt, Kuwait and 9 more MENA countries.
   *
   * Credits: 2 per page of up to 30 jobs (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bayt-jobs
   */
  jobs(params?: T.BaytJobsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bayt/jobs', { body: params ?? {} }, options);
  }

  /**
   * Read one Bayt.com job posting in full.
   *
   * Fetch full Bayt.com job description (HTML and plain text), employer, locations, and employment
   * type.
   *
   * Credits: 2 (an unknown or expired job and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bayt-job
   */
  job(params: T.BaytJobRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bayt/job', { body: params }, options);
  }
}

/** Dice Jobs: https://scrapercompany.com/apis */
export class Dice {
  constructor(private readonly client: Transport) {}

  /**
   * Search Dice.com US technology job listings.
   *
   * Search Dice.com technology jobs with filters for location, remote, employment type, and posted
   * date.
   *
   * Credits: 2 per page of up to 100 jobs (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dice-jobs
   */
  jobs(params?: T.DiceJobsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dice/jobs', { body: params ?? {} }, options);
  }

  /**
   * Read one Dice.com job posting in full.
   *
   * Fetch a single Dice.com job posting with full HTML/text description, salary range, and
   * employer info.
   *
   * Credits: 2 (an unknown or expired job and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dice-job
   */
  job(params?: T.DiceJobRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dice/job', { body: params ?? {} }, options);
  }
}

/** Himalayas Remote Jobs: https://scrapercompany.com/apis */
export class Himalayas {
  constructor(private readonly client: Transport) {}

  /**
   * Browse and filter 120,000+ remote jobs with salaries and timezone restrictions on Himalayas.
   *
   * Fetch remote job listings from Himalayas.app with offset pagination and location/seniority
   * filters.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/himalayas-jobs
   */
  jobs(
    params?: T.HimalayasJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HimalayasJobsResponse>> {
    return this.client.request<T.HimalayasJobsResponse>('POST', '/v1/himalayas/jobs', { body: params ?? {} }, options);
  }
}

/** Hiring.Cafe Jobs: https://scrapercompany.com/apis */
export class HiringCafe {
  constructor(private readonly client: Transport) {}

  /**
   * Search cross-ATS company career-site jobs with salaries and funding data on Hiring.Cafe.
   *
   * Search jobs indexed across 40+ ATS platforms on Hiring.Cafe by keyword and workplace type.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/hiring-cafe-jobs
   */
  jobs(
    params: T.HiringCafeJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.HiringCafeJobsResponse>> {
    return this.client.request<T.HiringCafeJobsResponse>('POST', '/v1/hiring_cafe/jobs', { body: params }, options);
  }
}

/** Jobicy Remote Jobs: https://scrapercompany.com/apis */
export class Jobicy {
  constructor(private readonly client: Transport) {}

  /**
   * Search remote jobs with annual salaries, regions and industries on Jobicy.
   *
   * Search remote jobs on Jobicy by keyword tag, geographic region, and industry.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/jobicy-jobs
   */
  jobs(
    params?: T.JobicyJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JobicyJobsResponse>> {
    return this.client.request<T.JobicyJobsResponse>('POST', '/v1/jobicy/jobs', { body: params ?? {} }, options);
  }
}

/** Naukri Jobs: https://scrapercompany.com/apis */
export class Naukri {
  constructor(private readonly client: Transport) {}

  /**
   * Naukri.com job search, one page of up to 20 jobs.
   *
   * One page (up to 20) of Naukri.com jobs.
   *
   * Each row carries the `job_id`, title, company (with its AmbitionBox
   * rating and review count when Naukri shows them), the location as
   * printed plus the list of places, the work mode when Naukri marks the
   * job hybrid or remote, the experience range in years, the salary
   * (Naukri's label, and the yearly range in INR when the employer
   * discloses it), the skill tags, a description snippet, the posted date
   * (Naukri's "3 Days Ago" and an exact UTC timestamp) and the job link.
   * `total` is Naukri's own match count; `next_page` is set while more
   * remain.
   *
   * Give `keywords`, a `location`, or both. An empty page (no matches, or a page past the last
   * one) is not billed. A refusal from every exit or a spent time budget is 503 with `Retry-After`
   * and is not billed.
   *
   * Credits: 2 per page (an empty page, a page past the last one and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/naukri-jobs
   */
  jobs(params?: T.NaukriJobsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/naukri/jobs', { body: params ?? {} }, options);
  }

  /**
   * One Naukri.com job posting by id or link.
   *
   * One Naukri.com posting in full, by `job_id` or its naukri.com link.
   *
   * Everything a search row carries, plus the full description (plain text and sanitized HTML),
   * Naukri's highlights, role, role category, department, industry, employment type, education
   * asked (UG, PG, doctorate), key skills (the employer's preferred ones first, also listed alone
   * in `preferred_skills`), vacancies, applicant and view counts, walk-in and consultancy flags,
   * and the company block (name, about text, address, website, logo, AmbitionBox rating and
   * reviews, Naukri company page). Recruiter contact details are not returned.
   *
   * An unknown or expired job is a 404 and is not billed. A refusal from every exit or a spent
   * time budget is 503 with `Retry-After` and is not billed.
   *
   * Credits: 2 (an unknown or expired job and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/naukri-job
   */
  job(params?: T.NaukriJobRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/naukri/job', { body: params ?? {} }, options);
  }
}

/** Naukrigulf Jobs: https://scrapercompany.com/apis */
export class Naukrigulf {
  constructor(private readonly client: Transport) {}

  /**
   * Search Middle East / Gulf jobs (UAE, Saudi Arabia, Qatar, Kuwait) on Naukrigulf.
   *
   * Search Naukrigulf jobs by keyword, Gulf city/country, and experience years.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/naukrigulf-jobs
   */
  jobs(
    params?: T.NaukriGulfJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.NaukriGulfJobsResponse>> {
    return this.client.request<T.NaukriGulfJobsResponse>('POST', '/v1/naukrigulf/jobs', { body: params ?? {} }, options);
  }
}

/** Reed UK Jobs: https://scrapercompany.com/apis */
export class Reed {
  constructor(private readonly client: Transport) {}

  /**
   * Search UK job listings with salaries on Reed.co.uk.
   *
   * Search UK job listings on Reed.co.uk by keyword, location, salary range, and remote filter.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/reed-jobs
   */
  jobs(
    params: T.ReedJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.ReedJobsResponse>> {
    return this.client.request<T.ReedJobsResponse>('POST', '/v1/reed/jobs', { body: params }, options);
  }

  /**
   * Fetch full UK job details from Reed.co.uk by job ID or URL.
   *
   * Fetch complete job description, employer, salary, contract type, and location from Reed.co.uk.
   *
   * Credits: 2 per job detail lookup (missing jobs and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/reed-job
   */
  job(params: T.ReedJobRequest, options?: RequestOptions): Promise<ApiResponse<T.ReedJobResponse>> {
    return this.client.request<T.ReedJobResponse>('POST', '/v1/reed/job', { body: params }, options);
  }
}

/** RemoteOK Jobs: https://scrapercompany.com/apis */
export class Remoteok {
  constructor(private readonly client: Transport) {}

  /**
   * Search remote tech and startup jobs with USD salaries and tags on RemoteOK.
   *
   * Search live remote tech jobs from RemoteOK by keyword, skill tag, company, and minimum salary.
   *
   * Credits: 2 per search (empty results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/remoteok-jobs
   */
  jobs(
    params?: T.RemoteOkJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.RemoteOkJobsResponse>> {
    return this.client.request<T.RemoteOkJobsResponse>('POST', '/v1/remoteok/jobs', { body: params ?? {} }, options);
  }
}

/** Remotive Jobs: https://scrapercompany.com/apis */
export class Remotive {
  constructor(private readonly client: Transport) {}

  /**
   * Search public remote tech, product, and marketing jobs on Remotive.
   *
   * Search remote job listings on Remotive by keyword, category, and company name.
   *
   * Credits: 2 per call of up to 100 jobs (no jobs and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/remotive-jobs
   */
  jobs(
    params?: T.RemotiveJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/remotive/jobs', { body: params ?? {} }, options);
  }
}

/** SEEK Jobs: https://scrapercompany.com/apis */
export class Seek {
  constructor(private readonly client: Transport) {}

  /**
   * Search SEEK Australia and New Zealand job listings.
   *
   * Search SEEK job listings in Australia (``site="au"``) or New Zealand (``site="nz"``).
   *
   * Returns up to 100 structured job listings per page with title, company, location, salary
   * label, work types, classification, teaser, bullet points, listing date, and job URL. Empty
   * pages are not billed.
   *
   * Credits: 2 per page of up to 100 jobs (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/seek-jobs
   */
  jobs(params?: T.SeekJobsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/seek/jobs', { body: params ?? {} }, options);
  }

  /**
   * Read one SEEK job posting with full description and company profile.
   *
   * Fetch full SEEK job description (HTML and text), salary label, work types, and company
   * profile.
   *
   * Credits: 2 (an unknown or expired job and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/seek-job
   */
  job(params: T.SeekJobRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/seek/job', { body: params }, options);
  }
}

/** StepStone Jobs: https://scrapercompany.com/apis */
export class Stepstone {
  constructor(private readonly client: Transport) {}

  /**
   * StepStone job search, one page of up to 25 jobs.
   *
   * One page (up to 25) of StepStone jobs for keywords and a location.
   *
   * Each row carries StepStone's numeric `job_id` (feed it to
   * `POST /v1/stepstone/job`), the title, company, location, posting
   * and expiry times, the posting link, StepStone's short snippet, the
   * salary when one is shown (`estimated: true` marks StepStone's own
   * estimate rather than the employer's figure), `home_office`,
   * `easy_apply` and StepStone's labels. `match_type` is `main` for a
   * job that matched the search and `regional`, `semantic` or
   * `recommended` for the broader suggestions StepStone adds to a
   * short result list. `total_results` is StepStone's own count; page
   * with `page`.
   *
   * `country` picks stepstone.de (default), .at, .be or .nl. `radius`
   * (km around `location`), `date_posted`, `remote` and `sort` are
   * StepStone's own filters. An empty page, including one past the
   * last page, is not billed. A refusal or a spent time budget is 503
   * with `Retry-After` and is not billed.
   *
   * Credits: 2 per page (an empty page, a page past the last one and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stepstone-jobs
   */
  jobs(
    params?: T.StepStoneJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/stepstone/jobs', { body: params ?? {} }, options);
  }

  /**
   * One StepStone job posting by id or link.
   *
   * One StepStone posting in full, by `job_id` or its link.
   *
   * The full description as text and HTML, and split into StepStone's
   * own sections where the employer used them (`introduction`, `tasks`,
   * `requirements`, `benefits`, `contact`); the schema.org
   * `employment_type` (`FULL_TIME`, `PART_TIME`, ...) plus StepStone's
   * contract and work type in the site's language; the salary (shown or
   * StepStone's estimate, flagged `estimated`); the company with its
   * sectors and size; posting and expiry times; and the apply link.
   *
   * `apply_url` is the StepStone posting: StepStone runs the apply step
   * itself (`easy_apply: true` is its short form), and the employer's
   * own application link is not on the public page. `online: false`
   * marks a posting StepStone still shows after it went offline. A
   * posting StepStone no longer serves, or an unknown id, is a 404 and
   * is not billed. A refusal or a spent
   * time budget is 503 with `Retry-After` and is not billed.
   *
   * Credits: 2 (an unknown or offline posting and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/stepstone-job
   */
  job(
    params?: T.StepStoneJobRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/stepstone/job', { body: params ?? {} }, options);
  }
}

/** Upwork Jobs: https://scrapercompany.com/apis */
export class Upwork {
  constructor(private readonly client: Transport) {}

  /**
   * Upwork job search, one page of up to 10 jobs.
   *
   * One page (up to 10) of Upwork jobs.
   *
   * Upwork's own signed-out search page (`/nx/search/jobs/`). Each row carries the job `ciphertext` (its public id) and
   * `job_id`, the title with Upwork's match highlighting removed, the
   * full description, the payment type (`fixed`/`hourly`) with the
   * fixed budget or hourly range, the contractor tier, duration and
   * engagement, the skill list, the publish time, and the client
   * block Upwork prints on search (country — often null there —
   * payment-verified flag, total spent, reviews, feedback). `total`
   * is Upwork's own result count; page with `page`.
   *
   * Give `query` or an Upwork search `url` (its filters take
   * priority). A one-value `job_types`/`experience_levels` rides
   * Upwork's own URL filters (verified); several values,
   * `min_fixed_budget` and `max_age_days` filter the fetched page
   * instead, so a filtered page can return fewer than 10 rows. An
   * empty page is not billed. A block or a spent time budget is 503
   * with `Retry-After` and is not billed.
   *
   * Credits: 2 (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/upwork-jobs
   */
  jobs(params?: T.UpworkJobsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/upwork/jobs', { body: params ?? {} }, options);
  }

  /**
   * One Upwork job's detail by ciphertext or link.
   *
   * One Upwork job in full, by `ciphertext` or its Upwork link.
   *
   * The signed-out job page (`/freelance-jobs/apply/<ciphertext>/`, which Upwork redirects to
   * `/freelance-jobs/apply/<slug>_<ciphertext>/`). `/jobs/<ciphertext>` is the logged-in app and
   * is accepted only as an id, not fetched. The search row plus category and category group, the
   * budget currency, the workload and engagement duration in weeks, the contract-to-hire flag, and
   * client activity (applicants, hired, interviews).
   *
   * The signed-out job page does not embed the job's skill list (the
   * payload's skill objects belong to the similar-jobs rail), so
   * `skills` is empty here; search rows carry the skills. A closed or
   * unknown job is a 404 and is not billed, as is a private listing
   * (Upwork shows those to signed-in users only). A block or a spent
   * time budget is 503 with `Retry-After` and is not billed.
   *
   * Credits: 2 (an unknown job and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/upwork-job
   */
  job(params?: T.UpworkJobRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/upwork/job', { body: params ?? {} }, options);
  }
}

/** Welcome to the Jungle: https://scrapercompany.com/apis */
export class WelcomeToTheJungle {
  constructor(private readonly client: Transport) {}

  /**
   * Search European & US startup/tech jobs on Welcome to the Jungle with salaries and remote
   * policies.
   *
   * Search Welcome to the Jungle jobs by keyword, country code, contract type, remote policy, and
   * language.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/wttj-jobs
   */
  jobs(
    params?: T.WttjJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.WttjJobsResponse>> {
    return this.client.request<T.WttjJobsResponse>('POST', '/v1/wttj/jobs', { body: params ?? {} }, options);
  }
}

/** Wellfound Jobs: https://scrapercompany.com/apis */
export class Wellfound {
  constructor(private readonly client: Transport) {}

  /**
   * Search startup jobs, salaries, equity and company badges on Wellfound.
   *
   * Search public startup job listings on Wellfound by role and optional location.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/wellfound-jobs
   */
  jobs(
    params?: T.WellfoundJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.WellfoundJobsResponse>> {
    return this.client.request<T.WellfoundJobsResponse>('POST', '/v1/wellfound/jobs', { body: params ?? {} }, options);
  }
}

/** Xing Jobs: https://scrapercompany.com/apis */
export class Xing {
  constructor(private readonly client: Transport) {}

  /**
   * Search DACH jobs (Germany, Austria, Switzerland) with EUR salary estimates on Xing.
   *
   * Search German, Austrian, and Swiss job listings on Xing by keyword and city.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/xing-jobs
   */
  jobs(
    params: T.XingJobsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.XingJobsResponse>> {
    return this.client.request<T.XingJobsResponse>('POST', '/v1/xing/jobs', { body: params }, options);
  }
}
