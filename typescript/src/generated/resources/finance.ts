// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** Banking: https://scrapercompany.com/apis */
export class Banking {
  constructor(private readonly client: Transport) {}

  /**
   * Validate and look up a SWIFT / BIC bank code.
   *
   * Validate an 8- or 11-character SWIFT / BIC code and return bank name, address, city, country,
   * and branch codes.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/banking-swift
   */
  swift(
    params: T.BankingSwiftRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/banking/swift', { body: params }, options);
  }

  /**
   * Validate an IBAN (ISO 13616) and look up issuing bank & BIC.
   *
   * Validate an IBAN with ISO 13616 mod-97 checksum and country rules, plus issuing bank name and
   * BIC.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/banking-iban
   */
  iban(params: T.BankingIbanRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/banking/iban', { body: params }, options);
  }

  /**
   * Validate a US ABA routing number and look up bank & ACH/Wire details.
   *
   * Validate a 9-digit US ABA routing number and return bank name, brand, BIC8, ACH/Wire support,
   * and branch addresses.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/banking-routing
   */
  routing(
    params: T.BankingRoutingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/banking/routing', { body: params }, options);
  }

  /**
   * Look up payment card BIN / IIN scheme, type, issuer, and country.
   *
   * Look up card scheme (Visa, Mastercard, Amex), type (debit/credit), tier, issuing bank, and
   * country from a 6-8 digit BIN.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/banking-bin
   */
  bin(params: T.BankingBinRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/banking/bin', { body: params }, options);
  }

  /**
   * Official public and bank holidays for 100+ countries.
   *
   * Fetch official public and bank holidays for any supported ISO country code and year.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/banking-holidays
   */
  holidays(
    params: T.BankingHolidaysRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/banking/holidays', { body: params }, options);
  }
}

/** CoinGecko: https://scrapercompany.com/apis */
export class Coingecko {
  constructor(private readonly client: Transport) {}

  /**
   * List top cryptocurrencies by market cap, volume, and 24h change.
   *
   * List live CoinGecko crypto markets with prices, market caps, 24h volume, ATH, and circulating
   * supply.
   *
   * Credits: 2 per page of up to 100 coins (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/coingecko-markets
   */
  markets(
    params?: T.CoinGeckoMarketsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/coingecko/markets', { body: params ?? {} }, options);
  }

  /**
   * Search CoinGecko coins and exchanges by keyword or ticker.
   *
   * Search CoinGecko coins and exchanges by name or ticker symbol.
   *
   * Credits: 2 per call of up to 50 coins (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/coingecko-search
   */
  search(
    params: T.CoinGeckoSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/coingecko/search', { body: params }, options);
  }

  /**
   * Read full CoinGecko token fundamentals, links, and market metrics.
   *
   * Fetch full CoinGecko token profile: price, market cap, 24h/7d/30d changes, supply, categories,
   * GitHub, and socials.
   *
   * Credits: 2 (an unknown coin and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/coingecko-coin
   */
  coin(
    params: T.CoinGeckoCoinRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/coingecko/coin', { body: params }, options);
  }
}

/** CoinPaprika Crypto: https://scrapercompany.com/apis */
export class Coinpaprika {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch top cryptocurrency tickers with market cap, 24h volume, beta and ATH stats.
   *
   * Fetch live CoinPaprika market tickers with supply, ATH drawdown, and multi-period percentage
   * changes.
   *
   * Credits: 2 per tickers page (empty results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/coinpaprika-tickers
   */
  tickers(
    params?: T.CoinPaprikaTickersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CoinPaprikaTickersResponse>> {
    return this.client.request<T.CoinPaprikaTickersResponse>('POST', '/v1/coinpaprika/tickers', { body: params ?? {} }, options);
  }

  /**
   * Search cryptocurrencies and exchanges on CoinPaprika.
   *
   * Search CoinPaprika coins and exchanges by keyword or ticker symbol.
   *
   * Credits: 2 per search (empty results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/coinpaprika-search
   */
  search(
    params: T.CoinPaprikaSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.CoinPaprikaSearchResponse>> {
    return this.client.request<T.CoinPaprikaSearchResponse>('POST', '/v1/coinpaprika/search', { body: params }, options);
  }
}

/** Compliance: https://scrapercompany.com/apis */
export class Compliance {
  constructor(private readonly client: Transport) {}

  /**
   * Screen entities against official US OFAC SDN & UN sanctions lists.
   *
   * Screen people, companies, vessels, and aliases against official US Treasury OFAC SDN and UN
   * Security Council consolidated sanctions lists.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/compliance-sanctions
   */
  sanctions(
    params: T.ComplianceSanctionsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/compliance/sanctions', { body: params }, options);
  }
}

/** Crypto Perpetuals: https://scrapercompany.com/apis */
export class CryptoPerpetuals {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch cross-exchange perpetual funding rates and open interest.
   *
   * Compare live perpetual funding rates, annualized APR, mark/index prices, and open interest
   * across Binance, Bybit, and OKX.
   *
   * Credits: 2 per symbol (a symbol no exchange lists and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/crypto-perps-funding
   */
  cryptoPerpsFunding(
    params: T.CryptoPerpsFundingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/crypto_perps/funding', { body: params }, options);
  }

  /**
   * Screen top perpetual futures contracts by open interest or funding rate.
   *
   * Rank USDT perpetual futures contracts on Bybit or Binance by open interest, funding rate, or
   * 24h volume.
   *
   * Credits: 2 per call of up to 100 contracts (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/crypto-perps-markets
   */
  cryptoPerpsMarkets(
    params?: T.CryptoPerpsMarketsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/crypto_perps/markets', { body: params ?? {} }, options);
  }
}

/** DefiLlama: https://scrapercompany.com/apis */
export class Defillama {
  constructor(private readonly client: Transport) {}

  /**
   * List and filter DeFi protocols ranked by TVL.
   *
   * List DeFi protocols sorted by TVL with optional keyword, category, chain, and minimum TVL
   * filters.
   *
   * Credits: 2 per call of up to 100 protocols (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/defillama-protocols
   */
  protocols(
    params?: T.DefiLlamaProtocolsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/defillama/protocols', { body: params ?? {} }, options);
  }

  /**
   * Read one DeFi protocol's chain TVL breakdown, audits, and raises.
   *
   * Fetch complete DefiLlama protocol record including per-chain TVL, audits, funding raises, and
   * GitHub links.
   *
   * Credits: 2 (an unknown protocol and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/defillama-protocol
   */
  protocol(
    params: T.DefiLlamaProtocolRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/defillama/protocol', { body: params }, options);
  }

  /**
   * List blockchains ranked by Total Value Locked (TVL).
   *
   * List public blockchains ranked descending by DefiLlama Total Value Locked (TVL).
   *
   * Credits: 2 per call of up to 100 chains (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/defillama-chains
   */
  chains(
    params?: T.DefiLlamaChainsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/defillama/chains', { body: params ?? {} }, options);
  }
}

/** DEXScreener: https://scrapercompany.com/apis */
export class Dexscreener {
  constructor(private readonly client: Transport) {}

  /**
   * Search DEX trading pairs across 80+ blockchains.
   *
   * Search real-time DEX pairs on DEXScreener by token symbol, name, pair, or contract address.
   *
   * Credits: 2 per call of up to 50 pairs (no pairs and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dexscreener-search
   */
  search(
    params: T.DexScreenerSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dexscreener/search', { body: params }, options);
  }

  /**
   * List all active DEX pairs for a token contract address.
   *
   * Fetch active DEX pools, prices, liquidity, and 24h volume for a token contract address.
   *
   * Credits: 2 per call of up to 50 pairs (no pairs, an unknown token and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/dexscreener-token
   */
  token(
    params: T.DexScreenerTokenRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dexscreener/token', { body: params }, options);
  }

  /**
   * Read real-time market data for a single DEX pair.
   *
   * Fetch real-time price, liquidity, volume, transaction counts, and FDV for one DEX pair.
   *
   * Credits: 2 (an unknown pair and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dexscreener-pair
   */
  pair(
    params?: T.DexScreenerPairRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dexscreener/pair', { body: params ?? {} }, options);
  }
}

/** Earnings calendar: https://scrapercompany.com/apis */
export class EarningsCalendar {
  constructor(private readonly client: Transport) {}

  /**
   * Earnings calendar: every company reporting on a day.
   *
   * Every US-listed company due to report earnings on one day, largest market cap first: symbol,
   * name, before the open or after the close, market cap, fiscal quarter, consensus EPS forecast
   * and the number of estimates, and last year's report date and EPS. A day with no reports
   * (weekends) is an empty list and is not charged.
   *
   * Credits: 2 per day (a day with no reports and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/earnings-calendar
   */
  earningsCalendar(
    params: T.EarningsCalendarRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/markets/earnings_calendar', { body: params }, options);
  }
}

/** FDIC US Banks: https://scrapercompany.com/apis */
export class Fdic {
  constructor(private readonly client: Transport) {}

  /**
   * Search FDIC-insured US banks with assets, deposits, ROA/ROE, branches and CERT IDs.
   *
   * Search official FDIC BankFind US bank records sorted by total assets.
   *
   * Credits: 2 per search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/fdic-institutions
   */
  institutions(
    params?: T.FdicInstitutionsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.FdicInstitutionsResponse>> {
    return this.client.request<T.FdicInstitutionsResponse>('POST', '/v1/fdic/institutions', { body: params ?? {} }, options);
  }
}

/** Finance: https://scrapercompany.com/apis */
export class Finance {
  constructor(private readonly client: Transport) {}

  /**
   * Live daily FX exchange rates and currency conversion.
   *
   * Fetch live daily or historical FX exchange rates and convert amounts across 160+ currencies.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/finance-exchange-rates
   */
  exchangeRates(
    params?: T.FinanceExchangeRatesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/finance/exchange_rates', { body: params ?? {} }, options);
  }

  /**
   * Official US Treasury daily par yield curve (1M-30Y).
   *
   * Fetch official US Treasury daily par yield curve rates across 1M to 30Y maturities.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/finance-treasury-yields
   */
  treasuryYields(
    params?: T.FinanceTreasuryYieldsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/finance/treasury_yields', { body: params ?? {} }, options);
  }

  /**
   * Official World Bank macro indicators (Inflation, GDP, Unemployment, Population).
   *
   * Fetch official World Bank macroeconomic indicator time series (CPI inflation, GDP growth, GDP
   * USD, unemployment, population) by country.
   *
   * Credits: 2 per lookup (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/finance-macro
   */
  macro(
    params: T.FinanceMacroRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/finance/macro', { body: params }, options);
  }
}

/** Finviz: https://scrapercompany.com/apis */
export class Finviz {
  constructor(private readonly client: Transport) {}

  /**
   * Read Finviz stock quote, 80+ fundamental metrics, and recent news.
   *
   * Fetch Finviz stock price, Market Cap, P/E, EPS, dividend, target price, RSI, 80+ snapshot
   * metrics, and recent news.
   *
   * Credits: 2 (an unknown ticker and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/finviz-quote
   */
  quote(
    params: T.FinvizQuoteRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/finviz/quote', { body: params }, options);
  }
}

/** GeckoTerminal DEX: https://scrapercompany.com/apis */
export class Geckoterminal {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch trending on-chain DEX pools across 200+ blockchains with liquidity, volume and price
   * change.
   *
   * Fetch trending DEX pools globally or on a specific blockchain network (Solana, Ethereum, Base,
   * Arbitrum).
   *
   * Credits: 2 per trending pools page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geckoterminal-trending
   */
  trending(
    params?: T.GeckoTerminalTrendingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.GeckoTerminalTrendingResponse>> {
    return this.client.request<T.GeckoTerminalTrendingResponse>('POST', '/v1/geckoterminal/trending', { body: params ?? {} }, options);
  }

  /**
   * Search on-chain DEX pools by token symbol, name or contract address.
   *
   * Search DEX liquidity pools on GeckoTerminal by token symbol, name, or address.
   *
   * Credits: 2 per pool search page (empty pages and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/geckoterminal-search
   */
  search(
    params: T.GeckoTerminalSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.GeckoTerminalSearchResponse>> {
    return this.client.request<T.GeckoTerminalSearchResponse>('POST', '/v1/geckoterminal/search', { body: params }, options);
  }
}

/** SEC EDGAR: https://scrapercompany.com/apis */
export class SecEdgar {
  constructor(private readonly client: Transport) {}

  /**
   * SEC: find a company's CIK by name or ticker.
   *
   * SEC filers for a ticker, CIK or name, best match first, with the
   * `cik` every other `/v1/sec/*` route takes. Names cover every EDGAR
   * filer: listed companies, funds and advisers, private issuers and the
   * people who file insider reports. No match is an empty list and is not
   * charged.
   *
   * Credits: 1 (an empty answer, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sec-companies
   */
  companies(
    params: T.SecCompaniesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/sec/companies', { body: params }, options);
  }

  /**
   * SEC: a company's profile and recent filings.
   *
   * A filer's profile (name, tickers, exchanges, industry code, state of
   * incorporation, fiscal year end, address) and its recent filings newest
   * first: form, filing and report dates, accession number, 8-K items, and
   * links to the main document and the filing index. Covers EDGAR's recent
   * list (the last 1,000 filings or a year, whichever is more);
   * `older_filings_not_listed` says whether there are older ones.
   *
   * Credits: 1 (an empty answer, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sec-filings
   */
  filings(
    params: T.SecFilingsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/sec/filings', { body: params }, options);
  }

  /**
   * SEC: revenue, profit, cash flow and balance sheet.
   *
   * Headline figures from the company's own XBRL filings, newest period first: revenue, cost of
   * revenue, gross profit, R&D, operating income, net income, EPS, operating cash flow, capital
   * expenditure, cash, total assets and liabilities, equity, long-term debt and shares
   * outstanding.
   *
   * One row per period: the latest filed value (restatements win), with the fiscal year and period
   * of the report that first gave it, the form, filing date and accession number. A quarter filed
   * only inside year-to-date sums (cash flow, and every fourth quarter) is the difference of two
   * sums and is marked `derived`. `concepts` adds any other XBRL concept as filed. Companies that
   * file no XBRL are a 404.
   *
   * Credits: 2 (an empty answer, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sec-financials
   */
  financials(
    params: T.SecFinancialsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/sec/financials', { body: params }, options);
  }

  /**
   * SEC: insider buys and sales (Form 4).
   *
   * Every transaction in the company's most recent Form 4 filings: the
   * insider and their role (director, officer and title, 10% owner), the
   * security, date, transaction code and its meaning, shares, price and
   * value, shares held afterwards, direct or indirect ownership, whether
   * it was under a 10b5-1 plan, and option exercise details.
   * `summary` totals open-market purchases (`P`) and sales (`S`), counting
   * a trade filed twice (an amendment, joint filers) once. A long read stops
   * before the time limit and says `truncated`.
   *
   * Credits: 4 (an empty answer, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sec-insider-trades
   */
  insiderTrades(
    params: T.SecInsiderTradesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/sec/insider_trades', { body: params }, options);
  }

  /**
   * SEC: an investment manager's 13F holdings.
   *
   * What an institutional manager held at a quarter end, from its
   * 13F-HR: each security (issuer, class, CUSIP, put or call) with its
   * value in USD, shares and weight in the portfolio, largest first. Lines
   * the manager filed per sub-manager are summed per security (`lines`).
   * `compare` reads the previous quarter too and marks each holding new,
   * increased, reduced or unchanged, and lists positions sold out.
   *
   * Credits: 4 (an empty answer, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sec-holdings
   */
  holdings(
    params: T.SecHoldingsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/sec/holdings', { body: params }, options);
  }

  /**
   * SEC: full-text search of filings.
   *
   * Filings since 2001 whose text matches a query, 100 per page, newest relevance first: form,
   * filing date, period, the companies and their CIKs, business locations, industry codes, 8-K
   * items and a link to the matching document. Without a query, `forms` lists the newest filings
   * of those forms.
   *
   * Credits: 2 (an empty answer, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sec-search
   */
  search(
    params?: T.SecSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/sec/search', { body: params ?? {} }, options);
  }

  /**
   * SEC: private raises from Form D filings.
   *
   * Private companies and funds raising money, from their Form D notices, newest first: the issuer
   * (name, CIK, city, state, phone, year of incorporation), industry group, revenue range,
   * securities offered, amount offered, sold and remaining, minimum investment, number of
   * investors, the date of first sale, and the executives, directors and promoters named in the
   * filing. A long read stops before the time limit and says `truncated`.
   *
   * Credits: 4 (an empty answer, an unknown company and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/sec-private-placements
   */
  privatePlacements(
    params?: T.SecPrivatePlacementsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/sec/private_placements', { body: params ?? {} }, options);
  }
}

/** Tax: https://scrapercompany.com/apis */
export class Tax {
  constructor(private readonly client: Transport) {}

  /**
   * Live EU VAT number validation via official EU VIES API.
   *
   * Validate an EU VAT number live against the official European Commission VIES registry and
   * return registered company name and address.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tax-vat-validate
   */
  vatValidate(
    params: T.TaxVatValidateRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tax/vat_validate', { body: params }, options);
  }

  /**
   * Standard and reduced VAT / GST tax rates for 53 economies.
   *
   * Return standard and reduced VAT / GST rates for a specific country or all 53 supported
   * economies.
   *
   * Credits: 2 per lookup (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tax-vat-rates
   */
  vatRates(
    params?: T.TaxVatRatesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tax/vat_rates', { body: params ?? {} }, options);
  }
}

/** US Treasury: https://scrapercompany.com/apis */
export class UsTreasury {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch daily US National Debt to the Penny from the US Treasury.
   *
   * Fetch daily US public debt, intragovernmental holdings and total national debt with date
   * filters.
   *
   * Credits: 2 per page of up to 100 days (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-treasury-debt
   */
  debt(
    params?: T.UsTreasuryDebtRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_treasury/debt', { body: params ?? {} }, options);
  }

  /**
   * Fetch US Treasury securities auction results (Bills, Notes, Bonds, TIPS).
   *
   * Fetch US Treasury auction CUSIPs, yields, bid-to-cover ratios, prices and bidder allocations.
   *
   * Credits: 2 per page of up to 100 auctions (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-treasury-auctions
   */
  auctions(
    params?: T.UsTreasuryAuctionsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_treasury/auctions', { body: params ?? {} }, options);
  }

  /**
   * Fetch US Treasury Reporting Rates of Exchange.
   *
   * Fetch US Treasury foreign currency exchange rates (units per 1 USD) across 170+ countries.
   *
   * Credits: 2 per page of up to 100 rates (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/us-treasury-exchange-rates
   */
  exchangeRates(
    params?: T.UsTreasuryExchangeRatesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/us_treasury/exchange_rates', { body: params ?? {} }, options);
  }
}

/** World Bank: https://scrapercompany.com/apis */
export class WorldBank {
  constructor(private readonly client: Transport) {}

  /**
   * List or search World Bank macroeconomic and ESG indicators.
   *
   * Browse or keyword-filter 29,000+ World Bank Open Data indicators optionally scoped to a topic
   * ID.
   *
   * Credits: 2 per page of up to 200 indicators (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/world-bank-indicators
   */
  indicators(
    params?: T.WorldBankIndicatorsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/world_bank/indicators', { body: params ?? {} }, options);
  }

  /**
   * Fetch World Bank indicator time-series data for one or more countries.
   *
   * Fetch annual World Bank indicator values for a country ISO code, semicolon list (e.g.
   * 'US;GB;DE'), or 'all'.
   *
   * Credits: 2 per page of up to 500 observations (an empty page, an unknown indicator or country
   * and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/world-bank-data
   */
  data(
    params: T.WorldBankDataRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/world_bank/data', { body: params }, options);
  }

  /**
   * List World Bank countries and regions with income classifications.
   *
   * List World Bank countries and regions with ISO codes, capitals, regions, income levels, and
   * coordinates.
   *
   * Credits: 2 per page of up to 300 countries and regions (an empty page and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/world-bank-countries
   */
  countries(
    params?: T.WorldBankCountriesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/world_bank/countries', { body: params ?? {} }, options);
  }
}

/** Yahoo Finance: https://scrapercompany.com/apis */
export class YahooFinance {
  constructor(private readonly client: Transport) {}

  /**
   * Live stock quote and OHLCV chart history from Yahoo Finance.
   *
   * Fetch a live market quote and OHLCV price history for a stock, ETF, index, or crypto ticker
   * from Yahoo Finance.
   *
   * Credits: 2 per symbol (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/yahoo-finance-quote
   */
  quote(
    params: T.YahooFinanceQuoteRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/yahoo_finance/quote', { body: params }, options);
  }
}
