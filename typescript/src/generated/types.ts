// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


/** A JSON object whose shape the API spec does not describe. */
// biome-ignore lint/suspicious/noExplicitAny: shape not described by the spec
export type JsonObject = Record<string, any>;


export type Currency =
  | 'AED'
  | 'AUD'
  | 'BRL'
  | 'CAD'
  | 'CHF'
  | 'CZK'
  | 'EUR'
  | 'GBP'
  | 'HKD'
  | 'IDR'
  | 'INR'
  | 'JPY'
  | 'KRW'
  | 'MYR'
  | 'NZD'
  | 'PHP'
  | 'PLN'
  | 'SEK'
  | 'SGD'
  | 'THB'
  | 'TWD'
  | 'USD'
  | 'ZAR';
export type CountryMarket =
  | 'AD'
  | 'AE'
  | 'AF'
  | 'AG'
  | 'AI'
  | 'AL'
  | 'AM'
  | 'AO'
  | 'AQ'
  | 'AR'
  | 'AS'
  | 'AT'
  | 'AU'
  | 'AW'
  | 'AX'
  | 'AZ'
  | 'BA'
  | 'BB'
  | 'BD'
  | 'BE'
  | 'BF'
  | 'BG'
  | 'BH'
  | 'BI'
  | 'BJ'
  | 'BL'
  | 'BM'
  | 'BN'
  | 'BO'
  | 'BQ'
  | 'BR'
  | 'BS'
  | 'BT'
  | 'BV'
  | 'BW'
  | 'BY'
  | 'BZ'
  | 'CA'
  | 'CC'
  | 'CD'
  | 'CF'
  | 'CG'
  | 'CH'
  | 'CI'
  | 'CK'
  | 'CL'
  | 'CM'
  | 'CN'
  | 'CO'
  | 'CR'
  | 'CU'
  | 'CV'
  | 'CW'
  | 'CX'
  | 'CY'
  | 'CZ'
  | 'DE'
  | 'DJ'
  | 'DK'
  | 'DM'
  | 'DO'
  | 'DZ'
  | 'EC'
  | 'EE'
  | 'EG'
  | 'EH'
  | 'ER'
  | 'ES'
  | 'ET'
  | 'FI'
  | 'FJ'
  | 'FK'
  | 'FM'
  | 'FO'
  | 'FR'
  | 'GA'
  | 'GB'
  | 'GD'
  | 'GE'
  | 'GF'
  | 'GG'
  | 'GH'
  | 'GI'
  | 'GL'
  | 'GM'
  | 'GN'
  | 'GP'
  | 'GQ'
  | 'GR'
  | 'GS'
  | 'GT'
  | 'GU'
  | 'GW'
  | 'GY'
  | 'HK'
  | 'HM'
  | 'HN'
  | 'HR'
  | 'HT'
  | 'HU'
  | 'ID'
  | 'IE'
  | 'IL'
  | 'IM'
  | 'IN'
  | 'IO'
  | 'IQ'
  | 'IR'
  | 'IS'
  | 'IT'
  | 'JE'
  | 'JM'
  | 'JO'
  | 'JP'
  | 'KE'
  | 'KG'
  | 'KH'
  | 'KI'
  | 'KM'
  | 'KN'
  | 'KP'
  | 'KR'
  | 'KW'
  | 'KY'
  | 'KZ'
  | 'LA'
  | 'LB'
  | 'LC'
  | 'LI'
  | 'LK'
  | 'LR'
  | 'LS'
  | 'LT'
  | 'LU'
  | 'LV'
  | 'LY'
  | 'MA'
  | 'MC'
  | 'MD'
  | 'ME'
  | 'MF'
  | 'MG'
  | 'MH'
  | 'MK'
  | 'ML'
  | 'MM'
  | 'MN'
  | 'MO'
  | 'MP'
  | 'MQ'
  | 'MR'
  | 'MS'
  | 'MT'
  | 'MU'
  | 'MV'
  | 'MW'
  | 'MX'
  | 'MY'
  | 'MZ'
  | 'NA'
  | 'NC'
  | 'NE'
  | 'NF'
  | 'NG'
  | 'NI'
  | 'NL'
  | 'NO'
  | 'NP'
  | 'NR'
  | 'NU'
  | 'NZ'
  | 'OM'
  | 'PA'
  | 'PE'
  | 'PF'
  | 'PG'
  | 'PH'
  | 'PK'
  | 'PL'
  | 'PM'
  | 'PN'
  | 'PR'
  | 'PS'
  | 'PT'
  | 'PW'
  | 'PY'
  | 'QA'
  | 'RE'
  | 'RO'
  | 'RS'
  | 'RU'
  | 'RW'
  | 'SA'
  | 'SB'
  | 'SC'
  | 'SD'
  | 'SE'
  | 'SG'
  | 'SH'
  | 'SI'
  | 'SJ'
  | 'SK'
  | 'SL'
  | 'SM'
  | 'SN'
  | 'SO'
  | 'SR'
  | 'SS'
  | 'ST'
  | 'SV'
  | 'SX'
  | 'SY'
  | 'SZ'
  | 'TC'
  | 'TD'
  | 'TF'
  | 'TG'
  | 'TH'
  | 'TJ'
  | 'TK'
  | 'TL'
  | 'TM'
  | 'TN'
  | 'TO'
  | 'TR'
  | 'TT'
  | 'TV'
  | 'TW'
  | 'TZ'
  | 'UA'
  | 'UG'
  | 'UK'
  | 'UM'
  | 'US'
  | 'UY'
  | 'UZ'
  | 'VA'
  | 'VC'
  | 'VE'
  | 'VG'
  | 'VI'
  | 'VN'
  | 'VU'
  | 'WF'
  | 'WS'
  | 'XK'
  | 'YE'
  | 'YT'
  | 'ZA'
  | 'ZM'
  | 'ZW';
export type Currency51 =
  | 'AED'
  | 'AUD'
  | 'BAM'
  | 'BGN'
  | 'BRL'
  | 'CAD'
  | 'CHF'
  | 'CLP'
  | 'CNY'
  | 'COP'
  | 'CRC'
  | 'CZK'
  | 'DKK'
  | 'EGP'
  | 'EUR'
  | 'GBP'
  | 'GHS'
  | 'GTQ'
  | 'HKD'
  | 'HNL'
  | 'HUF'
  | 'IDR'
  | 'ILS'
  | 'INR'
  | 'JPY'
  | 'KES'
  | 'KRW'
  | 'KZT'
  | 'MAD'
  | 'MXN'
  | 'MYR'
  | 'NOK'
  | 'NZD'
  | 'PEN'
  | 'PHP'
  | 'PLN'
  | 'QAR'
  | 'RON'
  | 'RUB'
  | 'SAR'
  | 'SEK'
  | 'SGD'
  | 'THB'
  | 'TRY'
  | 'TWD'
  | 'UAH'
  | 'UGX'
  | 'USD'
  | 'UYU'
  | 'VND'
  | 'ZAR';
export type AirbnbDomain =
  | 'airbnb.ae'
  | 'airbnb.am'
  | 'airbnb.at'
  | 'airbnb.az'
  | 'airbnb.ba'
  | 'airbnb.be'
  | 'airbnb.ca'
  | 'airbnb.cat'
  | 'airbnb.ch'
  | 'airbnb.cl'
  | 'airbnb.cn'
  | 'airbnb.co.cr'
  | 'airbnb.co.id'
  | 'airbnb.co.in'
  | 'airbnb.co.kr'
  | 'airbnb.co.nz'
  | 'airbnb.co.uk'
  | 'airbnb.co.ve'
  | 'airbnb.com'
  | 'airbnb.com.ar'
  | 'airbnb.com.au'
  | 'airbnb.com.bo'
  | 'airbnb.com.br'
  | 'airbnb.com.bz'
  | 'airbnb.com.co'
  | 'airbnb.com.ec'
  | 'airbnb.com.ee'
  | 'airbnb.com.gt'
  | 'airbnb.com.hk'
  | 'airbnb.com.hn'
  | 'airbnb.com.my'
  | 'airbnb.com.ni'
  | 'airbnb.com.pa'
  | 'airbnb.com.pe'
  | 'airbnb.com.ph'
  | 'airbnb.com.py'
  | 'airbnb.com.ro'
  | 'airbnb.com.sg'
  | 'airbnb.com.sv'
  | 'airbnb.com.tr'
  | 'airbnb.com.tw'
  | 'airbnb.com.ua'
  | 'airbnb.com.vn'
  | 'airbnb.cz'
  | 'airbnb.de'
  | 'airbnb.dk'
  | 'airbnb.es'
  | 'airbnb.fi'
  | 'airbnb.fr'
  | 'airbnb.gr'
  | 'airbnb.gy'
  | 'airbnb.hu'
  | 'airbnb.ie'
  | 'airbnb.is'
  | 'airbnb.it'
  | 'airbnb.jp'
  | 'airbnb.lt'
  | 'airbnb.lu'
  | 'airbnb.lv'
  | 'airbnb.me'
  | 'airbnb.mx'
  | 'airbnb.nl'
  | 'airbnb.no'
  | 'airbnb.pl'
  | 'airbnb.pt'
  | 'airbnb.rs'
  | 'airbnb.ru'
  | 'airbnb.se'
  | 'airbnb.si'
  | 'ar.airbnb.com'
  | 'bg.airbnb.com'
  | 'de.airbnb.lu'
  | 'es.airbnb.com'
  | 'fr.airbnb.be'
  | 'fr.airbnb.ca'
  | 'fr.airbnb.ch'
  | 'ga.airbnb.ie'
  | 'he.airbnb.com'
  | 'hi.airbnb.co.in'
  | 'hr.airbnb.com'
  | 'it.airbnb.ch'
  | 'ka.airbnb.com'
  | 'kn.airbnb.co.in'
  | 'mk.airbnb.com'
  | 'mr.airbnb.co.in'
  | 'mt.airbnb.com.mt'
  | 'sk.airbnb.com'
  | 'sq.airbnb.com'
  | 'sw.airbnb.com'
  | 'th.airbnb.com'
  | 'xh.airbnb.co.za'
  | 'zh-t.airbnb.com'
  | 'zh.airbnb.com'
  | 'zu.airbnb.co.za';
export type Country =
  | 'ad'
  | 'ae'
  | 'af'
  | 'ag'
  | 'ai'
  | 'al'
  | 'am'
  | 'ao'
  | 'aq'
  | 'ar'
  | 'as'
  | 'at'
  | 'au'
  | 'aw'
  | 'ax'
  | 'az'
  | 'ba'
  | 'bb'
  | 'bd'
  | 'be'
  | 'bf'
  | 'bg'
  | 'bh'
  | 'bi'
  | 'bj'
  | 'bl'
  | 'bm'
  | 'bn'
  | 'bo'
  | 'bq'
  | 'br'
  | 'bs'
  | 'bt'
  | 'bv'
  | 'bw'
  | 'by'
  | 'bz'
  | 'ca'
  | 'cc'
  | 'cd'
  | 'cf'
  | 'cg'
  | 'ch'
  | 'ci'
  | 'ck'
  | 'cl'
  | 'cm'
  | 'cn'
  | 'co'
  | 'cr'
  | 'cu'
  | 'cv'
  | 'cw'
  | 'cx'
  | 'cy'
  | 'cz'
  | 'de'
  | 'dj'
  | 'dk'
  | 'dm'
  | 'do'
  | 'dz'
  | 'ec'
  | 'ee'
  | 'eg'
  | 'eh'
  | 'er'
  | 'es'
  | 'et'
  | 'fi'
  | 'fj'
  | 'fk'
  | 'fm'
  | 'fo'
  | 'fr'
  | 'ga'
  | 'gb'
  | 'gd'
  | 'ge'
  | 'gf'
  | 'gg'
  | 'gh'
  | 'gi'
  | 'gl'
  | 'gm'
  | 'gn'
  | 'gp'
  | 'gq'
  | 'gr'
  | 'gs'
  | 'gt'
  | 'gu'
  | 'gw'
  | 'gy'
  | 'hk'
  | 'hm'
  | 'hn'
  | 'hr'
  | 'ht'
  | 'hu'
  | 'id'
  | 'ie'
  | 'il'
  | 'im'
  | 'in'
  | 'io'
  | 'iq'
  | 'ir'
  | 'is'
  | 'it'
  | 'je'
  | 'jm'
  | 'jo'
  | 'jp'
  | 'ke'
  | 'kg'
  | 'kh'
  | 'ki'
  | 'km'
  | 'kn'
  | 'kp'
  | 'kr'
  | 'kw'
  | 'ky'
  | 'kz'
  | 'la'
  | 'lb'
  | 'lc'
  | 'li'
  | 'lk'
  | 'lr'
  | 'ls'
  | 'lt'
  | 'lu'
  | 'lv'
  | 'ly'
  | 'ma'
  | 'mc'
  | 'md'
  | 'me'
  | 'mf'
  | 'mg'
  | 'mh'
  | 'mk'
  | 'ml'
  | 'mm'
  | 'mn'
  | 'mo'
  | 'mp'
  | 'mq'
  | 'mr'
  | 'ms'
  | 'mt'
  | 'mu'
  | 'mv'
  | 'mw'
  | 'mx'
  | 'my'
  | 'mz'
  | 'na'
  | 'nc'
  | 'ne'
  | 'nf'
  | 'ng'
  | 'ni'
  | 'nl'
  | 'no'
  | 'np'
  | 'nr'
  | 'nu'
  | 'nz'
  | 'om'
  | 'pa'
  | 'pe'
  | 'pf'
  | 'pg'
  | 'ph'
  | 'pk'
  | 'pl'
  | 'pm'
  | 'pn'
  | 'pr'
  | 'ps'
  | 'pt'
  | 'pw'
  | 'py'
  | 'qa'
  | 're'
  | 'ro'
  | 'rs'
  | 'ru'
  | 'rw'
  | 'sa'
  | 'sb'
  | 'sc'
  | 'sd'
  | 'se'
  | 'sg'
  | 'sh'
  | 'si'
  | 'sj'
  | 'sk'
  | 'sl'
  | 'sm'
  | 'sn'
  | 'so'
  | 'sr'
  | 'ss'
  | 'st'
  | 'sv'
  | 'sx'
  | 'sy'
  | 'sz'
  | 'tc'
  | 'td'
  | 'tf'
  | 'tg'
  | 'th'
  | 'tj'
  | 'tk'
  | 'tl'
  | 'tm'
  | 'tn'
  | 'to'
  | 'tr'
  | 'tt'
  | 'tv'
  | 'tw'
  | 'tz'
  | 'ua'
  | 'ug'
  | 'uk'
  | 'um'
  | 'us'
  | 'uy'
  | 'uz'
  | 'va'
  | 'vc'
  | 've'
  | 'vg'
  | 'vi'
  | 'vn'
  | 'vu'
  | 'wf'
  | 'ws'
  | 'xk'
  | 'ye'
  | 'yt'
  | 'za'
  | 'zm'
  | 'zw';
export type Currency39 =
  | 'AED'
  | 'ARS'
  | 'AUD'
  | 'BRL'
  | 'CAD'
  | 'CHF'
  | 'CLP'
  | 'CNY'
  | 'COP'
  | 'CZK'
  | 'DKK'
  | 'EGP'
  | 'EUR'
  | 'GBP'
  | 'HKD'
  | 'HUF'
  | 'IDR'
  | 'ILS'
  | 'INR'
  | 'JPY'
  | 'KRW'
  | 'MXN'
  | 'MYR'
  | 'NOK'
  | 'NZD'
  | 'PEN'
  | 'PHP'
  | 'PLN'
  | 'QAR'
  | 'RON'
  | 'SAR'
  | 'SEK'
  | 'SGD'
  | 'THB'
  | 'TRY'
  | 'TWD'
  | 'USD'
  | 'VND'
  | 'ZAR';
export type Market52 =
  | 'AE'
  | 'AG'
  | 'AR'
  | 'AT'
  | 'AU'
  | 'BE'
  | 'BR'
  | 'BZ'
  | 'CA'
  | 'CH'
  | 'CL'
  | 'CN'
  | 'CO'
  | 'CZ'
  | 'DE'
  | 'DK'
  | 'EG'
  | 'ES'
  | 'FI'
  | 'FR'
  | 'GB'
  | 'GR'
  | 'HK'
  | 'HR'
  | 'HU'
  | 'ID'
  | 'IE'
  | 'IL'
  | 'IN'
  | 'IT'
  | 'JP'
  | 'KR'
  | 'MX'
  | 'MY'
  | 'NL'
  | 'NO'
  | 'NZ'
  | 'PE'
  | 'PH'
  | 'PL'
  | 'PT'
  | 'QA'
  | 'RO'
  | 'SA'
  | 'SE'
  | 'SG'
  | 'TH'
  | 'TR'
  | 'TW'
  | 'US'
  | 'VN'
  | 'ZA';
export type Color =
  | 'black_and_white'
  | 'transparent'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'teal'
  | 'blue'
  | 'purple'
  | 'pink'
  | 'white'
  | 'gray'
  | 'black'
  | 'brown';
export type Currency30 =
  | 'AED'
  | 'ARS'
  | 'AUD'
  | 'BRL'
  | 'CAD'
  | 'CHF'
  | 'CLP'
  | 'CNY'
  | 'CZK'
  | 'DKK'
  | 'EUR'
  | 'GBP'
  | 'HKD'
  | 'HUF'
  | 'IDR'
  | 'INR'
  | 'JPY'
  | 'KRW'
  | 'MXN'
  | 'MYR'
  | 'NOK'
  | 'NZD'
  | 'PHP'
  | 'PLN'
  | 'SAR'
  | 'SEK'
  | 'SGD'
  | 'THB'
  | 'TWD'
  | 'USD';

/**
 * Agoda's own room types and rate plans. Its currencies are genuine FX conversions of a single
 * rate.
 */
export interface AgodaRequest {
  /**
   * Numeric id returned by `POST /v1/ota/agoda/search`, or from the Agoda URL — the digits in
   * `agoda.com/…/hotel/…-h8795952.html`, or the `hotelId` query parameter.
   */
  property_id: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  rooms?: number;
  /**
   * One of 23 supported. Unlike Hotels.com these ARE comparable — Agoda converts one underlying
   * rate.
   *
   * @default "USD"
   */
  currency?: Currency | (string & {});
  /**
   * Also read Agoda's "per night before taxes" view and return each offer's `price_before_taxes`
   * plus the derived stay `taxes_and_fees` (with its own provenance). Doubles the upstream
   * request; same credit cost.
   *
   * @default false
   */
  tax_breakdown?: boolean;
  /**
   * Agoda answers a minimum-stay restriction as "sold out" (measured: Moxy Boston 2026-10-20 is
   * sold out at 1-4 nights and priced at 7, the minimum Booking and Expedia state). When Agoda
   * says sold out, re-ask the same check-in at 2, 3, 4, 5 and 7 nights (~25 KB per sold-out reply)
   * and report `availability: min_stay` with `min_stay_quote` if one prices. False keeps Agoda's
   * flag as is.
   *
   * @default true
   */
  probe_min_stay?: boolean;
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's IP country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and
   * CA visitors saw 276 for the same night - so this selects an exit in that country. The answer's
   * `point_of_sale` says whether one actually answered; without a configured exit there the price
   * is the server's own market. Omit for the previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
}

/**
 * Find Agoda's numeric property id from a hotel name.
 *
 * Read `recommended_match`, not `matches[0]`. It is null when the provider returned only weak or
 * ambiguous candidates.
 */
export interface AgodaSearchRequest {
  /** Hotel name as a guest would search for it. */
  name: string;
  /**
   * Strongly recommended. Included in Agoda's query and used to rank same-brand results in the
   * intended city.
   */
  city?: string;
  /**
   * Two-letter user-country context sent to Agoda. This is not the hotel's country; `city`
   * identifies the location.
   *
   * @default "US"
   */
  origin?: CountryMarket | (string & {});
  /**
   * Maximum hotel candidates to return, best match first.
   *
   * @default 5
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
}

/** The standard SERP API ``airbnb_property_availability_calendar`` contract, plus prices. */
export interface AirbnbAvailabilityCalendarRequest {
  /**
   * Airbnb-supported ISO 4217 currency for quoted prices. Omit for the domain's default; the
   * currency Airbnb actually priced in is returned on every priced day.
   */
  currency?: Currency51 | (string & {}) | null;
  /**
   * Adults aged 13+; quotes are priced for this party.
   *
   * @default 1
   * @minimum 1
   * @maximum 16
   */
  adults?: number;
  /**
   * Children aged 2-12.
   *
   * @default 0
   * @minimum 0
   * @maximum 15
   */
  children?: number;
  /**
   * Infants under 2.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  infants?: number;
  /**
   * Pets.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  pets?: number;
  /**
   * Upper bound on price quotes, 1-92. The request holds 8 + this many credits and is charged 8 +
   * the nights actually priced.
   */
  max_price_quotes?: number | null;
  /**
   * Length of the stay each priced date is quoted for. Omit to use each date's own minimum stay.
   * Airbnb folds cleaning and service fees into its nightly rate, so the same night costs less per
   * night on a longer stay. 1-28.
   */
  stay_nights?: number | null;
  /**
   * Accepted for SERP API request compatibility; the path already selects the engine.
   *
   * @default "airbnb_property_availability_calendar"
   */
  engine?: string;
  /**
   * Numeric Airbnb listing id: the number in `https://www.airbnb.com/rooms/<id>`, or
   * `properties[].id` from `/v1/serp/airbnb`.
   */
  property_id: string;
  /** SERP API `start_month`: first month, 1-12. Defaults to the current month. */
  start_month?: number | null;
  /** SERP API `start_year`. Defaults to the current year. */
  start_year?: number | null;
  /**
   * SERP API `months`: 1-12, default 12.
   *
   * @default 12
   * @minimum 1
   * @maximum 12
   */
  months?: number;
  /**
   * Country/language Airbnb host. The host does not change prices; it picks the market and the
   * default currency.
   *
   * @default "airbnb.com"
   */
  airbnb_domain?: AirbnbDomain | (string & {});
  /**
   * ScraperCompany addition. Default `none` returns exactly the standard SERP API fields at the
   * base cost. `none`: availability only (one upstream request). `sample`: quote
   * `max_price_quotes` check-in dates spread evenly over the valid ones (default 12). `all`: quote
   * every valid check-in date in order, up to `max_price_quotes` (default and maximum 92). Each
   * quote is one ~0.9 KB upstream request and one credit.
   *
   * @default "none"
   */
  price_nights?: 'none' | 'sample' | 'all' | (string & {});
  /**
   * Accepted for SERP API compatibility; calendars and quotes are never persisted.
   *
   * @default false
   */
  zero_retention?: boolean;
}

/** Native priced Airbnb nightly calendar. */
export interface AirbnbCalendarRequest {
  /**
   * Airbnb-supported ISO 4217 currency for quoted prices. Omit for the domain's default; the
   * currency Airbnb actually priced in is returned on every priced day.
   */
  currency?: Currency51 | (string & {}) | null;
  /**
   * Adults aged 13+; quotes are priced for this party.
   *
   * @default 1
   * @minimum 1
   * @maximum 16
   */
  adults?: number;
  /**
   * Children aged 2-12.
   *
   * @default 0
   * @minimum 0
   * @maximum 15
   */
  children?: number;
  /**
   * Infants under 2.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  infants?: number;
  /**
   * Pets.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  pets?: number;
  /**
   * Upper bound on price quotes, 1-92. The request holds 8 + this many credits and is charged 8 +
   * the nights actually priced.
   */
  max_price_quotes?: number | null;
  /**
   * Length of the stay each priced date is quoted for. Omit to use each date's own minimum stay.
   * Airbnb folds cleaning and service fees into its nightly rate, so the same night costs less per
   * night on a longer stay. 1-28.
   */
  stay_nights?: number | null;
  /**
   * Numeric Airbnb listing id: the number in `https://www.airbnb.com/rooms/<id>`, or
   * `properties[].id` from `/v1/serp/airbnb`.
   */
  listing_id: string;
  /**
   * Country/language Airbnb host. The host does not change prices; it picks the market and the
   * default currency.
   *
   * @default "airbnb.com"
   */
  airbnb_domain?: AirbnbDomain | (string & {});
  /**
   * Calendar months to return, starting at `start_month` (default 3).
   *
   * @default 3
   * @minimum 1
   * @maximum 12
   */
  months?: number;
  /** First month, 1-12. Defaults to the current month. */
  start_month?: number | null;
  /** Year of `start_month`. Defaults to the current year. */
  start_year?: number | null;
  /**
   * `none`: availability only (one upstream request). `sample`: quote `max_price_quotes` check-in dates spread evenly over the valid ones (default 12). `all`: quote every valid check-in date in order, up to `max_price_quotes` (default and maximum 92). Each quote is one ~0.9 KB upstream request and one credit.
   *
   * @default "sample"
   */
  price_nights?: 'none' | 'sample' | 'all' | (string & {});
  /**
   * Add title, property type, rating, capacity and coordinates from one extra ~10 KB upstream
   * request. No extra credits.
   *
   * @default false
   */
  include_listing?: boolean;
}

/** The standard SERP API ``engine=airbnb`` request contract. */
export interface AirbnbSearchRequest {
  /**
   * Destination text. Required unless `bounding_box` is supplied; ignored for map bounds only when
   * the two conflict.
   */
  q?: string | null;
  /** Map bounds as `[[ne_lat,ne_lng],[sw_lat,sw_lng]]`. Takes precedence over `q`. */
  bounding_box?: string | null;
  /**
   * Country/language Airbnb host, such as `airbnb.com`, `airbnb.ca` or `fr.airbnb.ca`.
   *
   * @default "airbnb.com"
   */
  airbnb_domain?: AirbnbDomain | (string & {});
  /** Airbnb-supported ISO 4217 display currency. Omit to use the selected domain's default. */
  currency?: Currency51 | (string & {}) | null;
  /**
   * Expose tax-inclusive totals when Airbnb includes a tax line in the search price breakdown.
   *
   * @default false
   */
  include_taxes?: boolean;
  /** Exact check-in date, `YYYY-MM-DD`. Cannot be mixed with `time_period`. */
  check_in_date?: string | null;
  /** Exact departure date. Requires `check_in_date`; defaults to the next day when omitted. */
  check_out_date?: string | null;
  /**
   * Flexible date search: `weekend_trip`, `one_week` or `one_month`. Defaults to `one_week` when
   * no exact dates are supplied.
   */
  time_period?: 'one_month' | 'one_week' | 'weekend_trip' | (string & {}) | null;
  /** Adults aged 13+, from 0 through 16. Defaults to one when another guest count is set. */
  adults?: number | null;
  /** Children aged 2–12. Maximum 15. */
  children?: number | null;
  /** Infants under 2. Maximum 5. */
  infants?: number | null;
  /** Pets. Maximum 5. */
  pets?: number | null;
  /** Minimum displayed trip price. */
  price_min?: number | null;
  /** Maximum displayed trip price. */
  price_max?: number | null;
  /**
   * `any`, `room`, or `entire_home`.
   *
   * @default "any"
   */
  type_of_place?: 'any' | 'entire_home' | 'room' | (string & {});
  /** Comma-separated `house`, `guesthouse`, `apartment` and/or `hotel`. */
  property_types?: string | null;
  /** Minimum bedrooms, 0–8. */
  bedrooms?: number | null;
  /** Minimum beds, 0–8. */
  beds?: number | null;
  /** Minimum bathrooms, 0–8. */
  bathrooms?: number | null;
  /** Comma-separated SERP API amenity names, such as `guest_favorite,wifi,kitchen,instant_book`. */
  amenities?: string | null;
  /** Opaque cursor returned in `pagination.next_page_token`. */
  next_page_token?: string | null;
  /**
   * Accepted for SERP API request compatibility. This endpoint never stores raw HTML or search
   * results, regardless of the value.
   *
   * @default false
   */
  zero_retention?: boolean;
}

/**
 * A product's ratings histogram and featured reviews.
 *
 * The `/product-reviews` list requires sign-in, so this answers with the product page's own
 * reviews widget: the 5→1 histogram, the global ratings count, and the featured reviews. Rendered
 * in a real browser.
 */
export interface AmazonReviewsRequest {
  /** Product ASIN. */
  asin: string;
}

/**
 * Amazon product search over plain HTTP.
 *
 * One page (~48) of result cards. Prices follow the local point-of-sale (a Canadian exit answers
 * CAD): `price_text` is the display string verbatim with a best-effort `currency` guess — never
 * silently USD'd. Sponsored rows are labelled, not dropped.
 */
export interface AmazonSearchRequest {
  /** Search query. */
  q: string;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
  /**
   * Amazon's own `s=` sort value; omit for Amazon's default.
   *
   * - `relevanceblender`: Featured (Amazon's default ranking)
   * - `price-asc-rank`: Price: low to high
   * - `price-desc-rank`: Price: high to low
   * - `review-rank`: Avg. customer review
   * - `date-desc-rank`: Newest arrivals
   *
   * Deprecated alias: `relevanceblanks` is accepted and treated as `relevanceblender`.
   */
  sort?: 'relevanceblender' | 'price-asc-rank' | 'price-desc-rank' | 'review-rank' | 'date-desc-rank' | (string & {}) | null;
  /** Amazon's customer-rating filter (0..4.5). */
  min_rating?: number | null;
}

/**
 * One app's Apple App Store record (iTunes lookup) with the per-star rating histogram. Give
 * `app_id` or `bundle_id`.
 */
export interface AppStoreAppRequest {
  /**
   * Numeric App Store id, e.g. `324684580`: the number after `id` in an apps.apple.com URL
   * (`apps.apple.com/us/app/spotify-…/id324684580`) or `app_id` from `POST /v1/app_store/search`.
   * An `id` prefix is accepted.
   */
  app_id?: string | null;
  /** Bundle id instead of `app_id`, e.g. `com.spotify.client` (the iTunes lookup's `bundleId`). */
  bundle_id?: string | null;
  /**
   * App Store storefront, two letters (`us`, `gb`, `jp`). Price, currency and ratings are per
   * storefront.
   *
   * @default "us"
   */
  country?: Country | (string & {});
}

/**
 * One page (up to 20) of an app's written App Store reviews.
 *
 * Each review: id, title, text, stars, author, date, edited flag and the developer's response.
 * Page with `offset` (the answer's `next_offset`).
 */
export interface AppStoreReviewsRequest {
  /**
   * Numeric App Store id, e.g. `324684580`: the number after `id` in an apps.apple.com URL
   * (`apps.apple.com/us/app/spotify-…/id324684580`) or `app_id` from `POST /v1/app_store/search`.
   * An `id` prefix is accepted.
   */
  app_id: string;
  /**
   * App Store storefront, two letters (`us`, `gb`, `jp`). Price, currency and ratings are per
   * storefront.
   *
   * @default "us"
   */
  country?: Country | (string & {});
  /**
   * Apple's own review order.
   *
   * - `most_helpful`: Most helpful (the App Store page's own order)
   * - `most_recent`: Newest first
   * - `most_favorable`: Most favorable first
   * - `most_critical`: Most critical first
   *
   * @default "most_helpful"
   */
  sort?: 'most_helpful' | 'most_recent' | 'most_favorable' | 'most_critical' | (string & {});
  /**
   * Reviews to skip: 0 for the first page, then the previous answer's `next_offset` (steps of 20).
   *
   * @default 0
   * @minimum 0
   * @maximum 50000
   */
  offset?: number;
}

/** Apple App Store search via the iTunes Search API (apps only). */
export interface AppStoreSearchRequest {
  /** Search term. */
  q: string;
  /**
   * App Store storefront, two letters (`us`, `gb`, `jp`). Price, currency and ratings are per
   * storefront.
   *
   * @default "us"
   */
  country?: Country | (string & {});
  /**
   * Apps to return, 1..200 (Apple's own cap; it may answer a few fewer). One page, no offset.
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/**
 * Bing organic web search over plain HTTP.
 *
 * One page of up to 35 organic results with the click tracker decoded back to the destination URL.
 * `first` is the 1-based result to start from (11 = second page of ten); `market` is Bing's own
 * `mkt` value.
 */
export interface BingSearchRequest {
  /** Search query. */
  q: string;
  /** 1-based result to start from; 11 pages past the first ten. */
  first?: number | null;
  /**
   * Results per page (Bing serves up to 35).
   *
   * @default 10
   * @minimum 1
   * @maximum 35
   */
  count?: number;
  /**
   * Bing `mkt` (`en-US`, `fr-CA`). Defaults to `en-US`; without a market Bing would answer for the
   * server's own country.
   */
  market?: string | null;
}

/** Booking.com's own price calendar — 61 priced dates for ~5.5 KB. */
export interface BookingRequest {
  /**
   * URL slug returned by `POST /v1/ota/booking/search`. For
   * `booking.com/hotel/us/moxy-boston-downtown.html` the slug is `moxy-boston-downtown` and
   * `country` is `us`.
   */
  pagename: string;
  /**
   * The two-letter segment in the URL *before* the slug — part of the property's address on
   * Booking, not your own location.
   *
   * @default "us"
   */
  country?: Country | (string & {});
  /** Defaults to today. */
  start?: string | null;
  /**
   * Booking truncates any single response to 61 days, so larger windows are paged automatically —
   * a year is 6 calls, not 1.
   *
   * @default 61
   * @minimum 1
   * @maximum 365
   */
  days?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  rooms?: number;
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's IP country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and
   * CA visitors saw 276 for the same night - so this selects an exit in that country. The answer's
   * `point_of_sale` says whether one actually answered; without a configured exit there the price
   * is the server's own market. Omit for the previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
}

/**
 * Booking.com guest reviews from the property page's own query document.
 *
 * Ratings are 0-10. `sort` accepts the enums Booking's own UI lists.
 * `text` filters reviews by keyword — Booking counts matches upstream, so
 * a keyworded page can return fewer rows than `limit`.
 */
export interface BookingReviewsRequest {
  /** URL slug returned by `POST /v1/ota/booking/search`. */
  pagename: string;
  /**
   * Two-letter segment before the slug in that URL.
   *
   * @default "us"
   */
  country?: Country | (string & {});
  /**
   * Reviews to skip before this page.
   *
   * @default 0
   * @minimum 0
   */
  skip?: number;
  /**
   * Reviews per page (Booking caps at 25).
   *
   * @default 10
   * @minimum 1
   * @maximum 25
   */
  limit?: number;
  /**
   * One of Booking's own sort enums.
   *
   * @default "MOST_RELEVANT"
   */
  sort?: 'MOST_RELEVANT' | 'NEWEST_FIRST' | 'OLDEST_FIRST' | (string & {});
  /** Keyword filter Booking applies server-side. */
  text?: string | null;
}

/**
 * Booking.com room types and rate plans for one night.
 *
 * Prices come from the property page's room grid, enriched with room size and occupancy when
 * Booking.com provides them.
 */
export interface BookingRoomsRequest {
  /**
   * URL slug returned by `POST /v1/ota/booking/search`, e.g. `moxy-boston-downtown` from
   * `booking.com/hotel/us/moxy-boston-downtown.html`.
   */
  pagename: string;
  /**
   * Two-letter segment before the slug in that URL.
   *
   * @default "us"
   */
  country?: Country | (string & {});
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  rooms?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's IP country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and
   * CA visitors saw 276 for the same night - so this selects an exit in that country. The answer's
   * `point_of_sale` says whether one actually answered; without a configured exit there the price
   * is the server's own market. Omit for the previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
}

/**
 * Find Booking.com's country and URL slug from a hotel name.
 *
 * Read `recommended_match`, not `matches[0]`. It is null when the provider returned only weak or
 * ambiguous candidates.
 */
export interface BookingSearchRequest {
  /** Hotel name as a guest would search for it. */
  name: string;
  /**
   * Strongly recommended for common hotel names. It is sent to Booking.com with the name so
   * results come from the intended city.
   */
  city?: string;
  /**
   * Maximum candidates to return, best match first.
   *
   * @default 5
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
}

/** One property in an asynchronous calendar batch. */
export interface CalendarJobItem {
  /**
   * Google property token. Get one from `POST /v1/search` — it is the `token` on each match. Looks
   * like `ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ`.
   */
  token: string;
  /**
   * Market/country, e.g. `US`, `MX`, `AU`, `GB`. Sets `gl` and the default tax basis. Omit to
   * derive it from `currency`.
   */
  market?: Market52 | (string & {}) | null;
  /** Two-letter `gl` override. Normally set by `market`. */
  country?: Country | (string & {}) | null;
  /** ISO currency for the returned prices. */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Nights to price, starting at `start`. Max 330.
   *
   * @default 90
   * @minimum 1
   * @maximum 330
   */
  days?: number;
  /** First stay date. Defaults to tomorrow. */
  start?: string | null;
  /**
   * Occupancy: number of adults, 1-8. Children are not supported by the Google calendar.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Length of stay per quote. Nightly price genuinely moves with LOS.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  los?: number;
  /** Overrides the market default; pass the property's own setting */
  rates_include_tax?: boolean | null;
  /**
   * Hostels are priced per bed rather than per room, so occupancy changes the rate differently.
   * Set this and the per-person maths is applied.
   *
   * @default false
   */
  is_hostel?: boolean;
  /**
   * Re-ask for any night that will not price as a single night. Google returns a two-night-minimum
   * night identically to a sold-out one — empty, with no reason and no min-stay field — so without
   * this, weekends silently vanish. On a beach market in August that was every Friday and Saturday
   * on half the comp set. Filled rows carry `min_length_of_stay` and a per-night rate derived from
   * the longer stay. Costs one extra call per probe level, not per date.
   *
   * @default true
   */
  probe_min_stay?: boolean;
  /**
   * What the nightly figure should mean.
   *
   * **`cheapest` (default)** is the fast calendar path: one small request for the whole horizon. It returns Google's lowest bookable rate, including aggregators. The base/fees/taxes/total split and SERP-compatible `rate_before_taxes_with_fees` remain populated.
   *
   * **`mainstream`** also returns `rate_mainstream_total` / `rate_mainstream_base` / `mainstream_source` / `aggregator_discount` — the cheapest rate on Booking, Expedia, Hotels.com, Priceline, Tripadvisor or Agoda, which is what a comp-set audit means by 'the OTA rate'. `rate_total` is left untouched, so both bases are available. This is intentionally expensive: it samples multi-megabyte offers pages and, when an aggregator sets the floor, re-prices each date. Measured on a 14-day request it took about 8s versus 0.4s for `cheapest`; use it selectively. `basis_applied` reports which path ran.
   *
   * @default "cheapest"
   */
  basis?: 'cheapest' | 'mainstream' | (string & {});
  /**
   * Spot-check this many nights against the per-OTA offers page and return a `source_check` block.
   * The Google calendar gives one price per night and never says which source it came from —
   * usually a mainstream OTA, but where a discounter undercuts them it reports the discounter.
   * Measured on four properties: three matched the cheapest mainstream OTA to the cent, the
   * fourth's figure was Super.com's at 15% under. Costs one ~3 MB offers fetch per sampled night,
   * so it is a sample, not every date.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  verify_sources?: number;
  /** Optional customer label returned with this item. */
  label?: string | null;
}

/** A durable, asynchronously executed batch of calendar requests. */
export interface CalendarJobRequest {
  /**
   * One to 50 Google calendar requests. Each item keeps its own market, currency, horizon,
   * occupancy and price basis.
   */
  items: CalendarJobItem[];
  /**
   * Queue priority from 0 (lowest) to 9 (highest). FIFO is preserved among jobs with the same
   * priority.
   *
   * @default 5
   * @minimum 0
   * @maximum 9
   */
  priority?: number;
  /**
   * Optional public HTTPS endpoint. ScraperCompany POSTs a signed `job.completed` event to it
   * after the batch finishes. If webhook delivery is not enabled for the service, a submission
   * with `callback_url` is rejected with 503.
   */
  callback_url?: string | null;
}

/**
 * A forward horizon of nightly rates for one property.
 *
 * The cheapest call here by a wide margin: one request returns the whole window in ~30 KB, so a
 * 90-night sweep costs one request, not 90.
 */
export interface CalendarRequest {
  /**
   * Google property token. Get one from `POST /v1/search` — it is the `token` on each match. Looks
   * like `ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ`.
   */
  token: string;
  /**
   * Market/country, e.g. `US`, `MX`, `AU`, `GB`. Sets `gl` and the default tax basis. Omit to
   * derive it from `currency`.
   */
  market?: Market52 | (string & {}) | null;
  /** Two-letter `gl` override. Normally set by `market`. */
  country?: Country | (string & {}) | null;
  /** ISO currency for the returned prices. */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Nights to price, starting at `start`. Max 330.
   *
   * @default 90
   * @minimum 1
   * @maximum 330
   */
  days?: number;
  /** First stay date. Defaults to tomorrow. */
  start?: string | null;
  /**
   * Occupancy: number of adults, 1-8. Children are not supported by the Google calendar.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Length of stay per quote. Nightly price genuinely moves with LOS.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  los?: number;
  /** Overrides the market default; pass the property's own setting */
  rates_include_tax?: boolean | null;
  /**
   * Hostels are priced per bed rather than per room, so occupancy changes the rate differently.
   * Set this and the per-person maths is applied.
   *
   * @default false
   */
  is_hostel?: boolean;
  /**
   * Re-ask for any night that will not price as a single night. Google returns a two-night-minimum
   * night identically to a sold-out one — empty, with no reason and no min-stay field — so without
   * this, weekends silently vanish. On a beach market in August that was every Friday and Saturday
   * on half the comp set. Filled rows carry `min_length_of_stay` and a per-night rate derived from
   * the longer stay. Costs one extra call per probe level, not per date.
   *
   * @default true
   */
  probe_min_stay?: boolean;
  /**
   * What the nightly figure should mean.
   *
   * **`cheapest` (default)** is the fast calendar path: one small request for the whole horizon. It returns Google's lowest bookable rate, including aggregators. The base/fees/taxes/total split and SERP-compatible `rate_before_taxes_with_fees` remain populated.
   *
   * **`mainstream`** also returns `rate_mainstream_total` / `rate_mainstream_base` / `mainstream_source` / `aggregator_discount` — the cheapest rate on Booking, Expedia, Hotels.com, Priceline, Tripadvisor or Agoda, which is what a comp-set audit means by 'the OTA rate'. `rate_total` is left untouched, so both bases are available. This is intentionally expensive: it samples multi-megabyte offers pages and, when an aggregator sets the floor, re-prices each date. Measured on a 14-day request it took about 8s versus 0.4s for `cheapest`; use it selectively. `basis_applied` reports which path ran.
   *
   * @default "cheapest"
   */
  basis?: 'cheapest' | 'mainstream' | (string & {});
  /**
   * Spot-check this many nights against the per-OTA offers page and return a `source_check` block.
   * The Google calendar gives one price per night and never says which source it came from —
   * usually a mainstream OTA, but where a discounter undercuts them it reports the discounter.
   * Measured on four properties: three matched the cheapest mainstream OTA to the cent, the
   * fourth's figure was Super.com's at 15% under. Costs one ~3 MB offers fetch per sampled night,
   * so it is a sample, not every date.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  verify_sources?: number;
}

/**
 * Which applicant-tracking system and board a careers page uses.
 *
 * No jobs are fetched: the URL is parsed, and only when it is not already a job-board URL is the
 * page (and at most two linked careers pages) read, then, if they name no board, the same-named
 * board on Greenhouse or Ashby checked for the same owner.
 */
export interface CareersDetectRequest {
  /**
   * The company's careers page or its job-board URL. Paste `https://www.figma.com/careers/` or
   * `https://boards.greenhouse.io/figma` alike: the API finds the applicant-tracking system
   * (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday, Recruitee, Personio) and the
   * board internally; there is no ATS selector.
   */
  url: string;
}

/**
 * Every open job behind a company's careers page.
 *
 * The API detects which applicant-tracking system the page uses and reads that ATS's own public
 * job-board API, so the answer is the company's complete list of openings, normalized. Filters
 * apply to what the ATS returned; `total` is the ATS's count before filters.
 */
export interface CareersJobsRequest {
  /**
   * The company's careers page or its job-board URL. Paste `https://www.figma.com/careers/` or
   * `https://boards.greenhouse.io/figma` alike: the API finds the applicant-tracking system
   * (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday, Recruitee, Personio) and the
   * board internally; there is no ATS selector.
   */
  url: string;
  /** Keep jobs whose title contains this text (case-insensitive). */
  q?: string | null;
  /** Keep jobs with a location containing this text (case-insensitive), e.g. `London` or `Remote`. */
  location?: string | null;
  /** Keep jobs whose department or team contains this text (case-insensitive). */
  department?: string | null;
  /**
   * Keep only jobs the ATS itself labels remote (`workplace_type: remote`).
   *
   * @default false
   */
  remote_only?: boolean;
  /**
   * Add each job's `description_text` (the posting as readable text). Off by default: descriptions
   * are most of the payload. On SmartRecruiters and Workday it costs one upstream request per job,
   * at most 100 per call.
   *
   * @default false
   */
  include_description?: boolean;
  /**
   * Most jobs to return (1-1000). The ATS is paged internally up to a bounded number of requests;
   * `truncated` says when more matched.
   *
   * @default 100
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
}

/**
 * One night across every source an identifier is supplied for.
 *
 * Identifiers differ per site and there is no shared key, so each is named explicitly rather than
 * pretending one id resolves everywhere.
 *
 * **The three ids are unrelated strings and nothing here can check they name
 * the same hotel.** Pass a Booking slug for one property and an Agoda id for
 * another and you get a confident, meaningless spread. `comparison.identifiers`
 * echoes back what was used so the mistake is visible in the answer.
 *
 * Leave any identifier out to skip that source. Fail-soft per source: a
 * blocked OTA comes back as a row with a status, not a lost result.
 * `comparison.comparable` is false when fewer than two prices return, the
 * sources return different currencies, or they price on different bases
 * (`mixed_price_basis`: a before-tax display price is not a parity gap
 * against a tax-inclusive total); those minima and spreads are suppressed
 * and `by_price_basis` ranks like with like. Hotels.com and Expedia are
 * compared as their labelled stay total per night.
 */
export interface CompareRequest {
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /** Booking slug. Omit to skip Booking entirely. */
  booking_pagename?: string | null;
  /**
   * Two-letter segment before the slug in the Booking URL.
   *
   * @default "us"
   */
  booking_country?: Country | (string & {});
  /** Hotels.com numeric id. Omit to skip Hotels.com. */
  hotels_property_id?: string | null;
  /**
   * Hotels.com point-of-sale; also picks its currency.
   *
   * @default "US"
   */
  hotels_market?: 'AU' | 'CA' | 'DE' | 'EU' | 'FR' | 'GB' | 'IE' | 'IT' | 'NL' | 'NZ' | 'US' | (string & {});
  /** Agoda numeric id. Omit to skip Agoda. */
  agoda_property_id?: string | null;
  /** Expedia numeric id from `POST /v1/ota/expedia/search`. Omit to skip Expedia. */
  expedia_property_id?: string | null;
  /**
   * Expedia point-of-sale; also picks its currency.
   *
   * @default "US"
   */
  expedia_market?: 'CA' | 'US' | (string & {});
  /**
   * Re-ask a sold-out Agoda stay at 2..7 nights to tell a minimum-stay restriction from a sell-out
   * (Agoda reports both as sold out). Up to six extra Agoda calls per sold-out row, so off by
   * default here; `POST /v1/ota/agoda` probes by default.
   *
   * @default false
   */
  agoda_probe_min_stay?: boolean;
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's IP country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and
   * CA visitors saw 276 for the same night - so this selects an exit in that country. The answer's
   * `point_of_sale` says whether one actually answered; without a configured exit there the price
   * is the server's own market. Omit for the previous behaviour. In a comparison it applies to
   * Booking and Agoda, and becomes `hotels_market`/`expedia_market` when those are not given and
   * the source sells that point-of-sale.
   */
  country_market?: CountryMarket | (string & {}) | null;
}

/** One page of Domain.com.au listings (browser-rendered). */
export interface DomainSearchRequest {
  /** Domain suburb slug, e.g. sydney-nsw-2000. */
  location: string;
  /**
   * sale or rent.
   *
   * @default "sale"
   */
  mode?: string;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 200
   */
  page?: number;
}

/**
 * Expedia rooms, rate plans and headline price for one stay window.
 *
 * One request. Each offer carries the upstream stay total (taxes and fees included, as Expedia
 * labels it), the nightly price before taxes, and the combined taxes and fees derived from the
 * two.
 */
export interface ExpediaRequest {
  /**
   * Numeric id returned by `POST /v1/ota/expedia/search`. For
   * `expedia.com/Chicago-Hotels-Hilton-Chicago.h12570.Hotel-Information` it is `12570`. Not always
   * the Hotels.com id: older properties differ between brands.
   */
  property_id: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 28
   */
  nights?: number;
  /**
   * Adults in the room.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Expedia point-of-sale, which is how currency is selected - there is no currency field. `US`
   * prices in USD on www.expedia.com, `CA` in CAD on www.expedia.ca. The display basis differs by
   * market (the US room card leads with the stay total, CA with the nightly price), so compare
   * within one market.
   *
   * @default "US"
   */
  market?: 'CA' | 'US' | (string & {});
  /**
   * Return every room type and rate plan (~50-250 KB upstream). False returns the headline price
   * only (~6 KB). Same credit cost.
   *
   * @default true
   */
  rooms?: boolean;
  /**
   * StayAPI-style alias for `market` (the point-of-sale). Give one or the other; both must agree
   * if both are given.
   */
  country_market?: 'CA' | 'US' | (string & {}) | null;
  /**
   * When the source answers `availability: min_stay`, price that minimum stay once more and return
   * it as `property.min_stay_quote` (its own dates, nights and provenance). The stay you asked for
   * is never replaced. One extra upstream call, only when a minimum stay applies.
   *
   * @default false
   */
  retry_min_stay?: boolean;
}

/**
 * Expedia guest reviews for one property.
 *
 * One registered query, without a browser. Ratings are 0-10, parsed from the upstream score label;
 * the "Verified review" disclaimer and "Liked: …" themes ride in `labels`, exactly as Expedia
 * publishes them.
 */
export interface ExpediaReviewsRequest {
  /** Numeric id returned by `POST /v1/ota/expedia/search`. */
  property_id: string;
  /**
   * Reviews per page.
   *
   * @default 10
   * @minimum 1
   * @maximum 25
   */
  size?: number;
  /**
   * Row to start from; page by `start_index += size`.
   *
   * @default 0
   * @minimum 0
   */
  start_index?: number;
  /**
   * Point-of-sale; also selects the currency.
   *
   * @default "US"
   */
  market?: 'CA' | 'US' | (string & {});
}

/**
 * Find Expedia's numeric property id from a hotel name.
 *
 * Read `recommended_match`, not `matches[0]`. It is null when the provider returned only weak or
 * ambiguous candidates.
 */
export interface ExpediaSearchRequest {
  /** Hotel name as a guest would search for it. */
  name: string;
  /**
   * Strongly recommended. Sent with the name to Expedia's typeahead and used to rank same-brand
   * hotels in other cities lower.
   */
  city?: string;
  /**
   * Expedia point-of-sale, which is how currency is selected - there is no currency field. `US`
   * prices in USD on www.expedia.com, `CA` in CAD on www.expedia.ca. The display basis differs by
   * market (the US room card leads with the stay total, CA with the nightly price), so compare
   * within one market.
   *
   * @default "US"
   */
  market?: 'CA' | 'US' | (string & {});
  /**
   * Maximum hotel candidates to return, best match first.
   *
   * @default 5
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
}

/**
 * Sellers of a complete itinerary: airline direct and OTAs, with prices, fare names and
 * click-through links (SerpApi `booking_options`).
 */
export interface FlightsBookingRequest {
  /** `booking_token` of a complete itinerary: a one-way result of `/v1/serp/google_flights`, or a return/last-leg result of `/v1/serp/google_flights_return`. */
  booking_token: string;
}

/**
 * Google Flights calendar/date-grid pricing.
 *
 * Returns cheapest prices across a date range, similar to the standard SERP API
 * google_flights_calendar. Useful for flexible-date price comparison.
 */
export interface FlightsCalendarRequest {
  /** IATA departure airport code. */
  departure: string;
  /** IATA arrival airport code. */
  arrival: string;
  /** Target outbound date (center of date range). */
  departure_date: string;
  /** Target return date for round-trip. Omit for one-way. */
  return_date?: string | null;
  /**
   * Number of passengers.
   *
   * @default 1
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Language code.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Market/country code.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Days before/after target date to include in grid.
   *
   * @default 7
   * @minimum 1
   * @maximum 30
   */
  date_window_days?: number;
}

/** One leg of a multi-city trip. */
export interface FlightsLegSpec {
  /**
   * IATA airport code (`JFK`), IATA city code (`NYC`, `LON`, `PAR`: every airport of the city), a
   * Google city id from `/v1/serp/google_flights_location_search` (`/m/02_286`), or up to 7 of
   * these comma-separated (`JFK,EWR`).
   */
  departure: string;
  /**
   * IATA airport code (`JFK`), IATA city code (`NYC`, `LON`, `PAR`: every airport of the city), a
   * Google city id from `/v1/serp/google_flights_location_search` (`/m/02_286`), or up to 7 of
   * these comma-separated (`JFK,EWR`).
   */
  arrival: string;
  /** Departure date of this leg, `YYYY-MM-DD`. */
  date: string;
  /**
   * Hour window `from,to` for departure, optionally followed by `from,to` for arrival (0-23;
   * `8,12` = leaves 08:00-12:59). SerpApi's format.
   */
  times?: string | null;
}

/** Resolve a city or airport name to IATA codes and Google city ids. */
export interface FlightsLocationSearchRequest {
  /** City, airport or region name, or a code (`paris`, `Heathrow`, `NYC`). */
  q: string;
  /**
   * Language of the returned names.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Market/country code (two letters).
   *
   * @default "us"
   */
  gl?: Country | (string & {});
}

/**
 * Options for the next leg after the one a `departure_token` chose.
 *
 * For a round trip these are the return flights (priced for the whole trip, each with a
 * `booking_token`); for multi-city, the next leg.
 */
export interface FlightsReturnRequest {
  /** `departure_token` of an itinerary from `/v1/serp/google_flights` (or of a previous `/v1/serp/google_flights_return` leg of a multi-city trip). It carries the search, so nothing else is needed. */
  departure_token: string;
}

/**
 * Google Flights search: every itinerary Google offers, with segments.
 *
 * One-way when `return_date` is omitted; round trip when it is given (the
 * response lists outbound options priced for the whole trip, each with a
 * `departure_token` for `/v1/serp/google_flights_return`); multi-city when
 * `multi_city` lists the legs after the first. Complete itineraries carry a
 * `booking_token` for `/v1/serp/google_flights_booking`.
 */
export interface FlightsSearchRequest {
  /**
   * IATA airport code (`JFK`) or IATA city code (`NYC`, `LON`, `PAR`, `TYO`...: every airport of
   * that city). For several airports or a Google city id use `departure_id`.
   */
  departure: string;
  /**
   * IATA airport code (`JFK`) or IATA city code (`NYC`, `LON`, `PAR`, `TYO`...: every airport of
   * that city). For several airports or a Google city id use `arrival_id`.
   */
  arrival: string;
  /** Outbound flight date, `YYYY-MM-DD`. */
  departure_date: string;
  /** Return flight date for round-trip. Omit for one-way. */
  return_date?: string | null;
  /**
   * SerpApi's `departure_id`: overrides `departure` with comma-separated IATA airport/city codes
   * and/or Google city ids (`/m/02_286`), up to 7. `departure` is then only the label echoed back.
   */
  departure_id?: string | null;
  /**
   * SerpApi's `arrival_id`: overrides `arrival` the same way, e.g. a city id from
   * `/v1/serp/google_flights_location_search`.
   */
  arrival_id?: string | null;
  /**
   * Makes the trip multi-city: the legs after the first (`departure` -> `arrival` on
   * `departure_date`), 1-4 of them, in date order. The response lists options for the first leg;
   * follow `departure_token` for each next leg. Not combinable with `return_date`.
   */
  multi_city?: FlightsLegSpec[] | null;
  /**
   * Number of adult passengers (12+ years old).
   *
   * @default 1
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /**
   * Number of children (2-11 years old).
   *
   * @default 0
   * @minimum 0
   * @maximum 8
   */
  children?: number;
  /**
   * Number of infants with seat (under 2 years old).
   *
   * @default 0
   * @minimum 0
   * @maximum 4
   */
  infants_in_seat?: number;
  /**
   * Number of lap infants (under 2 years old); at most one per adult.
   *
   * @default 0
   * @minimum 0
   * @maximum 4
   */
  infants_on_lap?: number;
  /**
   * Cabin class: economy, premium_economy, business, first.
   *
   * @default "economy"
   */
  cabin_class?: 'business' | 'economy' | 'first' | 'premium_economy' | (string & {});
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Language code for results.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Market/country code (two letters).
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Maximum stops filter: 0=nonstop only, 1=max 1 stop, 2=max 2 stops. Omit for any number of
   * stops.
   */
  stops?: number | null;
  /**
   * Comma-separated IATA airline codes and/or alliances (`STAR_ALLIANCE`, `SKYTEAM`, `ONEWORLD`)
   * to keep, e.g. `AC,UA`. Cannot be combined with `exclude_airlines`.
   */
  include_airlines?: string | null;
  /**
   * Comma-separated airline codes to drop. Google's rule: an itinerary also sold under a codeshare
   * partner that is not excluded is kept.
   */
  exclude_airlines?: string | null;
  /** Only itineraries at or below this price, in `currency`. */
  max_price?: number | null;
  /** Maximum door-to-door travel time per leg, minutes. */
  max_duration?: number | null;
  /**
   * Hour window `from,to` for departure, optionally followed by `from,to` for arrival (0-23;
   * `8,12` = leaves 08:00-12:59). SerpApi's format. First leg.
   */
  outbound_times?: string | null;
  /**
   * Hour window `from,to` for departure, optionally followed by `from,to` for arrival (0-23;
   * `8,12` = leaves 08:00-12:59). SerpApi's format. Return leg; needs `return_date`.
   */
  return_times?: string | null;
  /**
   * Carry-on bags per passenger to include in the price (Google adds the airline's bag fees).
   *
   * @default 0
   * @minimum 0
   * @maximum 1
   */
  carry_on_bags?: number;
  /**
   * Checked bags per passenger to include in the price.
   *
   * @default 0
   * @minimum 0
   * @maximum 2
   */
  checked_bags?: number;
  /**
   * Hide basic-economy fares (Google's "Economy (exclude Basic)"; offered on US routes).
   *
   * @default false
   */
  exclude_basic_economy?: boolean;
  /**
   * Only flights with lower-than-typical emissions.
   *
   * @default false
   */
  less_emissions?: boolean;
  /** Layover length window `min,max` in minutes, e.g. `60,240`. */
  layover_duration?: string | null;
  /** Only connect through these airports (comma-separated IATA codes). */
  connecting_airports?: string | null;
  /** Never connect through these airports. */
  exclude_connecting_airports?: string | null;
  /**
   * Result order (SerpApi `sort_by` 1-6 in the same order): top_flights, price, departure_time,
   * arrival_time, duration, emissions. With anything but top_flights Google returns no separate
   * best group.
   *
   * @default "top_flights"
   */
  sort_by?: 'arrival_time' | 'departure_time' | 'duration' | 'emissions' | 'price' | 'top_flights' | (string & {});
}

/** One page of G2 reviews for a product slug. */
export interface G2ReviewsRequest {
  /** G2 product slug from its URL. */
  product: string;
  /**
   * Review page.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
}

/**
 * Google Autocomplete: the suggestions the search box offers for a partial query.
 *
 * One plain-HTTP call to Google's suggest endpoint (~1 KB, well under a
 * second). Parameter and response names follow the standard SERP API `google_autocomplete` engine. `client` picks the wire: `chrome`
 * (default) adds Google's suggestion type and relevance score;
 * `gws-wiz`/`psy-ab` (the google.com search box) add entity titles,
 * descriptions and thumbnails; `youtube` reads YouTube's search box.
 */
export interface GoogleAutocompleteRequest {
  /** The partial query to complete. */
  q: string;
  /**
   * Which Google suggest client to impersonate: `chrome` (type + relevance), `firefox`, `safari`,
   * `toolbar`, `psy-ab`/`gws-wiz` (entity title, description, thumbnail), or `youtube`.
   *
   * @default "chrome"
   */
  client?: 'chrome' | 'firefox' | 'gws-wiz' | 'psy-ab' | 'safari' | 'toolbar' | 'youtube' | (string & {});
  /**
   * Cursor position inside `q` (0 = start). Google completes the word at the cursor; omitted means
   * the end of `q`.
   */
  cp?: number | null;
  /**
   * Country market (Google `gl`): results are localized to this country.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Interface language (Google `hl`).
   *
   * @default "en"
   */
  hl?: string;
}

/**
 * One Google Hotels property's details record, by token.
 *
 * This is the address-bearing render: the search card omits the mailing
 * address, the pinned property answers with it. Use it to confirm a
 * `POST /v1/hotels/search` result is the property you meant.
 */
export interface GoogleHotelsPropertyRequest {
  /** Token returned by `POST /v1/hotels/search`. */
  property_token: string;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Country for the request.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language for the request.
   *
   * @default "en"
   */
  hl?: string;
}

/**
 * Find Google Hotels properties by name and place, with addresses.
 *
 * Runs the destination search for `q` (name plus city, region or country —
 * `gl` biases the market), then fetches each candidate's details record to
 * attach the mailing address. Returns the top `limit` properties with
 * their `property_token`, ready for `/v1/calendar`, `/v1/offers` and
 * `/v1/hotels/reviews`.
 */
export interface GoogleHotelsResolveRequest {
  /** Hotel name plus city, region or country. */
  q: string;
  /**
   * Country market for the search.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language for the search.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * How many candidates to resolve with addresses (1-3).
   *
   * @default 3
   * @minimum 1
   * @maximum 3
   */
  limit?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
}

/**
 * Google Hotels guest reviews for one property.
 *
 * `property_token` is the `Ch…` token `POST /v1/hotels/search` returns.
 * Google mixes its own reviews with Tripadvisor's, Priceline's and others;
 * each row names its `provider`, and ratings follow that provider's scale
 * (5 for Google/Tripadvisor, 10 for Priceline). Dates are the relative
 * strings Google shows ("a month ago") — Google publishes no absolute
 * dates here. Ten reviews per page; `pages` follows the continuation
 * token up to ten pages in one call.
 */
export interface GoogleHotelsReviewsRequest {
  /** Token returned by `POST /v1/hotels/search` or `POST /v1/hotels/property`. */
  property_token: string;
  /**
   * How many 10-review pages to follow.
   *
   * @default 1
   * @minimum 1
   * @maximum 10
   */
  pages?: number;
  /** Continuation token from a previous answer's `next_page_token`. */
  page_token?: string | null;
  /**
   * Country for the request.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language for the request.
   *
   * @default "en"
   */
  hl?: string;
}

/**
 * Search a destination on Google Hotels (native field names).
 *
 * One request is one page of about 20 properties. Page on with
 * `page_token`; every page costs the same.
 */
export interface GoogleHotelsSearchRequest {
  /**
   * Destination query exactly as a traveller would type it into Google Hotels, e.g. `hotels in
   * Montreal`, `Paris`, `hotels near JFK`. Google resolves it to a place; the response reports
   * which in `search_information.location`.
   */
  q: string;
  /**
   * Adults in the room. Encoded as one guest entry each, the way Google's own control sends them.
   *
   * @default 2
   * @minimum 1
   * @maximum 10
   */
  adults?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Two-letter Google country (market). Sets the market; the currency is requested separately.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Interface language. Display strings follow it; hotel amenity names are always English.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Result order, as Google's Sort by control.
   *
   * @default "relevance"
   */
  sort_by?: 'highest_rating' | 'lowest_price' | 'most_reviewed' | 'relevance' | (string & {});
  /** Minimum nightly price in `currency`. */
  price_min?: number | null;
  /** Maximum nightly price in `currency`. */
  price_max?: number | null;
  /**
   * Only properties Google lists with free cancellation.
   *
   * @default false
   */
  free_cancellation?: boolean;
  /**
   * Only properties with a special offer.
   *
   * @default false
   */
  special_offers?: boolean;
  /**
   * Only eco-certified properties.
   *
   * @default false
   */
  eco_certified?: boolean;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date, after `check_in`; at most 30 nights. */
  check_out: string;
  /**
   * One age (0-17) per child. Google prices on each age; the response is rejected if Google priced
   * a different party.
   *
   * @default []
   */
  children_ages?: number[];
  /**
   * Opaque cursor from `pagination.next_page_token` of the previous page. Resend the same query,
   * stay, occupancy and filters with it, exactly as with SERP API.
   */
  page_token?: string | null;
  /** Minimum guest rating: 3.5, 4.0 or 4.5. */
  min_rating?: 3.5 | 4.0 | 4.5 | (string & {}) | null;
  /**
   * Star classes to include, 2-5.
   *
   * @default []
   */
  hotel_class?: number[];
  /**
   * Amenity filter ids: 1 Free parking, 3 Parking, 4 Indoor pool, 5 Outdoor pool, 6 Pool, 7
   * Fitness center, 8 Restaurant, 9 Free breakfast, 10 Spa, 11 Beach access, 12 Child-friendly, 15
   * Bar, 19 Pet-friendly, 22 Room service, 35 Free Wi-Fi, 40 Air-conditioned, 52 All-inclusive
   * available, 53 Wheelchair accessible, 61 EV charger.
   *
   * @default []
   */
  amenities?: number[];
  /**
   * Property-type filter ids: 12 Beach hotels, 13 Boutique hotels, 14 Hostels, 15 Inns, 16 Motels,
   * 17 Resorts, 18 Spa hotels, 19 Bed and breakfasts, 20 Other, 21 Apartment hotels, 22 Minshuku,
   * 23 Japanese-style business hotels, 24 Ryokan.
   *
   * @default []
   */
  property_types?: number[];
}

/**
 * Google Images: one page (up to 100) of image results.
 *
 * Rendered in a real browser (Google serves a JS shell to plain HTTP), seconds per call. Parameter
 * and response names follow the standard SERP API `google_images` engine: each image carries
 * `title`, `source` (`name`, `link` of the page), `original` (`link`, `width`, `height`) and the
 * `thumbnail`. Filters map to Google's own `tbs` codes.
 */
export interface GoogleImagesRequest {
  /**
   * Country market (Google `gl`): results are localized to this country.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Interface language (Google `hl`).
   *
   * @default "en"
   */
  hl?: string;
  /**
   * City-level geo-targeting: a Google canonical place name such as `Austin,Texas,United States`
   * (The standard SERP API `location`). Encoded into Google's `uule` (`w+` form). Set `gl` to the
   * place's country. Cannot be combined with `uule`.
   */
  location?: string | null;
  /**
   * Raw Google `uule` passthrough (`w+...` canonical-name or `a+...` coordinate form), for callers
   * that already encode their own. A `w ` whose `+` was decoded to a space is accepted. Cannot be
   * combined with `location`.
   */
  uule?: string | null;
  /** Image search query (operators such as `site:` work). */
  q: string;
  /**
   * Result page, 100 images per page. Later pages scroll the same render, so each costs more time.
   *
   * @default 1
   * @minimum 1
   * @maximum 5
   */
  page?: number;
  /**
   * SafeSearch: `active` filters explicit results, `blur` (Google's default) blurs them, `off`
   * shows them.
   */
  safe?: 'active' | 'blur' | 'off' | (string & {}) | null;
  /** Image size (Google `tbs=isz:*`). */
  size?: 'large' | 'medium' | 'icon' | (string & {}) | null;
  /** Dominant color or `black_and_white` / `transparent` (Google `tbs=ic:*`). */
  color?: Color | (string & {}) | null;
  /** Image type (Google `tbs=itp:*`). */
  image_type?: 'clipart' | 'line_drawing' | 'gif' | 'face' | 'photo' | (string & {}) | null;
  /** Only results from the last hour/day/week/month/year (Google `tbs=qdr:*`). */
  time_period?: 'last_hour' | 'last_day' | 'last_week' | 'last_month' | 'last_year' | (string & {}) | null;
  /** License filter (Google `tbs=sur:cl|ol`). */
  usage_rights?: 'creative_commons_licenses' | 'commercial_or_other_licenses' | (string & {}) | null;
  /** Aspect ratio (Google `tbs=iar:*`). */
  aspect_ratio?: 'square' | 'tall' | 'wide' | 'panoramic' | (string & {}) | null;
}

/**
 * Google Jobs listings for a query.
 *
 * Google serves a JavaScript shell to plain HTTP, so this renders the jobs panel in a real browser
 * (seconds per call). Each card carries the title, company, location, the upstream publisher
 * (`via`), the relative posting age, the employment type, and the apply links (Google redirects,
 * with their sources).
 */
export interface GoogleJobsRequest {
  /** Jobs query. */
  q: string;
  /**
   * Country market.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language.
   *
   * @default "en"
   */
  hl?: string;
}

/**
 * Google News search or section headlines, via Google's own RSS feed.
 *
 * Pass `q` to search, or `topic` for a section feed — not both. `when` appends Google's `when:`
 * operator (`1h`, `1d`, `7d`, `1y`), the feed's only freshness control. One page returns up to 100
 * stories.
 */
export interface GoogleNewsRequest {
  /** Search query. Omit to read `topic` (or top stories). */
  q?: string | null;
  /** Section feed: one of Google's reader sections. */
  topic?: 'business' | 'entertainment' | 'health' | 'nation' | 'science' | 'sports' | 'technology' | 'top_stories' | 'world' | (string & {}) | null;
  /** Freshness window appended to `q` (`1h`, `1d`, `7d`, `1y`). */
  when?: string | null;
  /**
   * Country market.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language.
   *
   * @default "en"
   */
  hl?: string;
  /** Explicit edition override (`CA:fr`, `GB:en`); built from `gl`/`hl` when omitted. */
  ceid?: string | null;
}

/**
 * One app's Google Play listing, without a browser.
 *
 * Title, developer, rating with per-star histogram, installs, price, ads/in-app purchases, content
 * rating, genre, dates, version, description, media and data-safety highlights.
 */
export interface GooglePlayAppRequest {
  /**
   * Android package name, e.g. `com.spotify.music`: the `id=` value of a Play Store URL
   * (`play.google.com/store/apps/details?id=…`) or `app_id` from `POST /v1/google_play/search`.
   */
  app_id: string;
  /**
   * Language of the listing text (Play's `hl`), e.g. `en`, `fr`.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Storefront country (Play's `gl`): sets the price currency and the country's rating histogram.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
}

/**
 * One page of an app's Google Play reviews, without a browser.
 *
 * Each review: id, author, stars, text, date, thumbs-up count, app version and the developer's
 * reply. Page with `next_page_token`.
 */
export interface GooglePlayReviewsRequest {
  /**
   * Android package name, e.g. `com.spotify.music`: the `id=` value of a Play Store URL
   * (`play.google.com/store/apps/details?id=…`) or `app_id` from `POST /v1/google_play/search`.
   */
  app_id: string;
  /**
   * Play's own review order.
   *
   * - `most_relevant`: Most relevant (Play's default order)
   * - `newest`: Newest first
   * - `rating`: Play's rating order (measured: 5-star reviews first)
   *
   * @default "most_relevant"
   */
  sort?: 'most_relevant' | 'newest' | 'rating' | (string & {});
  /** Only reviews with this many stars (Play's own star filter). Omit for all. */
  rating?: number | null;
  /**
   * Reviews per page, 1..200. One page is one billed call whatever its size.
   *
   * @default 40
   * @minimum 1
   * @maximum 200
   */
  count?: number;
  /** `next_page_token` from the previous page of the same app_id, sort and rating. Omit for the first page. */
  page_token?: string | null;
  /**
   * Language of the listing text (Play's `hl`), e.g. `en`, `fr`.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Storefront country (Play's `gl`): sets the price currency and the country's rating histogram.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
}

/** Google Play app search, without a browser: one page of up to ~30 apps. */
export interface GooglePlaySearchRequest {
  /** Search query, as typed in the Play Store. */
  q: string;
  /**
   * Language of the listing text (Play's `hl`), e.g. `en`, `fr`.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Storefront country (Play's `gl`): sets the price currency and the country's rating histogram.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
}

/**
 * Google web search: organic results, People Also Ask, AI overview.
 *
 * Google serves a JavaScript shell to plain HTTP, so this renders the page
 * in a real browser (seconds, not milliseconds). `link` values are
 * Google's `/goto` redirects unless `resolve=true`, which follows each
 * redirect (one request per result) and returns the destination.
 * `location` (or a raw `uule`) localizes results to a city.
 */
export interface GoogleSearchRequest {
  /**
   * Country market (Google `gl`): results are localized to this country.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Interface language (Google `hl`).
   *
   * @default "en"
   */
  hl?: string;
  /**
   * City-level geo-targeting: a Google canonical place name such as `Austin,Texas,United States`
   * (The standard SERP API `location`). Encoded into Google's `uule` (`w+` form). Set `gl` to the
   * place's country. Cannot be combined with `uule`.
   */
  location?: string | null;
  /**
   * Raw Google `uule` passthrough (`w+...` canonical-name or `a+...` coordinate form), for callers
   * that already encode their own. A `w ` whose `+` was decoded to a space is accepted. Cannot be
   * combined with `location`.
   */
  uule?: string | null;
  /** Search query. */
  q: string;
  /**
   * Result page (10 results per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 10
   */
  page?: number;
  /**
   * Results per page.
   *
   * @default 10
   * @minimum 1
   * @maximum 20
   */
  num?: number;
  /**
   * Follow each result's `/goto` redirect to the destination URL (one HTTP request per result).
   *
   * @default false
   */
  resolve?: boolean;
}

/**
 * Google Shopping products for a query.
 *
 * Google serves a JavaScript shell to plain HTTP, so this renders the
 * shopping SERP in a real browser (seconds per call). Each card carries
 * the title, price, merchant and condition chips, plus Google's
 * `data-pid` product id. Products dedupe by `data-pid`.
 */
export interface GoogleShoppingRequest {
  /** Shopping query. */
  q: string;
  /**
   * Country market.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language.
   *
   * @default "en"
   */
  hl?: string;
}

/**
 * Google Videos: one page (~10) of video results.
 *
 * Rendered in a real browser (Google serves a JS shell to plain HTTP),
 * seconds per call. Parameter and response names follow the standard SERP API `google_videos` engine: each video carries `title`, `link`,
 * `displayed_link`, `snippet`, `length`, `source`, `channel`, `date`, the
 * base64 `thumbnail` and, when Google shows them, `key_moments`.
 * YouTube results link straight to the video; other platforms keep
 * Google's `/goto` redirect unless `link="resolved"`.
 */
export interface GoogleVideosRequest {
  /**
   * Country market (Google `gl`): results are localized to this country.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Interface language (Google `hl`).
   *
   * @default "en"
   */
  hl?: string;
  /**
   * City-level geo-targeting: a Google canonical place name such as `Austin,Texas,United States`
   * (The standard SERP API `location`). Encoded into Google's `uule` (`w+` form). Set `gl` to the
   * place's country. Cannot be combined with `uule`.
   */
  location?: string | null;
  /**
   * Raw Google `uule` passthrough (`w+...` canonical-name or `a+...` coordinate form), for callers
   * that already encode their own. A `w ` whose `+` was decoded to a space is accepted. Cannot be
   * combined with `location`.
   */
  uule?: string | null;
  /** Video search query (operators such as `site:youtube.com` work). */
  q: string;
  /**
   * Result page (10 videos per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 10
   */
  page?: number;
  /**
   * SafeSearch: `active` filters explicit results, `blur` (Google's default) blurs them, `off`
   * shows them.
   */
  safe?: 'active' | 'blur' | 'off' | (string & {}) | null;
  /** `short` (<4 min), `medium` (4-20 min) or `long` (>20 min) (Google `tbs=dur:*`). */
  duration?: 'short' | 'medium' | 'long' | (string & {}) | null;
  /** Only results from the last hour/day/week/month/year (Google `tbs=qdr:*`). */
  time_period?: 'last_hour' | 'last_day' | 'last_week' | 'last_month' | 'last_year' | (string & {}) | null;
  /** `high` keeps high-quality videos only (Google `tbs=hq:h`). */
  quality?: string | null;
  /** `closed` keeps closed-captioned videos only (Google `tbs=cc:1`). */
  captioned?: string | null;
  /**
   * `raw` keeps Google's `/goto` redirect for non-YouTube results; `resolved` follows each one (one HTTP request per such result).
   *
   * @default "raw"
   */
  link?: 'raw' | 'resolved' | (string & {});
}

/**
 * Hostelworld: every dorm bed and private room with rate plans.
 *
 * Currency is NOT selectable — Hostelworld returns the property's native currency (typically GBP
 * for UK hostels). Per-bed pricing for dorms, per-room pricing for privates.
 */
export interface HostelworldRequest {
  /**
   * Numeric property id from Hostelworld URL, e.g.
   * `hostelworld.com/pwa/hosteldetails.php/88047/...`
   */
  property_id: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Number of guests. For dorms, this is the number of beds needed. For private rooms, this is the
   * occupancy.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  guests?: number;
}

/**
 * Hotels.com headline price for one stay window.
 *
 * No price calendar exists on this OTA, so it is one call per date — use it on the dates that
 * matter rather than sweeping a horizon.
 */
export interface HotelsRequest {
  /**
   * Numeric id returned by `POST /v1/ota/hotels/search`. For
   * `hotels.com/h38766175.Hotel-Information` it is `38766175` — digits only, no leading `h`. The
   * `ho…` number in a page URL is a legacy id the rate endpoints do not price.
   */
  property_id: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Point-of-sale, which is how currency is selected — there is no currency field. **Prices are
   * not comparable across markets**: the display basis differs, so the same night reads 527 USD on
   * `US` and 585 CAD on `CA`, an implied 1.11 against a real rate near 1.37. Pick one market per
   * comparison.
   *
   * @default "US"
   */
  market?: 'AU' | 'CA' | 'DE' | 'EU' | 'FR' | 'GB' | 'IE' | 'IT' | 'NL' | 'NZ' | 'US' | (string & {});
  /**
   * StayAPI-style alias for `market` (the point-of-sale). Give one or the other; both must agree
   * if both are given.
   */
  country_market?: 'AU' | 'CA' | 'DE' | 'EU' | 'FR' | 'GB' | 'IE' | 'IT' | 'NL' | 'NZ' | 'US' | (string & {}) | null;
  /**
   * When the source answers `availability: min_stay`, price that minimum stay once more and return
   * it as `property.min_stay_quote` (its own dates, nights and provenance). The stay you asked for
   * is never replaced. One extra upstream call, only when a minimum stay applies.
   *
   * @default false
   */
  retry_min_stay?: boolean;
}

/**
 * Hotels.com guest reviews for one property.
 *
 * Same registered query as Expedia's, POSTed to the Hotels.com host with the Hotels.com
 * point-of-sale. Ratings are 0-10; the "Verified review" disclaimer and "Liked: …" themes ride in
 * `labels`.
 */
export interface HotelsReviewsRequest {
  /**
   * Numeric id returned by `POST /v1/ota/hotels/search`, or from
   * `hotels.com/h38766175.Hotel-Information` (not the legacy `ho…` number).
   */
  property_id: string;
  /**
   * Reviews per page.
   *
   * @default 10
   * @minimum 1
   * @maximum 25
   */
  size?: number;
  /**
   * Row to start from; page by `start_index += size`.
   *
   * @default 0
   * @minimum 0
   */
  start_index?: number;
  /**
   * Point-of-sale; also selects the currency.
   *
   * @default "US"
   */
  market?: 'AU' | 'CA' | 'DE' | 'EU' | 'FR' | 'GB' | 'IE' | 'IT' | 'NL' | 'NZ' | 'US' | (string & {});
}

/**
 * Hotels.com room types and rate plans for one stay window.
 *
 * One request, ~100-200 KB against ~6 KB for the headline price. Per-date lookup, not a sweep.
 */
export interface HotelsRoomsRequest {
  /**
   * Numeric id returned by `POST /v1/ota/hotels/search`, or from
   * `hotels.com/h38766175.Hotel-Information` (not the legacy `ho…` number).
   */
  property_id: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Point-of-sale; also selects the currency.
   *
   * @default "US"
   */
  market?: 'AU' | 'CA' | 'DE' | 'EU' | 'FR' | 'GB' | 'IE' | 'IT' | 'NL' | 'NZ' | 'US' | (string & {});
}

/**
 * Find Hotels.com's numeric property id from a hotel name.
 *
 * Read `recommended_match`, not `matches[0]`. It is null when the provider returned only weak or
 * ambiguous candidates.
 */
export interface HotelsSearchRequest {
  /** Hotel name as a guest would search for it. */
  name: string;
  /**
   * Strongly recommended. Used both in Hotels.com's query and in local candidate ranking so
   * same-brand hotels in other cities rank lower.
   */
  city?: string;
  /**
   * Hotels.com point-of-sale used for search results. This also matches the market accepted by the
   * rate and room endpoints.
   *
   * @default "US"
   */
  market?: 'AU' | 'CA' | 'DE' | 'EU' | 'FR' | 'GB' | 'IE' | 'IT' | 'NL' | 'NZ' | 'US' | (string & {});
  /**
   * Maximum hotel candidates to return, best match first.
   *
   * @default 5
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
}

/**
 * Indeed job search over plain HTTP.
 *
 * One page (~45) of job records from Indeed's own embedded model. Sponsored rows come labelled in
 * `sponsored`, not dropped. Indeed's job links are its own redirects (`/rc/clk?jk=…`).
 */
export interface IndeedJobsRequest {
  /** Job query. */
  q: string;
  /** Indeed's `l` parameter: a city, state or `remote`. */
  location?: string | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  page?: number;
  /** Indeed's `radius`, in km. */
  radius_km?: number | null;
  /** Posting age limit, in days (Indeed's `fromage`). */
  fromage_days?: number | null;
}

/**
 * One LinkedIn posting's detail, without a browser.
 *
 * Name the posting by `job_id` (from `POST /v1/linkedin/jobs`) or paste a LinkedIn job link;
 * exactly one of the two.
 */
export interface LinkedInJobRequest {
  /** LinkedIn's numeric job id: `job_id` of a card from `POST /v1/linkedin/jobs`. */
  job_id?: string | null;
  /**
   * A LinkedIn job link instead of `job_id`: `linkedin.com/jobs/view/<id>` (with or without the
   * title slug) or any linkedin.com jobs page carrying `currentJobId=<id>`.
   */
  url?: string | null;
}

/**
 * LinkedIn job search, without a browser (the signed-out guest search).
 *
 * One page of up to 10 job cards. Only the filters LinkedIn's guest search honours are offered:
 * job type, experience level, workplace type (remote/hybrid) and date sort are ignored by it
 * (measured 2026-10-07), so asking for them is a 422 rather than an unfiltered answer.
 */
export interface LinkedInJobsRequest {
  /** LinkedIn's `keywords`: title, skill or company words. */
  keywords?: string | null;
  /**
   * LinkedIn's `location`, free text (a country, state or city). Without `location` or `geo_id`
   * LinkedIn answered United States results.
   */
  location?: string | null;
  /**
   * LinkedIn's numeric `geoId` (e.g. `103644278` United States, `101174742` Canada), from a
   * linkedin.com/jobs search URL. Pins the place when free-text `location` is ambiguous.
   */
  geo_id?: string | null;
  /**
   * Result page, 10 cards each (`start` = (page-1)*10). LinkedIn refuses start >= 1000, so 100 is
   * the deepest.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /** Posting age (LinkedIn's `f_TPR`: day = r86400, week = r604800, month = r2592000). */
  posted_within?: 'day' | 'week' | 'month' | (string & {}) | null;
  /**
   * Only Easy Apply postings (LinkedIn's `f_AL`).
   *
   * @default false
   */
  easy_apply?: boolean;
  /**
   * Only postings with fewer than 10 applicants (LinkedIn's `f_EA`).
   *
   * @default false
   */
  under_10_applicants?: boolean;
  /**
   * Radius around `location`, in miles (LinkedIn's `distance`; 0 = exact location). Needs a
   * `location` or `geo_id`.
   */
  distance_miles?: 0 | 5 | 10 | 25 | 50 | 100 | number | null;
  /**
   * LinkedIn numeric company ids (LinkedIn's `f_C`). A posting's `company_id` comes from `POST
   * /v1/linkedin/job`.
   */
  company_ids?: string[];
}

/**
 * One Google Maps place's detail record, by token and name.
 *
 * The detail card adds the review count to the search fields. The token pin answers only when
 * `name` matches the place — take both from the same `POST /v1/maps/search` row.
 */
export interface MapsDetailRequest {
  /** Place token from `POST /v1/maps/search` (`0x…:0x…`). */
  place_token: string;
  /** The place's name, from the same search row as the token. */
  name: string;
  /**
   * Country market.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language.
   *
   * @default "en"
   */
  hl?: string;
}

/**
 * Google Maps places search.
 *
 * `q` is whatever the Google Maps search box takes: a business name, a
 * category in a place ("ramen near Shibuya"), a landmark. One page of
 * place cards: name, address, coordinates, rating, phone, website,
 * category and the `place_token` for `POST /v1/maps/detail`.
 */
export interface MapsSearchRequest {
  /** Maps search query. */
  q: string;
  /**
   * Country market.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Language.
   *
   * @default "en"
   */
  hl?: string;
}

/**
 * Per-OTA offers for one night, with the base/mandatory-fee/tax/total split and per-room prices
 * kept separate.
 *
 * Unknown fields are rejected rather than discarded: `children` used to live on this model, and
 * silently ignoring it would answer a request asking for children with two-adult pricing.
 */
export interface OffersRequest {
  /**
   * Google property token. Get one from `POST /v1/search` — it is the `token` on each match. Looks
   * like `ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ`.
   */
  token: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Alternative to `nights`; wins if both are given. */
  check_out?: string | null;
  /**
   * Ignored when `check_out` is given.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Market/country, e.g. `US`, `MX`, `AU`, `GB`. Sets `gl` and the default tax basis. Omit to
   * derive it from `currency`.
   */
  market?: Market52 | (string & {}) | null;
  /** ISO currency for the returned prices. */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Occupancy: number of adults, 1-8. Children are not supported by the Google calendar.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** Which basis the summary price uses. Defaults to the market convention. */
  rates_include_tax?: boolean | null;
  /** Improves official-site detection */
  property_name?: string;
  /**
   * Include metasearch aggregators (Trivago, Vio, Kayak, Goseek) alongside real OTAs. Off by
   * default: they resell other sources, so they inflate the offer count without adding inventory.
   *
   * @default false
   */
  include_metasearch?: boolean;
  /**
   * Only offers with a stated free-cancellation deadline
   *
   * @default false
   */
  free_cancellation_only?: boolean;
  /**
   * Render profile. Google returns a different offer list per device and desktop is the thinnest —
   * iphone found 17 offers where desktop found 12 on the same property.
   *
   * @default "iphone"
   */
  device?: 'android' | 'desktop' | 'iphone' | (string & {});
  /**
   * Fetch this many device profiles and merge. Costs one ~3 MB page each; 2 is the sensible
   * maximum.
   *
   * @default 1
   * @minimum 1
   * @maximum 3
   */
  coverage?: number;
  /**
   * Sources to insist on; retries a thin render. Defaults to official + Booking + Hotels.com +
   * Expedia + Agoda. Pass [] to disable.
   */
  require_sources?: string[] | null;
  /**
   * Re-render (up to 3 extra pages, ~3 MB each) until an offer carries per-room detail. Google
   * omits room detail from about half of renders at random; `carried_room_detail` says which you
   * got.
   *
   * @default false
   */
  require_rooms?: boolean;
}

/**
 * One official-site lookup, whichever booking engine the hotel runs.
 *
 * Paste the hotel's public website. Discovery finds its reservation link, identifies the
 * PMS/booking engine, and routes to the right extractor. A direct booking URL also works, but
 * callers never select an engine.
 */
export interface OfficialRequest {
  /**
   * The hotel's public homepage or property page. The API finds its booking link and detects the
   * booking engine automatically; a direct booking URL is also accepted.
   */
  url: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  rooms?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Also shop these eligibility-restricted rates where the hotel's engine offers them (Hilton,
   * Marriott, Radisson): `aaa`, `senior`, `government`. They come back with `access_type:
   * "qualified"` and `rate_category: "qualified"`, never count as the public price, and add 1
   * credit per type the engine searched. `qualified_rates` in the response says which were
   * searched.
   */
  qualified_rates?: Array<'aaa' | 'senior' | 'government' | (string & {})>;
}

/** One page (24) of Rightmove sale listings, without a browser. */
export interface RightmoveSearchRequest {
  /** Place name, resolved via Rightmove's typeahead. Ignored when location_identifier is supplied. */
  location?: string | null;
  /** Rightmove TYPE^id identifier, e.g. REGION^87490. */
  location_identifier?: string | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /** Minimum price (GBP). */
  min_price?: number | null;
  /** Maximum price (GBP). */
  max_price?: number | null;
  /** Minimum bedrooms. */
  min_bedrooms?: number | null;
}

/** Room types by OTA, aligned onto one comparable signature per row. */
export interface RoomMatrixRequest {
  /**
   * Google property token. Get one from `POST /v1/search` — it is the `token` on each match. Looks
   * like `ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ`.
   */
  token: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Market/country, e.g. `US`, `MX`, `AU`, `GB`. Sets `gl` and the default tax basis. Omit to
   * derive it from `currency`.
   */
  market?: Market52 | (string & {}) | null;
  /** ISO currency for the returned prices. */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Occupancy: number of adults, 1-8. Children are not supported by the Google calendar.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** Defaults to ['Official site', 'Booking.com', 'Hotels.com', 'Expedia'] */
  sources?: string[] | null;
  /**
   * Extra page renders to try when a render carries no room detail. Google serves a room-less
   * variant of the same page about half the time (measured 2026-10-03), so one render alone
   * returns an empty matrix that often. Each render is ~3 MB upstream; 0 restores single-render
   * behaviour.
   *
   * @default 3
   * @minimum 0
   * @maximum 5
   */
  room_attempts?: number;
}

/** Find a property token by name. **Start here if you have no token.** */
export interface SearchRequest {
  /** Property name as a guest would type it. Fuzzy — exact punctuation does not matter. */
  name: string;
  /** Strongly recommended. Without it a common brand name matches the wrong city. */
  city?: string;
  /**
   * ISO country/Google market to try first, e.g. `US`, `MX`, `GD`. Search accepts markets beyond
   * the pricing markets listed by `GET /v1/markets` because property tokens are global; the
   * response reports where it matched.
   */
  market?: CountryMarket | (string & {}) | null;
  /**
   * Markets tried in order only when the requested market returns zero candidates. Defaults to
   * `US`, which often indexes Caribbean properties absent from their local Google market. Pass
   * `[]` to disable fallback. The response always reports `attempted_markets`, `matched_market`,
   * and `market_fallback_used`.
   *
   * @default ["US"]
   */
  fallback_markets?: string[];
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Candidates to return, best match first.
   *
   * @default 5
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
  /**
   * Fetch each candidate to confirm the token resolves and read back its real name. Slower, far
   * fewer wrong matches.
   *
   * @default true
   */
  verify?: boolean;
}

/**
 * A horizon sweep in the standard SERP API parameter style.
 *
 * SERP API has no calendar engine — it bills one `google_hotels_property` call per stay date. This
 * returns the whole window in a single request, so the same 90-night sweep is 1 call rather than
 * 90.
 */
export interface SerpCalendarRequest {
  /** Google property token, as returned by `/v1/search`. */
  property_token: string;
  /**
   * Nights to price in one call. Max 330.
   *
   * @default 90
   * @minimum 1
   * @maximum 330
   */
  days?: number;
  /** First stay date. Defaults to tomorrow. */
  start?: string | null;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Two-letter country for the request.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Length of stay each night is priced at. The per-night figure genuinely moves with LOS.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  los?: number;
}

/**
 * The standard SERP API `engine=google_hotels` request, field for field.
 *
 * Comma-separated id lists (`hotel_class`, `amenities`, `property_types`,
 * `children_ages`) are accepted as SERP API sends them, or as JSON arrays.
 * Parameters this source cannot honour are refused with a 422 rather than
 * ignored, because an ignored filter returns a plausible unfiltered list.
 */
export interface SerpGoogleHotelsRequest {
  /**
   * Destination query exactly as a traveller would type it into Google Hotels, e.g. `hotels in
   * Montreal`, `Paris`, `hotels near JFK`. Google resolves it to a place; the response reports
   * which in `search_information.location`.
   */
  q: string;
  /**
   * Adults in the room. Encoded as one guest entry each, the way Google's own control sends them.
   *
   * @default 2
   * @minimum 1
   * @maximum 10
   */
  adults?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Two-letter Google country (market). Sets the market; the currency is requested separately.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Interface language. Display strings follow it; hotel amenity names are always English.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Result order, as Google's Sort by control.
   *
   * @default "relevance"
   */
  sort_by?: 'highest_rating' | 'lowest_price' | 'most_reviewed' | 'relevance' | (string & {});
  /** Minimum nightly price in `currency`. */
  price_min?: number | null;
  /** Maximum nightly price in `currency`. */
  price_max?: number | null;
  /**
   * Only properties Google lists with free cancellation.
   *
   * @default false
   */
  free_cancellation?: boolean;
  /**
   * Only properties with a special offer.
   *
   * @default false
   */
  special_offers?: boolean;
  /**
   * Only eco-certified properties.
   *
   * @default false
   */
  eco_certified?: boolean;
  /**
   * Accepted for SERP API compatibility; must be `google_hotels`.
   *
   * @default "google_hotels"
   */
  engine?: 'google_hotels' | (string & {});
  /**
   * `hotel` (default) is Google's own list, which Google may blend with vacation rentals; each result states its `type`. `vacation_rental` is refused with 422: Google does not honour the rentals-only category for this search, so it is refused rather than silently ignored.
   *
   * @default "hotel"
   */
  property_type?: 'hotel' | 'vacation_rental' | (string & {});
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in_date: string;
  /** Departure date, after `check_in_date`; at most 30 nights. */
  check_out_date: string;
  /** Comma-separated child ages, 0-17 (SERP API: `2,5`). */
  children_ages?: string | number[] | null;
  /** SERP API rating code: 7 (3.5+), 8 (4.0+), 9 (4.5+). */
  rating?: 7 | 8 | 9 | number | null;
  /** Comma-separated star classes, 2-5. */
  hotel_class?: string | number[] | null;
  /** Comma-separated amenity ids (same ids as SERP API/SerpApi, e.g. 6 Pool, 35 Free Wi-Fi). */
  amenities?: string | number[] | null;
  /** Comma-separated property-type ids, e.g. 19 Bed and breakfasts, 14 Hostels. */
  property_types?: string | number[] | null;
  /**
   * Not supported: Google ignores brand filters on this search, so a non-empty value is refused
   * with 422.
   */
  brands?: string | number[] | null;
  /**
   * Not supported; `true` is refused with 422.
   *
   * @default false
   */
  for_displaced_individuals?: boolean;
  /** Vacation-rental filter. Not supported; a value above 0 is refused with 422. */
  bedrooms?: number | null;
  /** Vacation-rental filter. Not supported; a value above 0 is refused with 422. */
  bathrooms?: number | null;
  /** Not supported; search by `q`. */
  bounding_box?: string | null;
  /**
   * Opaque cursor from `pagination.next_page_token` of the previous page. Resend the same query,
   * stay, occupancy and filters with it, exactly as with SERP API.
   */
  next_page_token?: string | null;
  /**
   * Accepted for SERP API compatibility; search results are never persisted.
   *
   * @default false
   */
  zero_retention?: boolean;
}

/**
 * Mirrors the standard SERP API `google_hotels_property` parameters.
 *
 * Field names are theirs, not ours, so an existing integration only needs its base URL repointed.
 * The optional `sources` and `source_coverage` fields are ScraperCompany additions; omitting them
 * preserves the full SERP API-shaped offer list.
 */
export interface SerpPropertyRequest {
  /**
   * Google property token — The standard SERP API name for the same value `/v1/search` returns as
   * `token`.
   */
  property_token: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in_date: string;
  /** Departure date. Must be after `check_in_date`. */
  check_out_date: string;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Two-letter country for the Google request, the standard SERP API spelling of `market`.
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /**
   * Optional. Improves official-site detection when the hotel's own row is labelled with its brand
   * name.
   */
  property_name?: string;
  /**
   * Optional seller allowlist. Names are canonicalized, so `Expedia.com` and `Expedia` are
   * equivalent. Omit for all Google sellers.
   */
  sources?: string[] | null;
  /**
   * `full` starts iPhone and desktop renders in parallel for maximum breadth. `adaptive` starts with iPhone and fetches desktop only when a requested seller is absent.
   *
   * @default "full"
   */
  source_coverage?: 'adaptive' | 'full' | (string & {});
}

/** One explicit check-in/check-out window. */
export interface StayRequest {
  /**
   * Google property token. Get one from `POST /v1/search` — it is the `token` on each match. Looks
   * like `ChUIoben2Mv6-CYaCi9tLzA3czVwbjQQAQ`.
   */
  token: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Must be after `check_in`. The gap is the LOS, and the per-night price does change with it. */
  check_out: string;
  /**
   * Market/country, e.g. `US`, `MX`, `AU`, `GB`. Sets `gl` and the default tax basis. Omit to
   * derive it from `currency`.
   */
  market?: Market52 | (string & {}) | null;
  /** `gl` override. */
  country?: Country | (string & {}) | null;
  /** ISO currency for the returned prices. */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Occupancy: number of adults, 1-8. Children are not supported by the Google calendar.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Which basis the summary price uses. Omit to take the market convention; pass the property's
   * own setting to override.
   */
  rates_include_tax?: boolean | null;
  /**
   * Hostels are priced per bed rather than per room, so occupancy changes the rate differently.
   * Set this and the per-person maths is applied.
   *
   * @default false
   */
  is_hostel?: boolean;
}

/**
 * Google Trends interest over time for one keyword.
 *
 * Values are 0-100 relative to the keyword's own peak in the window, exactly as Google's charts
 * state. `time_range` uses Google's grammar.
 */
export interface TrendsInterestRequest {
  /** Search term to chart. */
  keyword: string;
  /**
   * Two-letter country.
   *
   * @default "US"
   */
  geo?: CountryMarket | (string & {});
  /**
   * Google's window grammar: `today 1-m` (default), `now 7-d`, `today 12-m`, `all`, or `2026-01-01
   * 2026-06-30`.
   *
   * @default "today 1-m"
   */
  time_range?: string;
  /**
   * Language.
   *
   * @default "en-US"
   */
  hl?: string;
}

/** Google Trends related queries: top and rising. */
export interface TrendsRelatedRequest {
  /** Search term. */
  keyword: string;
  /**
   * Two-letter country.
   *
   * @default "US"
   */
  geo?: CountryMarket | (string & {});
  /**
   * Google's window grammar (see interest over time).
   *
   * @default "today 1-m"
   */
  time_range?: string;
  /**
   * Language.
   *
   * @default "en-US"
   */
  hl?: string;
}

/**
 * Details of one Tripadvisor hotel, restaurant or attraction.
 *
 * Name it with exactly one of `location_id`, `url` (any Tripadvisor page for it) or `name` (+
 * `city`, optionally narrowed by `types`).
 */
export interface TripadvisorDetailsRequest {
  /**
   * Numeric Tripadvisor id (the digits after `-d` in a page URL), e.g. `17768161`. A Tripadvisor
   * page URL is accepted here too.
   */
  location_id?: string | null;
  /**
   * Any Tripadvisor page for the location, on any Tripadvisor domain: `Hotel_Review`,
   * `Restaurant_Review`, `Attraction_Review`, `ShowUserReviews` ... The `-d` number is the
   * location id and the `-g` number its geo id.
   */
  url?: string | null;
  /**
   * Place name, resolved with Tripadvisor's own search. Used only when one candidate clearly wins;
   * otherwise the call answers 404 with up to five `candidates` to pick from. Add `city` for best
   * results.
   */
  name?: string | null;
  /** With `name`: the city, sent with the name and used to rank same-name places elsewhere lower. */
  city?: string;
  /**
   * With `name`: kinds of place to search (`hotel`, `restaurant`, `attraction`; default all
   * three).
   */
  types?: Array<'hotel' | 'restaurant' | 'attraction' | (string & {})> | null;
}

/**
 * Tripadvisor hotel availability and pricing from multiple providers.
 *
 * Tripadvisor aggregates prices from Booking, Hotels.com, Expedia, and others as a metasearch.
 * Returns offers from all available providers for exactly the stay asked (the reply's own stay
 * echo is checked).
 *
 * Name the hotel with exactly one of `location_id`, `url` (any Tripadvisor hotel page) or `name`
 * (+ `city`).
 */
export interface TripadvisorRequest {
  /**
   * Numeric Tripadvisor id (the digits after `-d` in a page URL), e.g. `17768161`. A Tripadvisor
   * page URL is accepted here too.
   */
  location_id?: string | null;
  /**
   * Any Tripadvisor page for the location, on any Tripadvisor domain: `Hotel_Review`,
   * `Restaurant_Review`, `Attraction_Review`, `ShowUserReviews` ... The `-d` number is the
   * location id and the `-g` number its geo id.
   */
  url?: string | null;
  /**
   * Place name, resolved with Tripadvisor's own search. Used only when one candidate clearly wins;
   * otherwise the call answers 404 with up to five `candidates` to pick from. Add `city` for best
   * results.
   */
  name?: string | null;
  /** With `name`: the city, sent with the name and used to rank same-name places elsewhere lower. */
  city?: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
   */
  nights?: number;
  /**
   * Adults in the room. Two is the hotel default; pass one for a hostel, which is priced per bed.
   * Any value from 1 to 8 is accepted.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  rooms?: number;
  /**
   * One of 30 supported currencies.
   *
   * @default "USD"
   */
  currency?: Currency30 | (string & {});
}

/**
 * Tripadvisor reviews of a hotel, restaurant or attraction, newest first as the site orders them.
 *
 * Name the place with exactly one of `location_id` (the numeric id in the
 * page URL, `/Hotel_Review-g{geoId}-d{locationId}-...`,
 * `/Restaurant_Review-...`, `/Attraction_Review-...`), `url` (any
 * Tripadvisor page for it) or `name` (+ `city`, optionally narrowed by
 * `types`). Ratings are 0-5.
 *
 * **Standard paging**: set `limit` and `offset`. Tripadvisor's backend
 * serves 20 reviews per upstream page and each page is 1 credit: up to 20
 * reviews cost 1, `limit=30` (2 upstream pages) 2, settled for the pages
 * actually fetched.
 *
 * **Bulk fetch**: set `max_reviews` (without `offset`). The server fetches
 * all needed pages in parallel (15 at a time by default) and returns
 * deduplicated results. 1 credit per upstream page (20 reviews each). For a
 * place with 1700 reviews, bulk completes in ~6-7 seconds vs. ~30+ seconds
 * of serial paging, charged 85 credits (1700 ÷ 20).
 *
 * **Incremental refresh**: set `since_date` (ISO date YYYY-MM-DD). The
 * server stops fetching once it reaches reviews older than that date.
 * For a daily refresh, this usually fetches just one upstream page.
 *
 * `max_reviews` and `offset` are mutually exclusive.
 */
export interface TripadvisorReviewsRequest {
  /**
   * Numeric Tripadvisor id (the digits after `-d` in a page URL), e.g. `17768161`. A Tripadvisor
   * page URL is accepted here too.
   */
  location_id?: string | null;
  /**
   * Any Tripadvisor page for the location, on any Tripadvisor domain: `Hotel_Review`,
   * `Restaurant_Review`, `Attraction_Review`, `ShowUserReviews` ... The `-d` number is the
   * location id and the `-g` number its geo id.
   */
  url?: string | null;
  /**
   * Place name, resolved with Tripadvisor's own search. Used only when one candidate clearly wins;
   * otherwise the call answers 404 with up to five `candidates` to pick from. Add `city` for best
   * results.
   */
  name?: string | null;
  /** With `name`: the city, sent with the name and used to rank same-name places elsewhere lower. */
  city?: string;
  /**
   * With `name`: kinds of place to search (`hotel`, `restaurant`, `attraction`; default all
   * three).
   */
  types?: Array<'hotel' | 'restaurant' | 'attraction' | (string & {})> | null;
  /**
   * Reviews per page (standard paging only). The backend returns 20 per upstream page; limit=30
   * fetches 2 pages.
   *
   * @default 10
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
  /**
   * Starting row (standard paging). Cannot be combined with `max_reviews`.
   *
   * @default 0
   * @minimum 0
   */
  offset?: number;
  /**
   * Bulk fetch: fetch up to this many reviews in parallel. When set, `offset` must be 0 and
   * `limit` is ignored. Charged per upstream page (20 reviews each).
   */
  max_reviews?: number | null;
  /**
   * Incremental fetch: stop once reviews older than this ISO date (YYYY-MM-DD) are reached.
   * Combines with `max_reviews` or standard paging. For daily refresh, this usually costs just one
   * upstream call.
   */
  since_date?: string | null;
  /** `newest` (default; the owner's pinned review sits near the top) or `detailed`. `since_date` needs `newest`. */
  sort?: 'newest' | 'detailed' | (string & {}) | null;
  /** Only these ratings (1-5); `total` counts matches. */
  ratings?: number[] | null;
  /** Only these traveler types. */
  traveler_types?: Array<'family' | 'couples' | 'solo' | 'business' | 'friends' | (string & {})> | null;
  /** Only reviews mentioning this text. */
  keyword?: string | null;
  /** Only reviews in this language (`en`, `fr`, `zh_TW`). */
  language?: string | null;
}

/**
 * Find Tripadvisor's locationId from a hotel, restaurant or attraction name.
 *
 * Read `recommended_match`, not `matches[0]`. It is null when the provider
 * returned only weak or ambiguous candidates. Each match carries its
 * `type`. Hotels only unless `types` says otherwise.
 */
export interface TripadvisorSearchRequest {
  /** Place name as a visitor would search for it (`query` is accepted as an alias). */
  name: string;
  /**
   * Strongly recommended. Sent with the name to Tripadvisor's typeahead and used to rank same-name
   * places in other cities lower.
   */
  city?: string;
  /**
   * Maximum candidates to return, best match first.
   *
   * @default 5
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
  /** Kinds of place to search: any of `hotel`, `restaurant`, `attraction` (default hotels only). */
  types?: Array<'hotel' | 'restaurant' | 'attraction' | (string & {})>;
}

/** One page (20) of Trustpilot reviews for a company domain. */
export interface TrustpilotReviewsRequest {
  /** Company domain as Trustpilot names it. */
  domain: string;
  /**
   * Review page.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
}

/**
 * Per-date availability and stay rules for one Vrbo rental.
 *
 * Supply exactly one of `property_id` (from `POST /v1/ota/vrbo/search`),
 * `listing_id` (the path segment of a Vrbo URL) or `url`. A listing id or
 * URL costs one listing-page load to resolve the first time, so store the
 * `property_id` the answer returns.
 */
export interface VrboCalendarRequest {
  /**
   * Numeric id returned by `POST /v1/ota/vrbo/search` (`property_id` on each listing). Not the id
   * in the Vrbo URL.
   */
  property_id?: string | null;
  /**
   * The listing id in a Vrbo URL, e.g. `20218736ha` for `vrbo.com/20218736ha`. Resolved to
   * `property_id` with one page load.
   */
  listing_id?: string | null;
  /**
   * A Vrbo listing URL, e.g. `https://www.vrbo.com/20218736ha`. Its listing id is resolved like
   * `listing_id`.
   */
  url?: string | null;
  /** First date of the calendar (default today). Not in the past. */
  start_date?: string | null;
  /**
   * Months of dates from `start_date` (default 12, at most 24: Vrbo's calendar reaches about 730
   * days ahead). More than 12 months costs more credits.
   *
   * @default 12
   * @minimum 1
   * @maximum 24
   */
  months?: number;
  /**
   * Add Vrbo's date-picker nightly price to each date. These are indicative, not quotes: they do
   * not match the stay price `POST /v1/ota/vrbo` returns. Costs more credits.
   *
   * @default false
   */
  include_prices?: boolean;
  /**
   * Vrbo point-of-sale. Only `US` (www.vrbo.com, USD) is verified.
   *
   * @default "US"
   */
  market?: 'US' | (string & {});
}

/**
 * A Vrbo stay quote: nightly and total price, fees, payment model.
 *
 * Supply `property_id` (from `POST /v1/ota/vrbo/search`) or `listing_id` (the path segment of a
 * Vrbo URL). A listing id costs one extra page load to resolve, so store the `property_id` the
 * answer returns.
 */
export interface VrboRequest {
  /**
   * Numeric id returned by `POST /v1/ota/vrbo/search` (`property_id` on each listing). Not the id
   * in the Vrbo URL.
   */
  property_id?: string | null;
  /**
   * The listing id in a Vrbo URL, e.g. `20218736ha` for `vrbo.com/20218736ha`. Resolved to
   * `property_id` with one page load.
   */
  listing_id?: string | null;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 28
   */
  nights?: number;
  /**
   * Guests (adults).
   *
   * @default 2
   * @minimum 1
   * @maximum 16
   */
  adults?: number;
  /**
   * Vrbo point-of-sale. Only `US` (www.vrbo.com, USD) is verified.
   *
   * @default "US"
   */
  market?: 'US' | (string & {});
  /**
   * When the source answers `availability: min_stay`, price that minimum stay once more and return
   * it as `property.min_stay_quote` (its own dates, nights and provenance). The stay you asked for
   * is never replaced. One extra upstream call, only when a minimum stay applies.
   *
   * @default false
   */
  retry_min_stay?: boolean;
}

/**
 * Vrbo vacation-rental listings for a destination and stay window.
 *
 * Each listing carries the numeric `property_id` that `POST /v1/ota/vrbo` quotes, the listing id
 * from Vrbo's URL, and Vrbo's own nightly and stay prices ("All fees included" is reported as
 * `fees_included`).
 */
export interface VrboSearchRequest {
  /**
   * Place as a guest would type it, e.g. `South Lake Tahoe, California`. Vrbo resolves it to a
   * region.
   */
  destination: string;
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 28
   */
  nights?: number;
  /**
   * Guests (adults).
   *
   * @default 2
   * @minimum 1
   * @maximum 16
   */
  adults?: number;
  /**
   * Maximum listings to return, in Vrbo's recommended order.
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * Listings to skip, for paging past the first 50: `limit=50, offset=50` is the second page. Each
   * page is its own request.
   *
   * @default 0
   * @minimum 0
   * @maximum 1000
   */
  offset?: number;
  /**
   * Vrbo point-of-sale. Only `US` (www.vrbo.com, USD) is verified.
   *
   * @default "US"
   */
  market?: 'US' | (string & {});
}

/**
 * One page (10) of Walmart reviews for an item, without a browser.
 *
 * Answers the review list plus the summary (average, total, per-star
 * counts and percentages, recommended percentage) and Walmart's own
 * `next_page` url.
 */
export interface WalmartReviewsRequest {
  /** Numeric item id returned by `POST /v1/walmart/search`. */
  item_id: string;
  /**
   * Review page.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Walmart's own review sort.
   *
   * - `relevancy`: Most relevant (Walmart's default)
   * - `most-helpful`: Most helpful
   * - `most-recent`: Newest first
   * - `highest-rating`: Highest rating first
   * - `lowest-rating`: Lowest rating first
   *
   * @default "relevancy"
   */
  sort?: 'relevancy' | 'most-helpful' | 'most-recent' | 'highest-rating' | 'lowest-rating' | (string & {});
}

/**
 * Walmart product search over plain HTTP.
 *
 * One page (~40) of items from Walmart's own store JSON. Sponsored items come labelled in
 * `sponsored` rather than dropped.
 */
export interface WalmartSearchRequest {
  /** Search query. */
  q: string;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Walmart's own `sort=` value; omit for Walmart's default.
   *
   * - `best_match`: Best match (Walmart's default)
   * - `price_low`: Price: low to high
   * - `price_high`: Price: high to low
   * - `rating`: Highest customer rating
   * - `best_seller`: Best sellers
   * - `new`: Newest
   */
  sort?: 'best_match' | 'price_low' | 'price_high' | 'rating' | 'best_seller' | 'new' | (string & {}) | null;
}

/**
 * A channel's metadata (title, handle, subscriber and video counts, description, avatar, banner,
 * first link) and its latest videos, one ~30-video page at a time.
 */
export interface YouTubeChannelRequest {
  /** `@handle`, a `UC…` channel id (`channels[].channel_id` or `video.channel.id` from the other YouTube routes) or a channel URL (`/@name`, `/channel/UC…`, `/c/…`, `/user/…`). Required unless `page_token` is given. */
  channel?: string | null;
  /** `next_page_token` from a previous answer: the next page of videos only (`channel` is then null). */
  page_token?: string | null;
  /**
   * Interface language YouTube localizes texts in (`hl`): relative dates, view-count wording,
   * caption track names. Counts parse to integers only for English-style numbers.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Content country (`gl`), two letters.
   *
   * @default "US"
   */
  gl?: string;
}

/**
 * One page (~20 threads) of a video's comments, Top or Newest, with YouTube's
 * pinned/hearted/creator labels; also pages through a thread's replies.
 */
export interface YouTubeCommentsRequest {
  /**
   * The 11-character video id (`8jPQjjsBbIc`) or any YouTube video URL: `watch?v=`, `youtu.be/`,
   * `/shorts/`, `/embed/`, `/live/`. Ids come from `POST /v1/youtube/search`
   * (`videos[].video_id`). Required unless `page_token` is given.
   */
  video_id?: string | null;
  /**
   * YouTube's Sort-by menu: `top` (YouTube's featured order) or `newest` (one extra upstream call
   * on the first page). A `page_token` keeps the sort it was issued with.
   *
   * @default "top"
   */
  sort?: 'newest' | 'top' | (string & {});
  /** `next_page_token` from a previous answer, or a comment's `replies_page_token` to read its replies. It carries the video and the sort. */
  page_token?: string | null;
  /**
   * Interface language YouTube localizes texts in (`hl`): relative dates, view-count wording,
   * caption track names. Counts parse to integers only for English-style numbers.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Content country (`gl`), two letters.
   *
   * @default "US"
   */
  gl?: string;
}

/**
 * YouTube search: one page (~20 rows) of videos, Shorts, channels and playlists, split by kind,
 * with YouTube's own filter encodings.
 */
export interface YouTubeSearchRequest {
  /** Search query, as typed in YouTube's box. */
  q: string;
  /** `next_page_token` from the previous answer of this route. It carries the query and the filters/sort, so send it alone (with `q` for search). */
  page_token?: string | null;
  /** Result type filter (YouTube's Type menu). Omit for the mixed page. */
  type?: 'channel' | 'movie' | 'playlist' | 'shorts' | 'video' | (string & {}) | null;
  /**
   * Upload date filter. `today`/`week`/`month`/`year` are YouTube's menu values; `hour` is no
   * longer in the menu but was verified to filter.
   */
  upload_date?: 'hour' | 'month' | 'today' | 'week' | 'year' | (string & {}) | null;
  /**
   * Length filter, YouTube's buckets: `short` under 3 minutes, `medium` 3-20 minutes, `long` over
   * 20 minutes.
   */
  duration?: 'long' | 'medium' | 'short' | (string & {}) | null;
  /**
   * Feature filters (YouTube's Features menu), combined with AND. `subtitles` keeps videos with
   * creator captions.
   */
  features?: Array<'hd' | 'subtitles' | 'creative_commons' | '3d' | 'live' | 'purchased' | '4k' | '360' | 'location' | 'hdr' | 'vr180' | (string & {})>;
  /**
   * YouTube's Prioritize menu: `relevance` (the default) or `popularity` (most viewed first).
   * Upload-date and rating sorts are no longer honoured by YouTube and are refused.
   */
  sort?: 'popularity' | 'relevance' | (string & {}) | null;
  /**
   * Raw `sp=` value copied from a YouTube search URL, instead of
   * `type`/`upload_date`/`duration`/`features`/`sort`.
   */
  sp?: string | null;
  /**
   * Interface language YouTube localizes texts in (`hl`): relative dates, view-count wording,
   * caption track names. Counts parse to integers only for English-style numbers.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Content country (`gl`), two letters.
   *
   * @default "US"
   */
  gl?: string;
}

/**
 * A video's transcript: one caption track as timed segments plus the joined text, and every
 * language the video has captions in.
 */
export interface YouTubeTranscriptRequest {
  /**
   * The 11-character video id (`8jPQjjsBbIc`) or any YouTube video URL: `watch?v=`, `youtu.be/`,
   * `/shorts/`, `/embed/`, `/live/`. Ids come from `POST /v1/youtube/search`
   * (`videos[].video_id`).
   */
  video_id: string;
  /**
   * Caption language code (`en`, `pt-BR`). Creator captions win over auto-generated ones; `en`
   * also matches `en-GB`. Omit for English when the video has it, else YouTube's default track. A
   * language the video has no track in is a 404 that lists the ones it has.
   */
  lang?: string | null;
  /**
   * Interface language YouTube localizes texts in (`hl`): relative dates, view-count wording,
   * caption track names. Counts parse to integers only for English-style numbers.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Content country (`gl`), two letters.
   *
   * @default "US"
   */
  gl?: string;
}

/**
 * One video's metadata: title, full description, channel, exact views and likes, publish/upload
 * dates, category, keywords, live flags, chapters.
 */
export interface YouTubeVideoRequest {
  /**
   * The 11-character video id (`8jPQjjsBbIc`) or any YouTube video URL: `watch?v=`, `youtu.be/`,
   * `/shorts/`, `/embed/`, `/live/`. Ids come from `POST /v1/youtube/search`
   * (`videos[].video_id`).
   */
  video_id: string;
  /**
   * Interface language YouTube localizes texts in (`hl`): relative dates, view-count wording,
   * caption track names. Counts parse to integers only for English-style numbers.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Content country (`gl`), two letters.
   *
   * @default "US"
   */
  gl?: string;
}

export interface BillingPlan {
  /** Plan code. */
  code: 'free' | 'starter' | 'growth' | 'scale' | 'enterprise';
  name: string;
  /** Credits granted at the start of each period. */
  monthly_credits: number;
  /** Monthly price in USD; 0 = free, -1 = custom (sales). */
  price_usd: number;
  /** Concurrent metered requests allowed; applied in `enforce` mode. */
  concurrency: number;
}

export interface BillingSummary {
  /**
   * Credit metering mode. `enforce`: a request that needs more credits than are available gets
   * 402, and the plan's concurrent-request limit applies (429). `shadow`: every request is metered
   * and recorded but never blocked. `off`: not metered.
   */
  mode: 'off' | 'shadow' | 'enforce';
  plan: BillingPlan;
  credits: BillingSummaryCredits;
  period: BillingSummaryPeriod;
  subscription?: BillingSummarySubscription;
}

export interface BillingSummaryCredits {
  /**
   * Credits on the account. In `enforce` mode requests are refused before it would go below zero;
   * in `shadow` mode it can go negative and the overdraft is forgiven at renewal.
   */
  balance: number;
  /** Credits held by requests that are still running. */
  reserved: number;
  /** `balance - reserved`. */
  available: number;
  /** Credits charged this period. */
  credits_used: number;
  /** Credits returned this period. */
  credits_refunded: number;
  /** Requests charged this period. */
  billable_requests: number;
}

export interface BillingSummaryPeriod {
  start: string;
  /** Renewal time; unspent credits expire then. */
  end: string;
}

export interface BillingSummarySubscription {
  status?: string;
  stripe_managed?: boolean;
}

export interface BillingLedgerEntry {
  /** Entry id; pass the last one as `before` to page. */
  id: number;
  /** `usage`, `grant`, `expiry`, `refund`, `adjustment`, ... */
  kind: string;
  /** Signed credit change (negative for usage). */
  amount: number;
  balance_after: number;
  /** Route template for usage entries. */
  route?: string;
  /** `x-request-id` of the charged request. */
  request_id?: string;
  detail?: Record<string, unknown>;
  created_at: string;
}

export interface BillingLedger {
  /** Newest first. */
  entries: BillingLedgerEntry[];
  /** Pass as `before` for the next page; null on the last page. */
  next_before?: number | null;
}

export interface BillingPlans {
  plans: BillingPlan[];
  /** Base credit cost of every metered operation. */
  costs: BillingPlansCostsItem[];
  /** Operations that never cost credits. */
  free: string[];
  notes: string[];
  mode: 'off' | 'shadow' | 'enforce';
}

export interface BillingPlansCostsItem {
  method: string;
  path: string;
  credits: number;
}

/** Where, when and how one normalized price was observed. */
export interface RateProvenance {
  /** Provenance schema version (currently 1). */
  schema_version: number;
  /** Deterministic id of this price observation (`rateobs_...`). */
  observation_id: string;
  /** Id shared by every price from one upstream fetch (`ratecol_...`). */
  collection_id: string;
  /** UTC observation time, ISO-8601. */
  observed_at: string;
  /** Upstream source, e.g. `google_hotels_calendar`. */
  source: string;
  /** Kind of source, e.g. `calendar`, `offer`, `ota_calendar`, `official`. */
  source_kind: string;
  /** Property identifier at the source. */
  source_property_id: string;
  requested_market?: string | null;
  requested_currency?: string | null;
  returned_currency?: string | null;
  /** What the price represents, e.g. `room_base_before_taxes_and_fees`. */
  price_basis: string;
  /** How the figure was derived, e.g. `normalized_upstream`. */
  derivation: string;
  /** Source-native rate/room id when available. */
  upstream_rate_id?: string | null;
}

/** Provenance of one calendar row. */
export interface CalendarRateProvenance {
  /** Provenance schema version (currently 1). */
  schema_version: number;
  /** Deterministic id of this price observation (`rateobs_...`). */
  observation_id: string;
  /** Id shared by every price from one upstream fetch (`ratecol_...`). */
  collection_id: string;
  /** UTC observation time, ISO-8601. */
  observed_at: string;
  /** Upstream source, e.g. `google_hotels_calendar`. */
  source: string;
  /** Kind of source, e.g. `calendar`, `offer`, `ota_calendar`, `official`. */
  source_kind: string;
  /** Property identifier at the source. */
  source_property_id: string;
  requested_market?: string | null;
  requested_currency?: string | null;
  returned_currency?: string | null;
  /** What the price represents, e.g. `room_base_before_taxes_and_fees`. */
  price_basis: string;
  /** How the figure was derived, e.g. `normalized_upstream`. */
  derivation: string;
  /** Source-native rate/room id when available. */
  upstream_rate_id?: string | null;
  /** Fields computed by ScraperCompany rather than read from the source. */
  derived_fields: string[];
  /** Present only when mainstream figures were added (`basis: mainstream`). */
  mainstream?: CalendarRateProvenanceMainstream;
}

/** Present only when mainstream figures were added (`basis: mainstream`). */
export interface CalendarRateProvenanceMainstream {
  source: string;
  supplier?: string | null;
  method: string;
}

/** One priced night from the Google Hotels calendar. */
export interface CalendarRate {
  /** Google property token. */
  token: string;
  /** Stay (check-in) date. */
  stay_date: string;
  /**
   * The market-correct figure to store: all-in (`rate_total`) when `rates_include_tax` is true,
   * otherwise the pre-tax base. For `POST /v1/stay` it is the whole-stay figure.
   */
  rate: number;
  /** Room-only price before tax and mandatory fees. */
  rate_base?: number | null;
  /** `rate_base` + `fees` (The standard SERP API `extracted_price_before_taxes` basis). */
  rate_before_taxes_with_fees?: number | null;
  /** All-in price including tax and fees. */
  rate_total?: number | null;
  tax?: number | null;
  fees?: number | null;
  currency: string;
  market: string;
  /** Which basis `rate` uses. */
  rates_include_tax: boolean;
  adults: number;
  /** Length of stay the price was quoted for. */
  los: number;
  /**
   * Set when the night only prices at a longer stay; `rate` is then a per-night figure derived
   * from that stay.
   */
  min_length_of_stay?: number | null;
  /** Cheapest mainstream-OTA base price (only populated with `basis: mainstream`). */
  rate_mainstream_base?: number | null;
  /** Cheapest mainstream-OTA all-in price (only populated with `basis: mainstream`). */
  rate_mainstream_total?: number | null;
  /** OTA that produced the mainstream figure. */
  mainstream_source?: string | null;
  /** `rate_mainstream_total - rate_total` when both exist. */
  aggregator_discount?: number | null;
  /** `tax / rate_base`. */
  implied_tax_rate?: number | null;
  provenance: CalendarRateProvenance;
}

/** Response of `POST /v1/calendar` (also each item `result` of a calendar job). */
export interface CalendarResponse {
  token: string;
  /** Shared by every row of this collection (`ratecol_...`). */
  collection_id: string;
  /** UTC observation time, ISO-8601. */
  observed_at: string;
  market: string;
  /** Nights requested (capped at 330). */
  requested_days: number;
  /**
   * Share of requested nights that returned a priced row, 0-1 rounded to 4 decimals (e.g. `0.9333`
   * = 84 of 90). A number, not an `N/M` string.
   */
  coverage: number;
  /** End-to-end seconds for this request. */
  elapsed_s: number;
  /** Seconds spent on the upstream calendar fetch. */
  calendar_elapsed_s: number;
  /** The property's effective tax profile, derived from the returned nights. */
  tax_profile?: CalendarResponseTaxProfile | null;
  /** Requested nights with no bookable offer. */
  unpriced_dates: string[];
  /** Plausibility checks on the returned rows. */
  validation: CalendarResponseValidation;
  /** How far out the property actually sells. Present on successful collections. */
  booking_window?: CalendarResponseBookingWindow;
  /** Present only with `basis: mainstream`. */
  basis_applied?: 'mainstream:annotated' | 'mainstream:calendar-already-matched';
  /**
   * Present only when `verify_sources` > 0 or `basis: mainstream` sampled nights against the
   * offers page.
   */
  source_check?: CalendarResponseSourceCheck;
  /** One row per priced night. */
  rates: CalendarRate[];
}

export interface CalendarResponseTaxProfile {
  /** Median tax / base ratio observed across nights. */
  rate: number;
  confidence: 'high' | 'low' | 'none';
  /** Nights where the tax split was itemised. */
  itemised: number;
  /** Nights where only a total was given and the split was derived. */
  derived: number;
}

/** Plausibility checks on the returned rows. */
export interface CalendarResponseValidation {
  /** False when any error-level finding exists. */
  ok: boolean;
  errors: string[];
  warnings: string[];
}

/** How far out the property actually sells. Present on successful collections. */
export interface CalendarResponseBookingWindow {
  requested_days: number;
  priced_days: number;
  /** 1-based day of the last priced night. */
  last_priced_day?: number | null;
  /** Priced nights from the start with no gap (absent when nothing priced). */
  contiguous_days?: number;
  dry_after_day: number;
  note: string;
}

/**
 * Present only when `verify_sources` > 0 or `basis: mainstream` sampled nights against the offers
 * page.
 */
export interface CalendarResponseSourceCheck {
  sampled: number;
  mainstream_sources: string[];
  calendar_matches_mainstream: boolean;
  note: string;
  checks: CalendarResponseSourceCheckChecksItem[];
  /** Present when mainstream re-pricing ran. */
  reprice?: CalendarResponseSourceCheckReprice;
}

export interface CalendarResponseSourceCheckChecksItem {
  stay_date: string;
  calendar_total?: number | null;
  cheapest_mainstream?: number | null;
  cheapest_any_source: number;
  cheapest_source: string;
  calendar_is_mainstream: boolean;
}

/** Present when mainstream re-pricing ran. */
export interface CalendarResponseSourceCheckReprice {
  replaced: number;
  dropped_no_mainstream_offer: number;
}

/** One priced stay window. `rate` is the WHOLE-STAY figure. */
export interface StayResponse {
  /** Nights between check_in and check_out. */
  nights: number;
  /** Google property token. */
  token: string;
  /** Stay (check-in) date. */
  stay_date: string;
  /**
   * The market-correct figure to store: all-in (`rate_total`) when `rates_include_tax` is true,
   * otherwise the pre-tax base. For `POST /v1/stay` it is the whole-stay figure.
   */
  rate: number;
  /** Room-only price before tax and mandatory fees. */
  rate_base?: number | null;
  /** `rate_base` + `fees` (The standard SERP API `extracted_price_before_taxes` basis). */
  rate_before_taxes_with_fees?: number | null;
  /** All-in price including tax and fees. */
  rate_total?: number | null;
  tax?: number | null;
  fees?: number | null;
  currency: string;
  market: string;
  /** Which basis `rate` uses. */
  rates_include_tax: boolean;
  adults: number;
  /** Length of stay the price was quoted for. */
  los: number;
  /**
   * Set when the night only prices at a longer stay; `rate` is then a per-night figure derived
   * from that stay.
   */
  min_length_of_stay?: number | null;
  /** Cheapest mainstream-OTA base price (only populated with `basis: mainstream`). */
  rate_mainstream_base?: number | null;
  /** Cheapest mainstream-OTA all-in price (only populated with `basis: mainstream`). */
  rate_mainstream_total?: number | null;
  /** OTA that produced the mainstream figure. */
  mainstream_source?: string | null;
  /** `rate_mainstream_total - rate_total` when both exist. */
  aggregator_discount?: number | null;
  /** `tax / rate_base`. */
  implied_tax_rate?: number | null;
  provenance: CalendarRateProvenance;
}

export interface SearchMatch {
  /** Google property token; pass it as `token` / `property_token`. */
  token: string;
  /** Google's own ordering, 0 = first. */
  rank: number;
  /** Whether the token prices. `null` when `verify` was false. */
  verified?: boolean | null;
  /**
   * Property name read back from Google. `null` when unchecked, empty string when checked but
   * unreadable.
   */
  name?: string | null;
  /** 0-1 word-overlap between the requested and real name. `null` when unchecked. */
  name_score?: number | null;
}

export interface SearchResponse {
  /** `name` and `city` as searched. */
  query: string;
  /** Google country (`gl`) of the market that matched, or of the first market tried. */
  gl: string;
  requested_market: string;
  /** Markets tried, in order, up to and including the one that matched. */
  attempted_markets: string[];
  matched_market?: string | null;
  market_fallback_used: boolean;
  search_status: 'matched' | 'not_found';
  /** True when nothing matched. */
  external_fallback_recommended: boolean;
  /** Best match first when `verify` is on (verified, then name score, then Google rank). */
  matches: SearchMatch[];
}

export interface Market {
  code: string;
  currency: string;
  label: string;
  /** Default tax basis for the market. */
  rates_include_tax: boolean;
}

export interface MarketsResponse {
  markets: Market[];
}

export interface GoogleOfferRoom {
  name: string;
  description: string;
  link?: string | null;
  price_before_taxes?: number | null;
  price_total?: number | null;
  is_suite: boolean;
  beds?: number | null;
  has_free_cancellation: boolean;
  free_cancellation_until?: string | null;
  free_cancellation_time?: string | null;
  thumbnail?: string | null;
}

export interface GoogleOffer {
  /** Normalized seller name, e.g. `Booking.com`, `Official site`. */
  source: string;
  /** Seller name exactly as Google rendered it. */
  raw_source: string;
  is_official: boolean;
  currency?: string | null;
  nights: number;
  /** Seller-native room / rate-plan id. */
  room_id?: string | null;
  /** All-in price per night. */
  price_per_night?: number | null;
  price_per_night_before_taxes?: number | null;
  /** All-in price for the stay window. */
  total?: number | null;
  tax?: number | null;
  fees?: number | null;
  has_free_cancellation: boolean;
  free_cancellation_until?: string | null;
  free_cancellation_time?: string | null;
  /** Member/loyalty remarks shown beside the offer. */
  discount_remarks: string[];
  has_member_rate: boolean;
  rooms: GoogleOfferRoom[];
  headline_price_total?: number | null;
  headline_price_before_taxes?: number | null;
  price_derived_from_room: boolean;
  provenance: RateProvenance;
}

export interface PriceInsights {
  /** As Google displays it, e.g. `$304`. */
  lowest_price?: string | null;
  price_level?: string | null;
  price_level_code?: number | null;
  typical_price_range?: PriceInsightsTypicalPriceRange | null;
}

export interface PriceInsightsTypicalPriceRange {
  low_price?: string | null;
  high_price?: string | null;
}

export interface OffersResponse {
  token: string;
  check_in: string;
  check_out: string;
  nights: number;
  adults: number;
  device: string;
  /** Device profiles fetched (echo of the request). */
  coverage: number;
  /** Currency the page actually priced in. */
  currency?: string | null;
  currency_matches_request: boolean;
  requested_market: string;
  /** Market the seller list is verified for, or null when unverified. */
  egress_market?: string | null;
  egress_geo_locked_ok: boolean;
  price_insights_market_verified: boolean;
  /** Basis used for `lowest_price_per_night`. */
  rates_include_tax: boolean;
  lowest_price_per_night?: number | null;
  rooms_total: number;
  name: string;
  hotel_class: string;
  hotel_class_stars?: number | null;
  rating?: number | null;
  reviews?: number | null;
  deal?: string | null;
  deal_description?: string | null;
  has_deal: boolean;
  price_insights: PriceInsights;
  /** Distinct sellers in `offers`. */
  sources: string[];
  /** Required sources not offered after retry. */
  missing_sources: string[];
  refundable_offers: number;
  elapsed_s: number;
  warnings: string[];
  offers: GoogleOffer[];
}

export interface RoomMatrixResponse {
  search_parameters: RoomMatrixResponseSearchParameters;
  property: RoomMatrixResponseProperty;
  render: RoomMatrixResponseRender;
  sources: RoomMatrixResponseSourcesItem[];
  rows: RoomMatrixResponseRowsItem[];
  totals: RoomMatrixResponseTotals;
}

export interface RoomMatrixResponseSearchParameters {
  engine: 'google_hotels_rooms';
  token: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  currency: string;
  sources: string[];
}

export interface RoomMatrixResponseProperty {
  name: string;
  currency: string;
  currency_matches_request: boolean;
  requested_market: string;
  egress_market?: string | null;
  egress_geo_locked_ok: boolean;
}

export interface RoomMatrixResponseRender {
  carried_room_detail: boolean;
}

export interface RoomMatrixResponseSourcesItem {
  source: string;
  /** Distinct rooms this render carried for the source; 0 does NOT mean no inventory. */
  rooms: number;
  cheapest?: number | null;
  dearest?: number | null;
  currency: string;
  is_official: boolean;
  duplicate_of?: string | null;
  provenance?: RateProvenance | null;
}

export interface RoomMatrixResponseRowsItem {
  /** Normalized room signature, e.g. `1 king`. */
  signature: string;
  /** Keyed by source name. */
  cells: Record<string, RoomMatrixResponseRowsItemCellsValue>;
}

export interface RoomMatrixResponseRowsItemCellsValue {
  /** The source's own room name. */
  name: string;
  /** Price before taxes. */
  price?: number | null;
  total?: number | null;
  provenance?: RateProvenance | null;
}

export interface RoomMatrixResponseTotals {
  sources_present: number;
  sources_with_rooms: number;
  distinct_signatures: number;
}

export interface CalendarJobItemStatus {
  /** `refreshitem_...` */
  id: string;
  item_index: number;
  token: string;
  label?: string | null;
  status: 'queued' | 'running' | 'succeeded' | 'failed';
  request: CalendarJobItem;
  /**
   * The item's calendar payload. Only populated with `include_results=true` once the item
   * succeeded; otherwise null.
   */
  result?: CalendarResponse | null;
  error?: string | null;
  attempts: number;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  started_at?: string | null;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  finished_at?: string | null;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  updated_at: string;
}

/** A calendar batch and its per-item status (same shape for submit and poll). */
export interface CalendarJob {
  /** `refreshjob_...` */
  id: string;
  /** Same as `id`. */
  job_id: string;
  /** `/v1/jobs/{job_id}` */
  poll_url: string;
  status: 'queued' | 'running' | 'succeeded' | 'partial' | 'failed';
  priority: number;
  callback_url?: string | null;
  callback_status: 'not_configured' | 'pending' | 'delivered' | 'failed';
  callback_attempts: number;
  callback_last_error?: string | null;
  artifact_uri?: string | null;
  artifact_sha256?: string | null;
  /** Empty object until the job finishes. */
  result_summary: CalendarJobResultSummary;
  error?: string | null;
  items_total: number;
  items_succeeded: number;
  items_failed: number;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  created_at: string;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  started_at?: string | null;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  finished_at?: string | null;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  updated_at: string;
  items: CalendarJobItemStatus[];
}

/** Empty object until the job finishes. */
export interface CalendarJobResultSummary {
  rates?: number;
  database?: CalendarJobResultSummaryDatabase;
}

export interface CalendarJobResultSummaryDatabase {
  run_id: string;
  rows_written: number;
  rows_changed: number;
  rows_removed: number;
}

export interface UsageResponse {
  key: UsageResponseKey;
  period: UsageResponsePeriod;
  totals: UsageResponseTotals;
  by_status: UsageResponseByStatusItem[];
  /** Top 50 endpoints by request count. */
  by_endpoint: UsageResponseByEndpointItem[];
  by_day: UsageResponseByDayItem[];
}

export interface UsageResponseKey {
  name: string;
  /** First characters of the key, for display. */
  prefix: string;
  /** This key's requests-per-minute limit. */
  rate_limit_per_min: number;
  role: string;
}

export interface UsageResponsePeriod {
  name: '24h' | '7d' | '30d' | '90d';
  start: string;
  end: string;
}

export interface UsageResponseTotals {
  requests: number;
  successful: number;
  errors: number;
  rate_limited: number;
  response_bytes: number;
  avg_duration_ms: number;
  p95_duration_ms: number;
}

export interface UsageResponseByStatusItem {
  status: number;
  requests: number;
}

export interface UsageResponseByEndpointItem {
  method: string;
  path: string;
  requests: number;
  errors: number;
  avg_duration_ms: number;
  p95_duration_ms: number;
}

export interface UsageResponseByDayItem {
  date: string;
  requests: number;
  errors: number;
  response_bytes: number;
}

export interface RequestRecord {
  /** `req_...`; equals the `x-request-id` response header. */
  id: string;
  method: string;
  /** Route path, e.g. `/v1/calendar`. */
  path: string;
  status: number;
  duration_ms: number;
  response_bytes: number;
  /** Sanitized request metadata; each key present only when the request had it. */
  request: RequestRecordRequest;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  created_at: string;
}

/** Sanitized request metadata; each key present only when the request had it. */
export interface RequestRecordRequest {
  /** Path parameters. */
  path?: Record<string, unknown>;
  /** Query parameters (credentials redacted). */
  query?: Record<string, unknown>;
  /** JSON body (credentials redacted), or `{truncated, bytes}` / `{invalid_json, bytes}`. */
  body?: unknown;
}

export interface RequestHistoryResponse {
  /** Newest first. */
  requests: RequestRecord[];
  count: number;
  has_more: boolean;
  /** Present only when `has_more` is true; pass it back as the `cursor` query parameter. */
  next_cursor?: string;
}

export interface StoredRate {
  property_name: string;
  stay_date: string;
  /** e.g. `adults=2` */
  occupancy_key: string;
  los: number;
  rate?: number | null;
  rate_base?: number | null;
  rate_before_taxes_with_fees?: number | null;
  rate_total?: number | null;
  tax?: number | null;
  fees?: number | null;
  currency: string;
  market?: string | null;
  rates_include_tax: boolean;
  min_length_of_stay?: number | null;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  observed_at: string;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  last_changed_at: string;
  collection_id: string;
  observation_id: string;
  provenance: CalendarRateProvenance;
}

export interface StoredRatesResponse {
  source: 'google_hotels';
  /** The requested token. */
  source_property_id: string;
  count: number;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  last_observed_at?: string | null;
  /** Timestamp string, e.g. `2026-08-10 14:05:00.123456+00`. */
  last_success_at?: string | null;
  age_seconds?: number | null;
  /** `fresh` <= 24 h, `stale` <= 48 h, `expired` older, `missing` when never collected. */
  freshness: 'missing' | 'fresh' | 'stale' | 'expired';
  rates: StoredRate[];
}

export interface OtaSearchMeta {
  source: string;
  matches: number;
  selection_method: string;
  match_threshold: number;
  match_margin: number;
  elapsed_s: number;
}

export interface BookingSearchMatch {
  /** URL slug; pass as `pagename`. */
  pagename: string;
  /** Two-letter URL segment; pass as `country`. */
  country: string;
  name: string;
  url: string;
  rank: number;
  name_score: number;
  identity_score: number;
  match_score: number;
  confidence: 'high' | 'medium' | 'low';
}

/** Response of `POST /v1/ota/booking/search`. */
export interface BookingSearchResponse {
  search_parameters: BookingSearchResponseSearchParameters;
  /** `matched` only when the top candidate clears the identity threshold and margin. */
  search_status: 'matched' | 'ambiguous' | 'not_found';
  /** Safe to store; null unless `search_status` is `matched`. */
  recommended_match?: BookingSearchMatch | null;
  warnings: string[];
  /** Candidates, best first, for manual review. */
  matches: BookingSearchMatch[];
  meta: OtaSearchMeta;
}

export interface BookingSearchResponseSearchParameters {
  engine: 'booking_search';
  name: string;
  city: string;
  limit: number;
}

export interface HotelsSearchMatch {
  /** Numeric Hotels.com id (digits); pass as `property_id`. */
  property_id: string;
  name: string;
  city: string;
  address: string;
  country: string;
  url: string;
  rank: number;
  score: number;
  name_score: number;
  identity_score: number;
  match_score: number;
  confidence: 'high' | 'medium' | 'low';
  winner_reason: string;
  /** Present only when `city` was supplied. */
  city_score?: number;
  /** Present only when the source returned coordinates. */
  coordinates?: HotelsSearchMatchCoordinates;
}

/** Present only when the source returned coordinates. */
export interface HotelsSearchMatchCoordinates {
  latitude: number;
  longitude: number;
}

/** Response of `POST /v1/ota/hotels/search`. */
export interface HotelsSearchResponse {
  search_parameters: HotelsSearchResponseSearchParameters;
  /** `matched` only when the top candidate clears the identity threshold and margin. */
  search_status: 'matched' | 'ambiguous' | 'not_found';
  /** Safe to store; null unless `search_status` is `matched`. */
  recommended_match?: HotelsSearchMatch | null;
  warnings: string[];
  /** Candidates, best first, for manual review. */
  matches: HotelsSearchMatch[];
  meta: OtaSearchMeta;
}

export interface HotelsSearchResponseSearchParameters {
  engine: 'hotels_search';
  name: string;
  city: string;
  market: string;
  limit: number;
}

export interface AgodaSearchMatch {
  /** Numeric Agoda id; pass as `property_id`. */
  property_id: string;
  name: string;
  city: string;
  country: string;
  location: string;
  rank: number;
  score: number;
  name_score: number;
  identity_score: number;
  match_score: number;
  confidence: 'high' | 'medium' | 'low';
  /** Present only when `city` was supplied. */
  city_score?: number;
}

/** Response of `POST /v1/ota/agoda/search`. */
export interface AgodaSearchResponse {
  search_parameters: AgodaSearchResponseSearchParameters;
  /** `matched` only when the top candidate clears the identity threshold and margin. */
  search_status: 'matched' | 'ambiguous' | 'not_found';
  /** Safe to store; null unless `search_status` is `matched`. */
  recommended_match?: AgodaSearchMatch | null;
  warnings: string[];
  /** Candidates, best first, for manual review. */
  matches: AgodaSearchMatch[];
  meta: OtaSearchMeta;
}

export interface AgodaSearchResponseSearchParameters {
  engine: 'agoda_search';
  name: string;
  city: string;
  origin: string;
  limit: number;
}

export interface BookingCalendarNight {
  stay_date: string;
  available: boolean;
  /** Null for unsellable dates. */
  price?: number | null;
  currency: string;
  min_length_of_stay?: number | null;
  provenance: RateProvenance;
}

/** Response of `POST /v1/ota/booking`. */
export interface BookingCalendarResponse {
  search_parameters: BookingCalendarResponseSearchParameters;
  property: BookingCalendarResponseProperty;
  calendar: BookingCalendarNight[];
  unavailable_dates: string[];
  meta: BookingCalendarResponseMeta;
}

export interface BookingCalendarResponseSearchParameters {
  engine: 'booking_calendar';
  pagename: string;
  country: string;
  start_date: string;
  days: number;
  currency: string;
  adults: number;
  rooms: number;
}

export interface BookingCalendarResponseProperty {
  pagename: string;
  /** Booking.com's numeric hotel id as returned upstream. */
  hotel_id?: number | null;
}

export interface BookingCalendarResponseMeta {
  source: 'booking';
  collection_id: string;
  observed_at: string;
  calls: number;
  elapsed_s: number;
  dates: number;
  priced: number;
}

export interface BookingRoomRatePlan {
  block_id: string;
  /**
   * Stay total for this plan in `currency`. Taxes are included only when `tax_included` is true.
   * Null when no price in `currency` could be read (see `price_unavailable_reason`); never a
   * number in another currency.
   */
  price?: number | null;
  /**
   * ISO 4217 code, per plan. The currency Booking.com actually priced in (normally the requested
   * one).
   */
  currency: string;
  /** Guests the plan is priced for (its occupancy). */
  guests?: number | null;
  max_children?: number | null;
  /** Whether the plan seats the requested party; null when its occupancy is unknown. */
  fits_occupancy?: boolean | null;
  free_cancellation: boolean;
  no_prepayment: boolean;
  breakfast_included: boolean;
  non_refundable: boolean;
  /**
   * True: `price` includes taxes and fees. False: they come on top (`taxes_and_fees`). Null: the
   * page did not say.
   */
  tax_included?: boolean | null;
  /**
   * Taxes and fees not included in `price`, in `currency`, when stated. Add to `price` for the
   * payable total.
   */
  taxes_and_fees?: number | null;
  /** Crossed-out pre-discount price, when shown. */
  original_price?: number | null;
  /**
   * Where `price` was read: `page_json` (the page's price data), `grid` (room table, hotel
   * currency equals requested), `partner_display` (Partner Offer row), `grid_unverified`, or null
   * when unpriced.
   */
  price_source?: 'page_json' | 'grid' | 'partner_display' | 'grid_unverified' | null | null;
  /** The property's own currency (ISO 4217), when the page names it. */
  hotel_currency?: string | null;
  /** The same plan in `hotel_currency`, when known. */
  hotel_price?: number | null;
  /** True when `price` is a Genius member preview (sign-in needed). */
  member_rate: boolean;
  /**
   * Price without sign-in: `price` for public plans, the pre-member-discount price for member
   * plans; null when unknown.
   */
  public_price?: number | null;
  /** A Booking.com Partner Offer row (sold by a partner company). */
  partner_offer: boolean;
  /**
   * Why `price` is null, e.g. a grid price in the hotel currency or a Partner Offer row without a
   * display price.
   */
  price_unavailable_reason?: string | null;
  /** Present when Booking.com priced in a currency other than the requested one. */
  currency_note?: string;
  rate_code?: string | null;
  rate_category?: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

/** Response of `POST /v1/ota/booking/rooms`. */
export interface BookingRoomsResponse {
  pagename: string;
  /** Empty string when the room catalogue was unavailable. */
  hotel_id: string;
  property_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  /** The requested currency. */
  currency: string;
  /** ISO 4217 code you asked for. */
  requested_currency: string;
  /** ISO 4217 code the page priced in; null when it did not say. */
  returned_currency?: string | null;
  /** The property's own currency (ISO 4217); null when not stated. */
  hotel_currency?: string | null;
  sold_out?: boolean | null;
  /** `available` (a plan is priced), `sold_out` (Booking.com marks the property sold out) or `error` (see `availability_reason`). */
  availability: 'available' | 'sold_out' | 'error';
  is_soldout?: boolean | null;
  /**
   * Why the property is not `available`, in words (for example the page's room data was cut off,
   * or rooms are listed but none is priced for these dates).
   */
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** False when the page came back without a populated room grid. */
  rendered: boolean;
  /** Whether room size / occupancy enrichment was available. */
  catalogue_from_graphql: boolean;
  /** Party size per room that `cheapest_rate` must seat. */
  adults?: number | null;
  children: number;
  /** Lowest `price` among plans that seat the party, in `returned_currency`. */
  cheapest_rate?: number | null;
  /** How `cheapest_rate` was chosen. */
  cheapest_rate_basis: 'requested_occupancy' | 'occupancy_unknown' | 'no_plan_fits' | 'none';
  cheapest_rate_any_occupancy?: number | null;
  /** Lowest price for the party that needs no sign-in: member plans count at their `public_price`. */
  cheapest_public_rate?: number | null;
  /** True/False when every plan that says agrees; null otherwise. Check `tax_included` per plan. */
  price_includes_tax?: boolean | null;
  collection_id?: string;
  observed_at?: string;
  rooms: BookingRoomsResponseRoomsItem[];
}

export interface BookingRoomsResponseRoomsItem {
  name: string;
  room_id: string;
  beds: string;
  room_size?: number | null;
  max_persons?: number | null;
  /** Lowest price in this room that seats the party. */
  cheapest_rate?: number | null;
  cheapest_rate_any_occupancy?: number | null;
  rate_plans: BookingRoomRatePlan[];
}

/** Response of `POST /v1/ota/hotels`. */
export interface HotelsPriceResponse {
  search_parameters: HotelsPriceResponseSearchParameters;
  property: HotelsPriceResponseProperty;
  meta: HotelsPriceResponseMeta;
}

export interface HotelsPriceResponseSearchParameters {
  engine: 'hotels_property';
  property_id: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  market: string;
  /** The market's currency. */
  currency: string;
}

export interface HotelsPriceResponseProperty {
  property_id: string;
  price_per_night?: number | null;
  /** Currency the point-of-sale actually priced in. */
  currency: string;
  currency_verified: boolean;
  available: boolean;
  provenance: RateProvenance;
}

export interface HotelsPriceResponseMeta {
  source: 'hotels';
  collection_id: string;
  observed_at: string;
  nights: number;
  elapsed_s: number;
  /** Always false. */
  comparable_across_markets: boolean;
}

export interface HotelsRoomRatePlan {
  plan_id: string;
  price?: number | null;
  price_text: string;
  currency: string;
  /** Tri-state: null means the source stated nothing, which is not the same as non-refundable. */
  refundable?: boolean | null;
  refundable_until: string;
  pay_now: boolean;
  provenance: RateProvenance;
}

/** Response of `POST /v1/ota/hotels/rooms`. */
export interface HotelsRoomsResponse {
  property_id: string;
  market: string;
  check_in: string;
  check_out: string;
  nights: number;
  currency: string;
  sold_out: boolean;
  cheapest_rate?: number | null;
  collection_id?: string;
  observed_at?: string;
  rooms: HotelsRoomsResponseRoomsItem[];
}

export interface HotelsRoomsResponseRoomsItem {
  name: string;
  unit_id: string;
  cheapest_rate?: number | null;
  rate_plans: HotelsRoomRatePlan[];
}

export interface AgodaOffer {
  price?: number | null;
  /** Agoda's display token (may be a symbol such as `€`). */
  currency: string;
  /** ISO 4217 code. */
  currency_code: string;
  price_text: string;
  tax_inclusive?: boolean | null;
  /** e.g. `-29%` */
  discount?: string | null;
  free_cancellation: boolean;
  provenance: RateProvenance;
}

/** Response of `POST /v1/ota/agoda`. */
export interface AgodaRoomsResponse {
  search_parameters: AgodaRoomsResponseSearchParameters;
  property: AgodaRoomsResponseProperty;
  meta: AgodaRoomsResponseMeta;
}

export interface AgodaRoomsResponseSearchParameters {
  engine: 'agoda_property';
  property_id: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  rooms: number;
  currency: string;
}

export interface AgodaRoomsResponseProperty {
  property_id: string;
  name: string;
  /** Cheapest priced offer. */
  price_per_night?: number | null;
  /** ISO code of the cheapest offer (the requested currency when nothing priced). */
  currency: string;
  currency_display?: string | null;
  tax_inclusive?: boolean | null;
  sold_out: boolean;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: AgodaRoomsResponsePropertyRoomsItem[];
}

export interface AgodaRoomsResponsePropertyRoomsItem {
  name: string;
  offers: AgodaOffer[];
}

export interface AgodaRoomsResponseMeta {
  source: 'agoda';
  collection_id: string;
  observed_at: string;
  nights: number;
  elapsed_s: number;
  room_types: number;
  offers: number;
  /** Always true. */
  comparable_across_markets: boolean;
}

export interface TripadvisorOffer {
  provider: string;
  /** Same value as `provider`. */
  provider_name: string;
  location_id: string;
  check_in: string;
  check_out: string;
  price: number;
  /** Same value as `price`. */
  price_value: number;
  currency: string;
  /** Same value as `currency`. */
  price_currency: string;
  room_plan: '' | 'CP' | 'EP' | 'MAP' | 'AP';
  offer_type: 'chevron' | 'hidden';
  provenance: RateProvenance;
}

/** Response of `POST /v1/ota/tripadvisor`. */
export interface TripadvisorPricesResponse {
  search_parameters: TripadvisorPricesResponseSearchParameters;
  property: TripadvisorPricesResponseProperty;
  offers: TripadvisorOffer[];
  meta: TripadvisorPricesResponseMeta;
}

export interface TripadvisorPricesResponseSearchParameters {
  engine: 'tripadvisor_property';
  location_id: string;
  check_in_date: string;
  check_out_date: string;
  nights: number;
  adults: number;
  rooms: number;
  currency: string;
}

export interface TripadvisorPricesResponseProperty {
  location_id: string;
  hotel_id: string;
  /** Cheapest provider offer. */
  price_per_night?: number | null;
  /** The requested currency. */
  currency: string;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
}

export interface TripadvisorPricesResponseMeta {
  source: 'tripadvisor';
  collection_id: string;
  observed_at: string;
  nights: number;
  elapsed_s: number;
  offers: number;
}

export interface HostelworldRatePlan {
  rate_plan_id: number;
  rate_plan_type: string;
  payment_procedure: string;
  payment_label: string;
  is_default: boolean;
  price?: number | null;
  original_price?: number | null;
  currency: string;
  min_nights?: number | null;
  restrictions: string[];
  promotions?: HostelworldRatePlanPromotions | null;
  provenance: RateProvenance;
}

export interface HostelworldRatePlanPromotions {
  /** e.g. `20.00` */
  discount: string;
  promotion_ids: unknown[];
}

export interface HostelworldRoom {
  room_id: number;
  name: string;
  room_type: 'dorm' | 'private';
  basic_type: string;
  capacity: number;
  ensuite: boolean;
  description: string;
  label_description: string;
  beds_available?: number | null;
  rooms_available?: number | null;
  available: boolean;
  rate_plans: HostelworldRatePlan[];
}

/** Response of `POST /v1/ota/hostelworld`. */
export interface HostelworldResponse {
  search_parameters: HostelworldResponseSearchParameters;
  property: HostelworldResponseProperty;
  meta: HostelworldResponseMeta;
}

export interface HostelworldResponseSearchParameters {
  engine: 'hostelworld_property';
  property_id: string;
  check_in_date: string;
  check_out_date: string;
  guests: number;
}

export interface HostelworldResponseProperty {
  property_id: string;
  price_per_night?: number | null;
  /** The property's native currency. */
  currency: string;
  sold_out: boolean;
  deposit_percentage?: number | null;
  free_cancellation_available: boolean;
  vat: number;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: HostelworldRoom[];
}

export interface HostelworldResponseMeta {
  source: 'hostelworld';
  collection_id: string;
  observed_at: string;
  nights: number;
  elapsed_s: number;
  dorms_count: number;
  privates_count: number;
  total_rate_plans: number;
  /** Always false. */
  comparable_across_markets: boolean;
  notes: string;
}

/** Response of `POST /v1/ota/compare`. */
export interface CompareResponse {
  search_parameters: CompareResponseSearchParameters;
  comparison: CompareResponseComparison;
  /**
   * One entry per requested source (`booking`, `hotels`, `agoda`, `expedia`). Fail-soft: a failed
   * source is an entry with `status: error`, not a failed request.
   */
  sources: Record<string, CompareResponseSourcesValueOption1 | CompareResponseSourcesValueOption2 | CompareResponseSourcesValueOption3>;
  meta: CompareResponseMeta;
}

export interface CompareResponseSearchParameters {
  engine: 'ota_compare';
  check_in_date: string;
  check_out_date: string;
  adults: number;
  /**
   * Requested currency; used by Booking.com and Agoda. Hotels.com and Expedia price in their
   * market's currency.
   */
  currency: string;
  /** Present only when supplied. */
  booking_pagename?: string;
  /** Present only when supplied. */
  hotels_property_id?: string;
  /** Present only when supplied. */
  agoda_property_id?: string;
  /** Present only when supplied. */
  expedia_property_id?: string;
}

export interface CompareResponseComparison {
  status: 'no_prices' | 'single_source' | 'mixed_currency' | 'comparable';
  /** True when at least two sources priced in one currency. */
  comparable: boolean;
  /**
   * Why the prices are not (fully) comparable. Null only when `status` is `comparable` and every
   * price shares one basis; when bases differ it says the headline minimum mixes them.
   */
  reason?: string | null;
  /**
   * Echo of the identifiers used, keyed `booking` / `hotels` / `agoda` / `expedia` (supplied ones
   * only).
   */
  identifiers: Record<string, string>;
  /**
   * Null when nothing priced or currencies are mixed. May span different price bases; see
   * `price_basis_consistent`.
   */
  lowest_price?: number | null;
  lowest_source?: string | null;
  /** Highest minus lowest price per night; non-null only when `comparable` is true. */
  spread?: number | null;
  /** Source -> price per night (priced sources only). */
  prices: Record<string, number>;
  /** Source -> upper-case currency code (priced sources only). */
  currencies: Record<string, string>;
  /** True when every priced source shares one price basis (also true when at most one priced). */
  price_basis_consistent: boolean;
  /**
   * Priced sources grouped by price basis (keys as in `sources.<name>.price_basis`), so like is
   * compared with like. Empty when nothing priced.
   */
  by_price_basis: Record<string, CompareResponseComparisonByPriceBasisValue>;
  /** Source -> provenance of the compared price (priced sources only). */
  price_provenance: Record<string, RateProvenance>;
}

export interface CompareResponseComparisonByPriceBasisValue {
  sources: string[];
  currencies: string[];
  /** Null when the group mixes currencies. */
  lowest_source?: string | null;
  /** Null when the group mixes currencies. */
  lowest_price_per_night?: number | null;
}

export interface CompareResponseSourcesValueOption1 {
  status: 'ok';
  /** Expedia: its headline stay total divided by nights (its nightly figure is before taxes). */
  price_per_night: number;
  currency: string;
  /**
   * Basis of `price_per_night`. Expedia: `total_including_taxes_and_fees`, `total_fees_included`
   * or `stay_total_per_night`, from its own labels; other sources: `provenance.price_basis` of the
   * compared price; `unknown` when not stated.
   */
  price_basis: string;
  /**
   * The full response of that source's endpoint (Expedia's is the headline-only form, with empty
   * `rooms`).
   */
  payload: BookingCalendarResponse | HotelsPriceResponse | AgodaRoomsResponse | ExpediaRatesResponse;
}

export interface CompareResponseSourcesValueOption2 {
  /** The source answered but returned no price (sold out or unpriced). */
  status: 'no_price';
  price_per_night: null;
  currency: string;
  /** The full response of that source's endpoint. */
  payload: BookingCalendarResponse | HotelsPriceResponse | AgodaRoomsResponse | ExpediaRatesResponse;
}

export interface CompareResponseSourcesValueOption3 {
  status: 'error';
  /** `ExceptionName: message`. */
  error: string;
}

export interface CompareResponseMeta {
  requested: number;
  /** Sources that returned a price. */
  ok: number;
  elapsed_s: number;
}

export interface OtaSourceCapability {
  engine: string;
  primary_operation: string;
  identifier: string;
  granularity: string;
  multi_date: boolean;
  max_dates_per_call: number;
  per_room: boolean;
  currency_selectable: boolean;
  needs_browser_token: boolean;
  operations: OtaSourceCapabilityOperations;
  notes: string;
  available: boolean;
  /** Present only when `available` is false. */
  unavailable_reason?: string;
  /** `point-of-sale`: currency follows the market. Hotels.com, Expedia and Vrbo only. */
  currency_mechanism?: string;
  /** Supported point-of-sale codes. Hotels.com, Expedia and Vrbo only. */
  markets?: string[];
  /** Selectable currencies. Agoda, Tripadvisor and Hostelworld only (empty for Hostelworld). */
  currencies?: string[];
}

export interface OtaSourceCapabilityOperations {
  search: OtaSourceCapabilityOperationsSearch;
  rates: OtaSourceCapabilityOperationsRates;
  rooms: OtaSourceCapabilityOperationsRooms;
  calendar: OtaSourceCapabilityOperationsCalendar;
}

export interface OtaSourceCapabilityOperationsSearch {
  supported: boolean;
  needs_browser_token: boolean;
  available: boolean;
  /** Present only when `available` is false. */
  unavailable_reason?: string;
}

export interface OtaSourceCapabilityOperationsRates {
  supported: boolean;
  needs_browser_token: boolean;
  available: boolean;
  /** Present only when `available` is false. */
  unavailable_reason?: string;
}

export interface OtaSourceCapabilityOperationsRooms {
  supported: boolean;
  needs_browser_token: boolean;
  available: boolean;
  /** Present only when `available` is false. */
  unavailable_reason?: string;
}

export interface OtaSourceCapabilityOperationsCalendar {
  supported: boolean;
  needs_browser_token: boolean;
  available: boolean;
  /** Present only when `available` is false. */
  unavailable_reason?: string;
}

export interface OtaSourcesResponse {
  sources: OtaSourcesResponseSources;
}

export interface OtaSourcesResponseSources {
  booking: OtaSourceCapability;
  hotels: OtaSourceCapability;
  agoda: OtaSourceCapability;
  tripadvisor: OtaSourceCapability;
  hostelworld: OtaSourceCapability;
  expedia: OtaSourceCapability;
  vrbo: OtaSourceCapability;
}

/** Response of `GET /v1/official/engines`. */
export interface OfficialEnginesResponse {
  /** Booking engines rates can be extracted from, keyed by engine id. */
  extractable: Record<string, OfficialEnginesResponseExtractableValue>;
  /** Engines that are detected but not yet extractable. */
  identified_only: string[];
  /** Historical engines with no live booking flow. */
  retired: string[];
}

export interface OfficialEnginesResponseExtractableValue {
  /** Typical seconds per query. */
  cost_s: number;
  /**
   * When a headless browser is needed: `every query`, `once per session`, `once per token
   * (hours)`, or null when never.
   */
  browser?: string | null;
}

export interface OfficialRate {
  /** Headline price for the stay on the engine's own basis. */
  price?: number | null;
  price_total?: number | null;
  reference_price?: number | null;
  tax?: number | null;
  fees?: number | null;
  original_price?: number | null;
  currency: string;
  rate_plan: string;
  /** Null means the engine did not state a basis, not that tax is excluded. */
  tax_inclusive?: boolean | null;
  /** `public`, `member`, `points_and_cash` or `points`. */
  access_type: string;
  loyalty_points?: number | null;
  loyalty_cash?: number | null;
  is_discounted: boolean;
  provenance: RateProvenance;
}

export interface OfficialRoom {
  name: string;
  code: string;
  max_occupancy?: number | null;
  quantity?: number | null;
  available: boolean;
  /** Cheapest PUBLIC rate in `rates`. */
  cheapest_rate?: number | null;
  rates: OfficialRate[];
}

/** Response of `POST /v1/official`. */
export interface OfficialResponse {
  search_parameters: OfficialResponseSearchParameters;
  /** Detected engine id. */
  engine: string;
  source_url: string;
  booking_url: string;
  /** How the engine was detected, e.g. `url`, `redirect`, `booking_link`, `html_fingerprint`. */
  detected_by: string;
  discovery_pages: number;
  wrapper_resolutions: number;
  discovery_cache_hit: boolean;
  discovery_elapsed_s: number;
  collection_id: string;
  observed_at: string;
  /** Engine-native property id (may be empty). */
  property_ref: string;
  check_in: string;
  check_out: string;
  nights: number;
  currency: string;
  sold_out: boolean;
  /** Cheapest public rate across available rooms. */
  cheapest_rate?: number | null;
  cheapest_member_rate?: number | null;
  member_rates_returned: number;
  rooms_returned: number;
  elapsed_s: number;
  rooms: OfficialRoom[];
}

export interface OfficialResponseSearchParameters {
  /** `official_` + engine id. */
  engine: string;
  source_url: string;
  booking_url: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  currency: string;
}

export interface AirbnbPrice {
  /** As displayed. */
  total_price: string;
  extracted_total_price?: number | null;
  /** e.g. `for 2 nights` */
  qualifier?: string;
  extracted_qualifier?: number;
  price_per_qualifier?: string;
  extracted_price_per_qualifier?: number | null;
  original_price?: string;
  extracted_original_price?: number;
  discount?: string;
  extracted_discount?: number;
  breakdown?: AirbnbPriceBreakdownItem[];
  /** Only with `include_taxes` and a tax line. */
  total_with_taxes?: string;
  extracted_total_with_taxes?: number | null;
  provenance: RateProvenance;
}

export interface AirbnbPriceBreakdownItem {
  description: string;
  price: string;
  extracted_price?: number | null;
}

/** One listing. Keys whose value would be null are omitted. */
export interface AirbnbProperty {
  position: number;
  id: string;
  title?: string;
  description?: string;
  link: string;
  booking_link: string;
  booking_token: string;
  rating?: number;
  reviews?: number;
  price?: AirbnbPrice;
  check_in_date?: string;
  check_out_date?: string;
  time_period?: string;
  accommodations?: string[];
  gps_coordinates?: AirbnbPropertyGpsCoordinates;
  /** Only present (as true) when advertised. */
  has_free_cancellation?: boolean;
  badges?: string[];
  images?: string[];
  distance?: string;
  extracted_distance?: number;
}

export interface AirbnbPropertyGpsCoordinates {
  latitude: number;
  longitude: number;
}

/** SERP-compatible Airbnb search response. */
export interface AirbnbSearchResponse {
  search_metadata: AirbnbSearchResponseSearchMetadata;
  /**
   * Echo of the effective request. Every value is a string; parameters that were not set are
   * omitted.
   */
  search_parameters: AirbnbSearchResponseSearchParameters;
  search_information: AirbnbSearchResponseSearchInformation;
  properties: AirbnbProperty[];
  /** Present only when another page exists. */
  pagination?: AirbnbSearchResponsePagination;
}

export interface AirbnbSearchResponseSearchMetadata {
  id: string;
  status: string;
  created_at: string;
  collection_id: string;
  observed_at: string;
  request_time_taken: number;
  parsing_time_taken: number;
  total_time_taken: number;
  request_url: string;
}

/**
 * Echo of the effective request. Every value is a string; parameters that were not set are
 * omitted.
 */
export interface AirbnbSearchResponseSearchParameters {
  engine: 'airbnb';
  airbnb_domain: string;
}

export interface AirbnbSearchResponseSearchInformation {
  query_displayed: string;
  results: string;
  check_in_date?: string;
  check_out_date?: string;
  time_period?: string;
  adults?: number;
  children?: number;
  infants?: number;
  pets?: number;
  /** e.g. `2 guests` or `Add guests`. */
  guests: string;
}

/** Present only when another page exists. */
export interface AirbnbSearchResponsePagination {
  next_page_token: string;
}

export interface SerpMoney {
  /** Display string, e.g. `$2,907`. Omitted when unknown. */
  price?: string;
  /** Omitted when unknown. */
  extracted_price?: number;
  extracted_price_before_taxes?: number | null;
  currency: string;
}

export interface SerpOfferRoom {
  name: string;
  link?: string | null;
  num_guests: number;
  price_per_night: SerpMoney;
  total_price: SerpMoney;
  is_suite: boolean;
  beds?: number | null;
  free_cancellation_until?: string | null;
  thumbnail?: string | null;
  provenance: RateProvenance;
}

export interface SerpOffer {
  /** Seller label (official offers use the hotel's rendered name). */
  source: string;
  raw_source: string;
  is_official: boolean;
  num_guests: number;
  room_id?: string | null;
  price_per_night: SerpMoney;
  total_price: SerpMoney;
  tax_basis: 'deeplink' | 'derived' | 'unknown';
  is_outlier: boolean;
  rooms: SerpOfferRoom[];
  is_featured: boolean;
  has_free_cancellation: boolean;
  free_cancellation_until?: string | null;
  free_cancellation_time?: string | null;
  price_derived_from_room: boolean;
  headline_price_total?: number | null;
  headline_price_before_taxes?: number | null;
  provenance: RateProvenance;
}

/** SERP-compatible `google_hotels_property` response. */
export interface SerpPropertyResponse {
  search_parameters: SerpPropertyResponseSearchParameters;
  property: SerpPropertyResponseProperty;
  meta: SerpPropertyResponseMeta;
}

export interface SerpPropertyResponseSearchParameters {
  engine: 'google_hotels_property';
  property_token: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  currency: string;
  gl: string;
  nights: number;
  /** Present only when `sources` was requested. */
  sources?: string[];
  /** Present only when `sources` was requested. */
  source_coverage?: string;
}

export interface SerpPropertyResponseProperty {
  property_token: string;
  name: string;
  hotel_class: string;
  hotel_class_stars?: number | null;
  rating?: number | null;
  reviews?: number | null;
  deal?: string | null;
  deal_description?: string | null;
  has_deal: boolean;
  price_insights: PriceInsights;
  all_offers: SerpOffer[];
  /** Offers Google rendered as featured cards. */
  featured_offers: SerpOffer[];
  /** Lowest all-in nightly price across offers. */
  price_per_night?: SerpPropertyResponsePropertyPricePerNight | null;
  /** Provenance of the lowest-priced offer. */
  provenance?: RateProvenance | null;
  currency_verified: boolean;
  requested_market: string;
  egress_market?: string | null;
  egress_geo_locked_ok: boolean;
  price_insights_market_verified: boolean;
  tax_profile?: SerpPropertyResponsePropertyTaxProfile | null;
}

export interface SerpPropertyResponsePropertyPricePerNight {
  price: string;
  extracted_price: number;
}

export interface SerpPropertyResponsePropertyTaxProfile {
  rate: number;
  confidence: 'high' | 'low' | 'none';
}

export interface SerpPropertyResponseMeta {
  elapsed_s: number;
  offers: number;
  priced: number;
  property_fetch: string;
  tax_profile_cache: string;
}

export interface SerpCalendarDay {
  date: string;
  /** The market-correct nightly figure (same as `rate` on `/v1/calendar`). */
  price: SerpCalendarDayPrice;
  /** Base + mandatory fees (SERP API basis). */
  extracted_price_before_taxes?: number | null;
  extracted_price_base?: number | null;
  extracted_price_total?: number | null;
  tax?: number | null;
  fees?: number | null;
  currency: string;
  rates_include_tax: boolean;
  provenance: CalendarRateProvenance;
}

/** The market-correct nightly figure (same as `rate` on `/v1/calendar`). */
export interface SerpCalendarDayPrice {
  price: string;
  extracted_price: number;
}

/** Response of `POST /v1/serp/google_hotels_calendar`. */
export interface SerpCalendarResponse {
  search_parameters: SerpCalendarResponseSearchParameters;
  /** One row per priced night. */
  calendar: SerpCalendarDay[];
  unavailable_dates: string[];
  tax_profile?: SerpCalendarResponseTaxProfile | null;
  meta: SerpCalendarResponseMeta;
}

export interface SerpCalendarResponseSearchParameters {
  engine: 'google_hotels_calendar';
  property_token: string;
  days: number;
  adults: number;
  currency: string;
  gl: string;
  los: number;
}

export interface SerpCalendarResponseTaxProfile {
  rate: number;
  confidence: 'high' | 'low' | 'none';
}

export interface SerpCalendarResponseMeta {
  /** Share of requested nights priced, 0-1. */
  coverage: number;
  collection_id: string;
  observed_at: string;
  elapsed_s: number;
  retries: number;
}

/** One flight: a single takeoff and landing. */
export interface FlightSegment {
  /** IATA code. */
  departure_airport: string;
  /** IATA code. */
  arrival_airport: string;
  /**
   * Airport-local wall-clock time as Google shows it, ISO 8601 without a UTC offset, e.g.
   * `2026-11-04T18:10:00`. Null when unknown.
   */
  departure_time?: string | null;
  /**
   * Airport-local wall-clock time as Google shows it, ISO 8601 without a UTC offset, e.g.
   * `2026-11-04T18:10:00`. Null when unknown.
   */
  arrival_time?: string | null;
  /** Marketing airline name (empty string when Google gives none). */
  airline: string;
  /** IATA code of the marketing airline. */
  airline_code?: string | null;
  /** Marketing carrier and number, e.g. `AC 874`. */
  flight_number?: string | null;
  /** Flight time, minutes. */
  duration_minutes?: number | null;
  /** e.g. `Airbus A330`. */
  aircraft?: string | null;
  cabin_class?: 'economy' | 'premium_economy' | 'business' | 'first' | null | null;
  departure_airport_name?: string | null;
  arrival_airport_name?: string | null;
  /**
   * The airline actually flying it when Google names one other than the marketing carrier, e.g.
   * `Endeavor Air DBA Delta Connection`.
   */
  operated_by?: string | null;
  /** Codeshare flight numbers the same flight is also sold under, e.g. `LH 6809`. */
  ticket_also_sold_by: string[];
  /** Seat pitch as Google shows it, e.g. `31 in`. */
  legroom?: string | null;
  legroom_category?: 'average' | 'below_average' | 'above_average' | null | null;
  /** Lands on a later calendar day than it departs (local times). */
  overnight: boolean;
  /**
   * Heuristic: departs 20:00-02:59 and lands 04:00-10:59 after the night (local times).
   * `overnight` is exact; this is not.
   */
  red_eye: boolean;
  /** Google's flag that this flight is often delayed by more than 30 minutes. */
  often_delayed_by_over_30_min: boolean;
  /** CO2e estimate for this flight, kilograms (rounded). */
  carbon_emissions_kg?: number | null;
  /**
   * Google's amenity lines, e.g. `Average legroom (31 in)`, `Free Wi-Fi`, `Wi-Fi for a fee`,
   * `In-seat power & USB outlets`, `Live TV`, `On-demand video`, `Stream media to your device`,
   * `Carbon emissions estimate: 325 kg`.
   */
  extensions: string[];
  /** Logo URL of the marketing airline. */
  airline_logo?: string | null;
}

/** One direction of travel, possibly with connections. */
export interface FlightLeg {
  /** Flights in order. */
  segments: FlightSegment[];
  /** IATA code. */
  departure_airport: string;
  /** IATA code. */
  arrival_airport: string;
  /**
   * Airport-local wall-clock time as Google shows it, ISO 8601 without a UTC offset, e.g.
   * `2026-11-04T18:10:00`. Present only when known.
   */
  departure_time?: string;
  /**
   * Airport-local wall-clock time as Google shows it, ISO 8601 without a UTC offset, e.g.
   * `2026-11-04T18:10:00`. Present only when known.
   */
  arrival_time?: string;
  /** Door-to-door travel time including layovers, minutes. */
  duration_minutes?: number | null;
  stops: number;
  /** IATA codes of the connection airports. */
  layover_airports: string[];
  /** `stops` is 0. */
  is_direct: boolean;
  layovers: FlightLayover[];
  /** Airline names Google lists for this leg. */
  airlines: string[];
}

/**
 * One option for the leg being chosen. A one-way option is the whole trip; on a round trip or
 * multi-city trip each option is priced for the whole trip and carries `departure_token` (more
 * legs to choose) or `booking_token` (last leg).
 */
export interface FlightItinerary {
  /**
   * The leg chosen in this call (one entry). Earlier legs are not repeated;
   * `/v1/serp/google_flights_booking` returns every leg.
   */
  legs: FlightLeg[];
  /**
   * Google's displayed whole amount for the whole trip (every leg, all passengers), in `currency`.
   * Google rounds up (527 where the exact fare is 526.19; see `price_exact`). When `priced_in` is
   * set, the amount is in that currency instead.
   */
  price?: number | null;
  /** The requested currency. */
  currency: string;
  /** `price` with its currency symbol, e.g. `$527`. Null when `price` is null or `priced_in` is set. */
  display_price?: string | null;
  /**
   * Pass to `POST /v1/serp/google_flights_booking` for sellers, prices and booking links. Set only
   * on complete itineraries (one-way options, and the options of a trip's last leg); null when
   * `departure_token` is set. Compatibility: until 2026-09-30 this field held Google's raw price
   * token on every itinerary; that value is now `price_token`.
   */
  booking_token?: string | null;
  /** Google Flights booking page for the complete itinerary. Set together with `booking_token`. */
  booking_url?: string | null;
  /**
   * CO2e estimate for this itinerary, kilograms (rounded). `carbon_emissions` has the same figure
   * in grams.
   */
  carbon_emissions_kg?: number | null;
  /** e.g. `19% lower than typical` or `typical for this route`. */
  carbon_emissions_comparison?: string | null;
  /** `one_way`, `round_trip` or `multi_city`. */
  trip_type: 'one_way' | 'round_trip' | 'multi_city';
  /** Stops across `legs`. */
  total_stops: number;
  /** `total_stops` is 0. */
  is_direct: boolean;
  /**
   * Pass to `POST /v1/serp/google_flights_return` for the next leg's options after choosing this
   * one. Set while legs remain to choose (round-trip outbound, multi-city legs before the last);
   * null when `booking_token` is set. Self-contained: nothing else is needed with it.
   */
  departure_token?: string | null;
  /**
   * Google Flights page for this option: the search page with the earlier legs chosen, or the
   * booking page once every leg is chosen.
   */
  google_flights_url?: string | null;
  /** `best` (Google's top flights) or `other`. Every option is `other` when `sort_by` is not `top_flights`. */
  group: 'best' | 'other';
  /**
   * Price with minor units, from Google's price token (526.19 where `price` is 527). Null when the
   * token has no amount or is in another currency.
   */
  price_exact?: number | null;
  /**
   * Google's own opaque price token for this option, on every itinerary (returned as
   * `booking_token` until 2026-09-30). Usable as an itinerary key; no endpoint takes it.
   */
  price_token?: string | null;
  /**
   * Set only when Google priced this option in another currency than requested: that ISO 4217
   * code. `price` is then in this currency and `warnings` says so.
   */
  priced_in?: string | null;
  /** Null when Google gives no estimate. */
  carbon_emissions?: FlightCarbonEmissions | null;
  /** Sum of the legs' door-to-door durations, minutes; null when one is unknown. */
  total_duration_minutes?: number | null;
  /** Carry-on bags included in the fare, as Google states it; null when not stated. */
  carry_on_bags_included?: number | null;
  /** Checked bags included in the fare, as Google states it; null when not stated. */
  checked_bags_included?: number | null;
  /** Logo URL of the main airline; null when several airlines share the itinerary. */
  airline_logo?: string | null;
}

/** Response of `POST /v1/serp/google_flights`. */
export interface FlightsSearchResponse {
  /** Echo of the request's `departure`. */
  departure_airport: string;
  /** Echo of the request's `arrival`. */
  arrival_airport: string;
  /** Date of the leg these options are for. */
  departure_date: string;
  /** Present only for round trips. */
  return_date?: string;
  /** The requested currency. */
  currency: string;
  adults: number;
  /** Options for the leg being chosen: Google's best flights first, then the others. */
  itineraries: FlightItinerary[];
  /** Time Google took to answer, seconds. */
  elapsed_s: number;
  /** Lowest `price` in `itineraries`; null when none is priced. */
  cheapest_price?: number | null;
  /** `one_way`, `round_trip` or `multi_city`. */
  trip_type: 'one_way' | 'round_trip' | 'multi_city';
  /**
   * Which leg these options are for: 0 = first (outbound), 1 = return or second multi-city leg,
   * and so on.
   */
  leg_index: number;
  /** Legs in the trip: 1 one-way, 2 round trip, 2-5 multi-city. */
  legs_total: number;
  /** Number of entries in `itineraries`. */
  itinerary_count: number;
  /** How many `itineraries` have `group: best`. */
  best_count: number;
  /**
   * Null when Google gives none (some filtered searches). Omitted when `itineraries` is empty;
   * that answer is not billed.
   */
  price_insights?: FlightPriceInsights | null;
  /**
   * Airlines and alliances Google offers as filters for this search; the codes work in
   * `include_airlines`.
   */
  airlines_available: FlightsSearchResponseAirlinesAvailableItem[];
  /** Google Flights search page for this trip. */
  google_flights_url: string;
  /** `rpc` normally; `html` when the results came from Google's server-rendered page fallback, which holds only Google's first screen of results (about 8-10 itineraries). */
  source: 'rpc' | 'html';
  /**
   * Notices about this answer, e.g. that Google priced some options in another currency (see each
   * itinerary's `priced_in`). Empty when none.
   */
  warnings?: string[];
}

export interface FlightsSearchResponseAirlinesAvailableItem {
  /** IATA airline code, or `STAR_ALLIANCE` / `SKYTEAM` / `ONEWORLD`. */
  code: string;
  name?: string | null;
  type: 'alliance' | 'airline';
}

export interface FlightsCalendarPrice {
  departure_date: string;
  /** Present only for round trips. */
  return_date?: string;
  /**
   * Cheapest fare Google shows for this date combination (whole trip), in `currency`; null when
   * unpriced.
   */
  price?: number | null;
  currency: string;
  /** `price` with its currency symbol, e.g. `$245`. */
  display_price?: string | null;
  /** `price` is not null. */
  is_priced: boolean;
}

/** Response of `POST /v1/serp/google_flights_calendar`. */
export interface FlightsCalendarResponse {
  /** Echo of the request's `departure`. */
  departure_airport: string;
  /** Echo of the request's `arrival`. */
  arrival_airport: string;
  currency: string;
  adults: number;
  trip_type: 'one_way' | 'round_trip';
  /** One row per date combination in the window. */
  prices: FlightsCalendarPrice[];
  /** Seconds. */
  elapsed_s: number;
  /** Lowest `price` in `prices`. */
  cheapest_price?: number | null;
  /** `priced/total`, e.g. `14/15` (a string here). */
  coverage: string;
}

export type AirbnbCalendarPriceStatus = 'priced' | 'not_sampled' | 'quote_cap_reached' | 'not_requested' | 'unavailable' | 'past' | 'check_in_not_allowed' | 'check_out_not_allowed' | 'stay_blocked' | 'stay_exceeds_max_nights' | 'quote_refused' | 'no_price' | 'quote_failed' | 'quote_skipped';

/** Counts over the returned days, and the spread of quoted nightly prices. */
export interface AirbnbCalendarSummary {
  /** Days returned. */
  days: number;
  /** Days whose night is open. */
  available: number;
  /** Days Airbnb allows arriving on. */
  available_for_checkin: number;
  /** Days Airbnb marks bookable. */
  bookable: number;
  /** Days with a quoted price (each is charged 1 credit). */
  priced: number;
  /** Lowest `price_per_night` among priced days. Present only when at least one day was priced. */
  min_price_per_night?: number;
  /** Highest `price_per_night` among priced days. Present only when at least one day was priced. */
  max_price_per_night?: number;
  /**
   * Median `price_per_night` among priced days, 2 decimals. Present only when at least one day was
   * priced.
   */
  median_price_per_night?: number;
  /** Number of days per `price_status` value, keys sorted; only statuses that occur are present. */
  price_status: AirbnbCalendarSummaryPriceStatus;
}

/** Number of days per `price_status` value, keys sorted; only statuses that occur are present. */
export interface AirbnbCalendarSummaryPriceStatus {
  priced?: number;
  not_sampled?: number;
  quote_cap_reached?: number;
  not_requested?: number;
  unavailable?: number;
  past?: number;
  check_in_not_allowed?: number;
  check_out_not_allowed?: number;
  stay_blocked?: number;
  stay_exceeds_max_nights?: number;
  quote_refused?: number;
  no_price?: number;
  quote_failed?: number;
  quote_skipped?: number;
}

/** One line of Airbnb's price breakdown. */
export interface AirbnbCalendarPriceLine {
  /**
   * Line label as Airbnb shows it, e.g. `2 nights x $178.00 CAD`, `Long stay discount`, `Taxes`,
   * `Total`.
   */
  description: string;
  /** Amount as displayed, e.g. `$356.00 CAD`. */
  price: string;
  /** Signed amount (discounts are negative). Omitted when the amount can't be read. */
  extracted_price?: number;
  /** Line type. */
  kind: 'nights' | 'discount' | 'fee' | 'tax' | 'total' | 'other';
}

/**
 * Airbnb's quote for one stay checking in on this date, as the listing page's booking sidebar
 * shows it.
 */
export interface AirbnbCalendarPrice {
  /**
   * Airbnb's own nightly figure for the quoted stay (the `N nights x $X` line): all-in, with
   * cleaning and service fees folded in, before taxes. It depends on the stay length, so read it
   * with `check_in`, `check_out` and `nights`.
   */
  price_per_night: number;
  /**
   * Currency Airbnb priced the quote in (ISO 4217). Omitted when it can't be read from the price
   * text.
   */
  currency?: string;
  /** Check-in of the quoted stay (this date). */
  check_in: string;
  /** Check-out of the quoted stay. */
  check_out: string;
  /**
   * Nights in the quoted stay: `stay_nights`, or the date's minimum stay when that is longer or
   * `stay_nights` was omitted.
   */
  nights: number;
  /**
   * Exact subtotal of the nightly line (`nights` x nightly rate). Omitted when the amount can't be
   * read.
   */
  accommodation?: number;
  /**
   * Total discount as a positive amount (e.g. a long-stay discount). Present only when the quote
   * has a discount line.
   */
  discount?: number;
  /**
   * Sum of separately listed fee lines. Present only when Airbnb itemizes fees; `price_basis` is
   * then `nightly_before_listed_fees_and_taxes`.
   */
  fees?: number;
  /** Sum of tax lines. Present only when Airbnb itemizes taxes. */
  taxes?: number;
  /** Stay total including taxes, from the quote's Total line. Present only when the quote has one. */
  total?: number;
  /** Nightly figure as displayed, e.g. `$178.00 CAD`. */
  price_per_night_text: string;
  /** Total line as displayed. Present only when the quote has one. */
  total_text?: string;
  /**
   * Headline price Airbnb shows for the stay, rounded as displayed (e.g. `$424 CAD`). Present only
   * when shown.
   */
  display_total?: string;
  /**
   * What `price_per_night` includes. `nightly_all_in_before_taxes`: fees folded in, taxes
   * separate. `nightly_before_listed_fees_and_taxes`: the quote itemized a fee line, so those fees
   * are in `fees`, not in the nightly figure.
   */
  price_basis: 'nightly_all_in_before_taxes' | 'nightly_before_listed_fees_and_taxes';
  /**
   * Airbnb's price display style for the quote, e.g. `REGULATED_TOTAL`. Present only when Airbnb
   * returns one.
   */
  display_style?: string;
  /** Airbnb's price lines in display order. */
  breakdown: AirbnbCalendarPriceLine[];
  provenance: RateProvenance;
}

/** One calendar date with Airbnb's rules and, when priced, the quoted stay. */
export interface AirbnbCalendarDay {
  /** Calendar date; the night starts on this date. */
  date: string;
  /** The night is open (not booked or blocked). */
  available: boolean;
  /** Airbnb allows arriving on this date. */
  available_for_checkin: boolean;
  /** Airbnb allows departing on this date. */
  available_for_checkout: boolean;
  /** Airbnb's bookable flag for this date. */
  bookable: boolean;
  /** Minimum stay for a check-in on this date. Present only when Airbnb reports it. */
  min_nights?: number;
  /** Maximum stay for a check-in on this date. Present only when Airbnb reports it. */
  max_nights?: number;
  /**
   * Arrival restriction for this date. Present only when Airbnb returns arrival/departure rules
   * for it.
   */
  closed_to_arrival?: boolean;
  /**
   * Departure restriction for this date. Present only when Airbnb returns arrival/departure rules
   * for it.
   */
  closed_to_departure?: boolean;
  /** Present unless `price_nights` is `none`. */
  price_status?: AirbnbCalendarPriceStatus;
  /**
   * Reason behind `quote_refused` (Airbnb's message), `no_price`, `quote_failed` or
   * `quote_skipped` (`deadline_exceeded` or `stopped_after_failures`). Present only when there is
   * one.
   */
  price_error?: string;
  /** Present only when `price_status` is `priced`. */
  price?: AirbnbCalendarPrice;
}

/**
 * Listing facts gathered along the way: `constant_min_nights` from the calendar, capacity and
 * guest policy from the price quotes, and the rest from one extra request with `include_listing:
 * true`. Unknown keys are omitted.
 */
export interface AirbnbCalendarListing {
  /** Minimum stay that applies to every date, when Airbnb reports one. */
  constant_min_nights?: number;
  /** Guest capacity. */
  max_guests?: number;
  pets_allowed?: boolean;
  children_allowed?: boolean;
  infants_allowed?: boolean;
  /**
   * Airbnb's guest-policy sentence, e.g. `This place has a maximum of 2 guests, not including
   * infants.`
   */
  guest_policy?: string;
  /** Listing title. Only with `include_listing`. */
  title?: string;
  /** Airbnb property type, e.g. `PRIVATE_SUITE`. Only with `include_listing`. */
  property_type?: string;
  /** Airbnb space type, e.g. `ENTIRE_HOME`. Only with `include_listing`. */
  room_type?: string;
  /** Displayed location, e.g. `Toronto`. Only with `include_listing`. */
  location?: string;
  /** Summary items, e.g. `Entire guest suite`, `1 bed`, `1 bath`. Only with `include_listing`. */
  overview?: string[];
  /** Average rating. Only with `include_listing`. */
  rating?: number;
  /** Review count. Only with `include_listing`. */
  reviews?: number;
  /** Only with `include_listing`. */
  is_guest_favorite?: boolean;
  /** Only with `include_listing`. */
  is_luxe?: boolean;
  /** Only with `include_listing`. */
  gps_coordinates?: AirbnbCalendarListingGpsCoordinates;
}

/** Only with `include_listing`. */
export interface AirbnbCalendarListingGpsCoordinates {
  latitude: number;
  longitude: number;
}

export interface AirbnbCalendarMetadata {
  /** Shared by every price in this response (`ratecol_...`). */
  collection_id: string;
  /** UTC observation time, ISO-8601. */
  observed_at: string;
  /** Upstream requests made, including retried attempts. */
  upstream_requests: number;
  /** Stays planned for quoting (skipped quotes included). */
  price_quotes: number;
  /**
   * Seconds spent in upstream requests, summed. Quotes run in parallel, so this can exceed
   * `total_time_taken`.
   */
  request_time_taken: number;
  /** Seconds spent parsing the calendar. */
  parsing_time_taken: number;
  /** End-to-end seconds for this request. */
  total_time_taken: number;
}

/** Response of `POST /v1/airbnb/calendar`. */
export interface AirbnbCalendarResponse {
  /** Airbnb listing id. */
  listing_id: string;
  /** Listing URL on `airbnb_domain`. */
  link: string;
  airbnb_domain: string;
  /**
   * Currency of the quoted prices: the one Airbnb priced in, else the requested `currency`.
   * Omitted when neither is known (no `currency` sent and no day priced).
   */
  currency?: string;
  /** Present only when `currency` was sent. */
  requested_currency?: string;
  /** Party the quotes were priced for. */
  guests: AirbnbCalendarResponseGuests;
  /** Effective first month (defaults to the current UTC month). */
  start_month: number;
  /** Effective year of `start_month`. */
  start_year: number;
  months: number;
  price_nights: 'none' | 'sample' | 'all';
  /** Present only when `stay_nights` was sent. */
  stay_nights?: number;
  /**
   * Quote budget that applied: the requested `max_price_quotes` or the mode default (12 for
   * `sample`, 92 for `all`), capped at 92 and at 31 x `months`; 0 with `price_nights: none`.
   */
  max_price_quotes: number;
  /** Present only when at least one listing fact is known. */
  listing?: AirbnbCalendarListing;
  summary: AirbnbCalendarSummary;
  /** One row per date of the requested months, in date order. */
  days: AirbnbCalendarDay[];
  metadata: AirbnbCalendarMetadata;
  /**
   * Things worth checking: refused, failed or skipped quotes, a currency other than the one asked
   * for, stays quoted longer than `stay_nights`, missing listing details. Present only when there
   * is at least one.
   */
  warnings?: string[];
}

/** Party the quotes were priced for. */
export interface AirbnbCalendarResponseGuests {
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

/**
 * Airbnb's quote for one stay checking in on this date, in the standard SERP API Airbnb search
 * price vocabulary.
 */
export interface AirbnbAvailabilityPrice {
  /** Check-in of the quoted stay (this date). */
  check_in_date: string;
  /** Check-out of the quoted stay. */
  check_out_date: string;
  /** Currency Airbnb priced the quote in. Omitted when it can't be read from the price text. */
  currency?: string;
  /**
   * Airbnb's nightly figure for the quoted stay as displayed, e.g. `$178.00 CAD`: all-in, with
   * cleaning and service fees folded in, before taxes.
   */
  price_per_night: string;
  /** `price_per_night` as a number. */
  extracted_price_per_night: number;
  /**
   * Headline price Airbnb shows for the stay, e.g. `$424 CAD`; falls back to the Total line.
   * Omitted when neither exists.
   */
  total_price?: string;
  /** `total_price` as a number (rounded as displayed); falls back to `extracted_total_with_taxes`. Omitted when neither exists. */
  extracted_total_price?: number;
  /** e.g. `for 2 nights`. */
  qualifier: string;
  /** Nights in the quoted stay. */
  extracted_qualifier: number;
  /** Airbnb's nightly line, e.g. `2 nights x $178.00 CAD`. */
  price_per_qualifier: string;
  /** Nightly figure; same as `extracted_price_per_night`. */
  extracted_price_per_qualifier: number;
  /** Total line as displayed, taxes included. Present only when the quote has one. */
  total_with_taxes?: string;
  /** `total_with_taxes` as a number. Present only when the quote has one. */
  extracted_total_with_taxes?: number;
  /** Airbnb's price lines in display order. */
  breakdown: AirbnbAvailabilityPriceBreakdownItem[];
  provenance: RateProvenance;
}

export interface AirbnbAvailabilityPriceBreakdownItem {
  description: string;
  /** As displayed. */
  price: string;
  /** Signed amount (discounts are negative); null when it can't be read. */
  extracted_price?: number | null;
}

/**
 * One calendar date. The standard SERP API fields, plus `price_status` and `price` when prices
 * were requested.
 */
export interface AirbnbAvailabilityDay {
  /** Calendar date; the night starts on this date. */
  date: string;
  /** The night is open (not booked or blocked). */
  is_available: boolean;
  /** Airbnb allows arriving on this date. */
  is_available_for_checkin: boolean;
  /** Airbnb allows departing on this date. */
  is_available_for_checkout: boolean;
  is_bookable: boolean;
  /** Minimum stay for a check-in on this date. Present only when Airbnb reports it. */
  min_nights?: number;
  /** Maximum stay for a check-in on this date. Present only when Airbnb reports it. */
  max_nights?: number;
  /** Present only when `price_nights` isn't `none`. */
  price_status?: AirbnbCalendarPriceStatus;
  /** Present only when `price_status` is `priced`. */
  price?: AirbnbAvailabilityPrice;
}

export interface AirbnbAvailabilityMonth {
  year: number;
  /** 1-12. */
  month: number;
  /** In date order. */
  days: AirbnbAvailabilityDay[];
}

/** Response of `POST /v1/serp/airbnb_property_availability_calendar`. */
export interface AirbnbAvailabilityCalendarResponse {
  search_metadata: AirbnbAvailabilityCalendarResponseSearchMetadata;
  /** Echo of the effective request. */
  search_parameters: AirbnbAvailabilityCalendarResponseSearchParameters;
  /** One entry per requested month, in order. */
  months: AirbnbAvailabilityMonth[];
  /** Present only when `price_nights` isn't `none`. */
  price_summary?: AirbnbCalendarSummary;
  /**
   * Things worth checking: refused, failed or skipped quotes, a currency other than the one asked
   * for, stays quoted longer than `stay_nights`. Present only when there is at least one.
   */
  warnings?: string[];
}

export interface AirbnbAvailabilityCalendarResponseSearchMetadata {
  id: string;
  status: 'Success';
  /** UTC, ISO-8601. */
  created_at: string;
  /**
   * Seconds spent in upstream requests, summed; can exceed `total_time_taken` because quotes run
   * in parallel.
   */
  request_time_taken: number;
  parsing_time_taken: number;
  total_time_taken: number;
  /** Listing URL. */
  request_url: string;
  /** Shared by every price in this response (`ratecol_...`). */
  collection_id: string;
  /** UTC observation time, ISO-8601. */
  observed_at: string;
  /** Upstream requests made: 1 for the calendar plus one per quote attempt. */
  upstream_requests: number;
}

/** Echo of the effective request. */
export interface AirbnbAvailabilityCalendarResponseSearchParameters {
  engine: 'airbnb_property_availability_calendar';
  airbnb_domain: string;
  property_id: string;
  /** Effective first month (defaults resolved). */
  start_month: number;
  start_year: number;
  months: number;
  /** Present only when sent. */
  currency?: string;
  /** Present only when `price_nights` isn't `none`. */
  adults?: number;
  /** Present only when non-zero and `price_nights` isn't `none`. */
  children?: number;
  /** Present only when non-zero and `price_nights` isn't `none`. */
  infants?: number;
  /** Present only when non-zero and `price_nights` isn't `none`. */
  pets?: number;
  /** Present only when not `none`. */
  price_nights?: 'sample' | 'all';
  /** As sent. Present only when sent and `price_nights` isn't `none`. */
  max_price_quotes?: number;
  /** Present only when sent and `price_nights` isn't `none`. */
  stay_nights?: number;
}

export interface ExpediaSearchMatch {
  /**
   * Numeric Expedia id (digits); pass as `property_id` to `POST /v1/ota/expedia` or as
   * `expedia_property_id` to `POST /v1/ota/compare`. Matches the Hotels.com id only for newer
   * properties.
   */
  property_id: string;
  name: string;
  city: string;
  address: string;
  country: string;
  /** Expedia property page, `https://<host>/h<property_id>.Hotel-Information`. */
  url: string;
  rank: number;
  score: number;
  name_score: number;
  identity_score: number;
  match_score: number;
  confidence: 'high' | 'medium' | 'low';
  winner_reason: string;
  /** Present only when `city` was supplied. */
  city_score?: number;
  /** Present only when the source returned coordinates. */
  coordinates?: ExpediaSearchMatchCoordinates;
}

/** Present only when the source returned coordinates. */
export interface ExpediaSearchMatchCoordinates {
  latitude: number;
  longitude: number;
}

/** Response of `POST /v1/ota/expedia/search`. */
export interface ExpediaSearchResponse {
  search_parameters: ExpediaSearchResponseSearchParameters;
  /** `matched` only when the top candidate clears the identity threshold and margin. */
  search_status: 'matched' | 'ambiguous' | 'not_found';
  /** Safe to store; null unless `search_status` is `matched`. */
  recommended_match?: ExpediaSearchMatch | null;
  warnings: string[];
  /** Candidates, best first, for manual review. */
  matches: ExpediaSearchMatch[];
  meta: ExpediaSearchResponseMeta;
}

export interface ExpediaSearchResponseSearchParameters {
  engine: 'expedia_search';
  name: string;
  city: string;
  /** Point-of-sale searched: `US` (www.expedia.com) or `CA` (www.expedia.ca). */
  market: string;
  limit: number;
}

export interface ExpediaSearchResponseMeta {
  source: 'expedia';
  matches: number;
  selection_method: string;
  match_threshold: number;
  match_margin: number;
  elapsed_s: number;
}

/**
 * One bookable price: a rate plan under one payment model. `provenance.price_basis` is
 * `stay_total_including_taxes_and_fees`, `stay_total_fees_included` or `stay_total`.
 */
export interface ExpediaOffer {
  /** Expedia rate-plan id. */
  plan_id: string;
  room_type_id: string;
  /**
   * Stay total for all nights, as the source states it; `taxes_and_fees_included` /
   * `fees_included` repeat its label. Null when the plan carried no price.
   */
  total?: number | null;
  /** Average nightly price before taxes and fees; Expedia rounds it to whole units. */
  nightly?: number | null;
  /**
   * Derived, not read from the source: `total - nightly × nights`, set only when
   * `taxes_and_fees_included` is true. Accurate to within `nights` currency units because
   * `nightly` is rounded; taxes and fees are not itemised. See `taxes_and_fees_provenance`.
   */
  taxes_and_fees?: number | null;
  /** ISO 4217 code read back from the reply. */
  currency: string;
  /** Total as displayed, e.g. `$635 total`. */
  total_text: string;
  /** Nightly price as displayed, e.g. `$509 nightly`. */
  nightly_text: string;
  /**
   * True when the source labels the total "Total with taxes and fees". Null means no such label
   * was shown, not that taxes are excluded.
   */
  taxes_and_fees_included?: boolean | null;
  /** True when the source labels the total "All fees included". Null means no such label was shown. */
  fees_included?: boolean | null;
  /** `PAY_NOW`, `PAY_LATER` or `PAY_LATER_WITH_DEPOSIT`; empty when not stated. A plan sold both ways is two offers. */
  payment_model: 'PAY_NOW' | 'PAY_LATER' | 'PAY_LATER_WITH_DEPOSIT' | '';
  /** True when the property collects payment; null when not stated. */
  hotel_collect?: boolean | null;
  /** True when booking the plan requires signing in as a member. */
  member_only: boolean;
  /**
   * Tri-state, from the room card's cancellation option: true = refundable / free cancellation,
   * false = non-refundable, null = not stated (not the same as non-refundable).
   */
  refundable?: boolean | null;
  /**
   * Cancellation option as displayed, e.g. `Fully refundable before Nov 14`; for display only, use
   * `refundable`. Empty when not stated.
   */
  cancellation_text: string;
  /** Add-on code, e.g. `breakfast`, `breakfast-for-two`; null for no extras or when not stated. */
  extras?: string | null;
  /** Add-on as displayed, e.g. `No extras`; empty when not stated. */
  extras_text: string;
  /** Struck-through comparison price as displayed; empty when none. */
  strikeout_text: string;
  /**
   * Source inventory type, e.g. `MERCHANT`, `TRIPCOM`, `DIRECT_AGENCY`, `VRBO`; empty when not
   * stated.
   */
  inventory_type: string;
  /** `EXPEDIA_COLLECT` or `HOTEL_COLLECT`; empty when not stated. */
  business_model: string;
  /** Highlighted plan messages, e.g. `Reserve now, pay deposit`; usually empty for hotel rooms. */
  messages: string[];
  provenance: RateProvenance;
  /**
   * Provenance of `taxes_and_fees` (`price_basis: taxes_and_fees_combined`, `derivation:
   * total_minus_nightly_times_nights`); null when `taxes_and_fees` is null.
   */
  taxes_and_fees_provenance?: RateProvenance | null;
}

export interface ExpediaRoom {
  /**
   * Room type id. A vacation rental listed on Expedia is one room with `unit_id` = `property_id`
   * and name `entire unit`.
   */
  unit_id: string;
  /** Room name as displayed, e.g. `Room, 1 King Bed`. */
  name: string;
  /** Lowest `total` among this room's offers; null when none priced. */
  cheapest_total?: number | null;
  offers: ExpediaOffer[];
}

/** Response of `POST /v1/ota/expedia`. */
export interface ExpediaRatesResponse {
  search_parameters: ExpediaRatesResponseSearchParameters;
  property: ExpediaRatesResponseProperty;
  /** Every room type with its offers. Empty when the request set `rooms: false`. */
  rooms: ExpediaRoom[];
  meta: ExpediaRatesResponseMeta;
}

export interface ExpediaRatesResponseSearchParameters {
  engine: 'expedia_property';
  property_id: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  /** `US` or `CA`. */
  market: string;
  /** The market's currency (`USD` for `US`, `CAD` for `CA`). */
  currency: string;
  /** Whether room types and rate plans were requested. */
  rooms: boolean;
}

export interface ExpediaRatesResponseProperty {
  property_id: string;
  /**
   * Headline stay total for all nights; see `basis` and `taxes_and_fees_included`. Null when
   * nothing priced.
   */
  total?: number | null;
  /** Headline nightly price, before taxes and fees (Expedia rounds it to whole units). */
  price_per_night?: number | null;
  /**
   * Where the headline comes from: `sticky_bar` (the page's own headline price, read by its
   * labels) or `cheapest_offer` (the cheapest priced offer). Null when nothing priced.
   */
  basis?: 'sticky_bar' | 'cheapest_offer' | null | null;
  /** Headline total as displayed; empty when not shown. */
  total_text: string;
  /** Headline nightly price as displayed; empty when not shown. */
  nightly_text: string;
  /**
   * True when the headline total is labelled "with taxes and fees"; null when no such label was
   * shown.
   */
  taxes_and_fees_included?: boolean | null;
  /**
   * True when the headline total is labelled "All fees included"; null when no such label was
   * shown.
   */
  fees_included?: boolean | null;
  /** Currency the point-of-sale actually priced in. */
  currency: string;
  /** Whether `currency` equals the market's currency. */
  currency_verified: boolean;
  /** False when nothing is bookable for this stay as asked. */
  available: boolean;
  /**
   * Expedia's own message when it says why the stay cannot be booked, e.g. `This property requires
   * you to stay at least 4 nights`. Null otherwise; `available` can be false with a null reason
   * when nothing priced.
   */
  unavailable_reason?: string | null;
  /** Lowest offer `total` across `rooms`; null when `rooms` was false or no offer priced. */
  cheapest_total?: number | null;
  provenance: RateProvenance;
}

export interface ExpediaRatesResponseMeta {
  source: 'expedia';
  collection_id: string;
  observed_at: string;
  nights: number;
  elapsed_s: number;
  /** 0 when `rooms` was false. */
  room_types: number;
  /** Offers across all rooms; 0 when `rooms` was false. */
  offers: number;
  /** Always false: the display basis differs by market. */
  comparable_across_markets: boolean;
}

export interface VrboListing {
  /** Numeric Vrbo property id; pass as `property_id` to `POST /v1/ota/vrbo`. */
  property_id: string;
  /** Id in the listing's Vrbo URL, e.g. `20218736ha`; empty when the card carried no listing link. */
  listing_id: string;
  name: string;
  /** Card details joined with ` · `, e.g. `House · 4 bedrooms · 4 Queen Beds`. */
  summary: string;
  /** `https://www.vrbo.com/<listing_id>`; empty when `listing_id` is empty. */
  url: string;
  /** Vrbo's nightly price, to the cent. Null when the card's price carried no recognised label. */
  nightly?: number | null;
  /** Stay total for all nights; null when the card did not state one. */
  total?: number | null;
  currency: string;
  /** As displayed, e.g. `$462`. */
  nightly_text: string;
  /** As displayed, e.g. `$1,386 for 3 nights`. */
  total_text: string;
  /** True when Vrbo labels the price "All fees included"; null when no such label was shown. */
  fees_included?: boolean | null;
  /** True when labelled as including taxes and fees; null when no such label was shown. */
  taxes_and_fees_included?: boolean | null;
  /** 0-based position in Vrbo's recommended order. */
  rank: number;
  provenance: RateProvenance;
}

/** Response of `POST /v1/ota/vrbo/search`. */
export interface VrboSearchResponse {
  search_parameters: VrboSearchResponseSearchParameters;
  summary: VrboSearchResponseSummary;
  /** At most `limit` listings, in Vrbo's recommended order; sponsored placements are skipped. */
  listings: VrboListing[];
  meta: VrboSearchResponseMeta;
}

export interface VrboSearchResponseSearchParameters {
  engine: 'vrbo_search';
  destination: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  /** `US`. */
  market: string;
  /** The market's currency (`USD`). */
  currency: string;
  limit: number;
}

export interface VrboSearchResponseSummary {
  /** Total listings Vrbo matched for the destination and dates. */
  matched_properties?: number | null;
  /** Vrbo's heading, e.g. `Search results showing 359 properties in ...`. */
  results_heading?: string | null;
}

export interface VrboSearchResponseMeta {
  source: 'vrbo';
  listings: number;
  collection_id: string;
  observed_at: string;
  elapsed_s: number;
}

/** One bookable price for the rental: a rate plan under one payment model. */
export interface VrboOffer {
  /** Vrbo rate-plan id. */
  plan_id: string;
  room_type_id: string;
  /**
   * Stay total for all nights, Vrbo's own figure; `fees_included` repeats its "All fees included"
   * label. Cleaning and service fees and taxes are not itemised.
   */
  total?: number | null;
  /** Vrbo's nightly price. */
  nightly?: number | null;
  /**
   * Derived, not read from the source: `total - nightly × nights`, set only when
   * `taxes_and_fees_included` is true. Accurate to within `nights` currency units because
   * `nightly` is rounded; taxes and fees are not itemised. See `taxes_and_fees_provenance`.
   */
  taxes_and_fees?: number | null;
  /** ISO 4217 code read back from the reply. */
  currency: string;
  /** Total as displayed, e.g. `$635 total`. */
  total_text: string;
  /** Nightly price as displayed, e.g. `$509 nightly`. */
  nightly_text: string;
  /**
   * True when the source labels the total "Total with taxes and fees". Null means no such label
   * was shown, not that taxes are excluded.
   */
  taxes_and_fees_included?: boolean | null;
  /** True when the source labels the total "All fees included". Null means no such label was shown. */
  fees_included?: boolean | null;
  /** `PAY_NOW`, `PAY_LATER` or `PAY_LATER_WITH_DEPOSIT`; empty when not stated. A plan sold both ways is two offers. */
  payment_model: 'PAY_NOW' | 'PAY_LATER' | 'PAY_LATER_WITH_DEPOSIT' | '';
  /** True when the property collects payment; null when not stated. */
  hotel_collect?: boolean | null;
  /** True when booking the plan requires signing in as a member. */
  member_only: boolean;
  /** Always null on Vrbo: refundability is not read, rather than guessed. */
  refundable?: boolean | null;
  /** Always empty on Vrbo. */
  cancellation_text: string;
  /** Always null on Vrbo. */
  extras?: string | null;
  /** Always empty on Vrbo. */
  extras_text: string;
  /** Struck-through comparison price as displayed; empty when none. */
  strikeout_text: string;
  /**
   * Source inventory type, e.g. `MERCHANT`, `TRIPCOM`, `DIRECT_AGENCY`, `VRBO`; empty when not
   * stated.
   */
  inventory_type: string;
  /** `EXPEDIA_COLLECT` or `HOTEL_COLLECT`; empty when not stated. */
  business_model: string;
  /**
   * Vrbo's highlighted messages for the plan, e.g. `Reserve now, pay deposit`, `Your dates are
   * available`.
   */
  messages: string[];
  provenance: RateProvenance;
  /**
   * Provenance of `taxes_and_fees` (`price_basis: taxes_and_fees_combined`, `derivation:
   * total_minus_nightly_times_nights`); null when `taxes_and_fees` is null.
   */
  taxes_and_fees_provenance?: RateProvenance | null;
}

/** Response of `POST /v1/ota/vrbo`. */
export interface VrboQuoteResponse {
  search_parameters: VrboQuoteResponseSearchParameters;
  property: VrboQuoteResponseProperty;
  /** Every rate plan for the rental. */
  offers: VrboOffer[];
  meta: VrboQuoteResponseMeta;
}

export interface VrboQuoteResponseSearchParameters {
  engine: 'vrbo_property';
  /** The property id quoted (resolved from `listing_id` when only that was sent). */
  property_id: string;
  /** Present only when `listing_id` was supplied. */
  listing_id?: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  /** `US`. */
  market: string;
  /** The market's currency (`USD`). */
  currency: string;
}

export interface VrboQuoteResponseProperty {
  /** Numeric Vrbo property id; store it to skip listing resolution next time. */
  property_id: string;
  /**
   * The `listing_id` you sent, echoed; null when you sent only `property_id`. When both are sent,
   * `property_id` is used and the two are not cross-checked.
   */
  listing_id?: string | null;
  /** Headline stay total for all nights (Vrbo's own figure); see `basis`. Null when nothing priced. */
  total?: number | null;
  /** Headline nightly price. */
  price_per_night?: number | null;
  /**
   * Where the headline comes from: `sticky_bar` (the page's own headline price, read by its
   * labels) or `cheapest_offer` (the cheapest priced offer). Null when nothing priced.
   */
  basis?: 'sticky_bar' | 'cheapest_offer' | null | null;
  /** Headline total as displayed; empty when not shown. */
  total_text: string;
  /** Headline nightly price as displayed; empty when not shown. */
  nightly_text: string;
  /**
   * True when the headline total is labelled "with taxes and fees"; null when no such label was
   * shown.
   */
  taxes_and_fees_included?: boolean | null;
  /**
   * True when the headline total is labelled "All fees included"; null when no such label was
   * shown.
   */
  fees_included?: boolean | null;
  /** Currency the point-of-sale actually priced in. */
  currency: string;
  /** Whether `currency` equals the market's currency. */
  currency_verified: boolean;
  /** False when Vrbo will not sell the stay as asked. */
  available: boolean;
  /**
   * Vrbo's own message when the stay cannot be booked (minimum stay, dates taken). Null otherwise;
   * `available` can be false with a null reason when nothing priced.
   */
  unavailable_reason?: string | null;
  /** `payment_model` of the cheapest offer; null when nothing priced. */
  payment_model?: 'PAY_NOW' | 'PAY_LATER' | 'PAY_LATER_WITH_DEPOSIT' | '' | null | null;
  provenance: RateProvenance;
}

export interface VrboQuoteResponseMeta {
  source: 'vrbo';
  collection_id: string;
  observed_at: string;
  nights: number;
  elapsed_s: number;
  /** True when `listing_id` was resolved to `property_id` in this call. */
  listing_resolved: boolean;
}

/** A connection between two segments of a leg. */
export interface FlightLayover {
  /** Connection time, minutes. */
  duration_minutes?: number | null;
  /** IATA code of the airport the traveller lands at. */
  airport: string;
  airport_name?: string | null;
  city?: string | null;
  /** Airport the next flight leaves from; equals `airport` unless the connection changes airports. */
  departure_airport: string;
  /** The next flight leaves from a different airport. */
  change_of_airport: boolean;
  /** The next flight leaves on a later calendar day than the previous one lands. */
  overnight: boolean;
}

/** Emissions in grams of CO2e (SerpApi's `carbon_emissions` shape). */
export interface FlightCarbonEmissions {
  /** Estimate for this itinerary, grams of CO2e. */
  this_flight: number;
  /** Typical estimate for this route, grams of CO2e. */
  typical_for_this_route?: number | null;
  /** This itinerary vs typical, percent (negative = lower). */
  difference_percent?: number | null;
}

/** Google Flights price insights. */
export interface FlightPriceInsights {
  /** Lowest price Google shows for this search, in `currency`. */
  lowest_price?: number | null;
  /**
   * Google's verdict on today's price: `low` (below its typical range), `typical` (inside it) or
   * `high` (above it).
   */
  price_level?: 'low' | 'typical' | 'high' | null | null;
  /** `[low, high]`: Google's typical price range for this trip. */
  typical_price_range?: number[] | null;
  /** `[[unix_seconds, price], ...]`: Google's price history for this trip, about 60 days. Empty when Google gives none. */
  price_history: number[][];
}

/**
 * Response of `POST /v1/serp/google_flights_return`. Same shape as the `/v1/serp/google_flights`
 * response, for the leg after the one the `departure_token` chose. Options of the trip's last leg
 * carry `booking_token`; earlier ones carry `departure_token`.
 */
export interface FlightsReturnResponse {
  /** Origin of the leg these options are for: airport codes or Google city ids, comma-separated. */
  departure_airport: string;
  /**
   * Destination of the leg these options are for: airport codes or Google city ids,
   * comma-separated.
   */
  arrival_airport: string;
  /** Date of the leg these options are for (the return date of a round trip). */
  departure_date: string;
  /** Present only for round trips (the same date as `departure_date`). */
  return_date?: string;
  /** The requested currency. */
  currency: string;
  adults: number;
  /** Options for the leg being chosen: Google's best flights first, then the others. */
  itineraries: FlightItinerary[];
  /** Time Google took to answer, seconds. */
  elapsed_s: number;
  /** Lowest `price` in `itineraries`; null when none is priced. */
  cheapest_price?: number | null;
  /** `one_way`, `round_trip` or `multi_city`. */
  trip_type: 'one_way' | 'round_trip' | 'multi_city';
  /** Which leg these options are for: 1 = return or second multi-city leg, and so on. */
  leg_index: number;
  /** Legs in the trip: 1 one-way, 2 round trip, 2-5 multi-city. */
  legs_total: number;
  /** Number of entries in `itineraries`. */
  itinerary_count: number;
  /** How many `itineraries` have `group: best`. */
  best_count: number;
  /**
   * Usually null: Google rarely gives insights for a return or later leg. Omitted when
   * `itineraries` is empty; that answer is not billed.
   */
  price_insights?: FlightPriceInsights | null;
  /**
   * Airlines and alliances Google offers as filters for this search; the codes work in
   * `include_airlines`.
   */
  airlines_available: FlightsReturnResponseAirlinesAvailableItem[];
  /** Google Flights search page for this trip. */
  google_flights_url: string;
  /** Always `rpc` for this call. */
  source: 'rpc' | 'html';
  /**
   * Notices about this answer, e.g. that Google priced some options in another currency (see each
   * itinerary's `priced_in`). Empty when none.
   */
  warnings?: string[];
}

export interface FlightsReturnResponseAirlinesAvailableItem {
  /** IATA airline code, or `STAR_ALLIANCE` / `SKYTEAM` / `ONEWORLD`. */
  code: string;
  name?: string | null;
  type: 'alliance' | 'airline';
}

/** One way to buy the itinerary (SerpApi's `booking_options`). */
export interface FlightBookingOption {
  /** Seller name; several sellers are joined with ` and ` when the option is separate tickets. */
  book_with: string;
  /** Google's code for the (first) seller: the IATA code for an airline, e.g. `LX`. */
  seller_code?: string | null;
  /** Every seller is an airline (airline direct). */
  is_airline: boolean;
  /** This seller's price for the whole trip, in `currency`, as Google shows it. */
  price?: number | null;
  /** Currency of the original search. */
  currency: string;
  /** `price` with its currency symbol, e.g. `$527`. */
  display_price?: string | null;
  /** The seller's own price when it charges in another currency, e.g. CAD 749. */
  local_prices: FlightBookingOptionLocalPricesItem[];
  /** Flight numbers this seller sells the itinerary under, e.g. `LX 647`. */
  marketed_as: string[];
  /**
   * Google's click-through as a form (SerpApi's shape): POST `post_data` as
   * `application/x-www-form-urlencoded` to `url`. Null when the seller has no link (e.g. call to
   * book).
   */
  booking_request?: FlightBookingOptionBookingRequest | null;
  /**
   * The same click-through as a GET link; Google answers it with a redirect to the seller's page.
   * Null when `booking_request` is.
   */
  booking_url?: string | null;
  /** The seller's site as Google shows it, e.g. `www.swiss.com/...`. */
  seller_domain?: string | null;
  /** Phone number of a call-to-book seller (which has no link). */
  booking_phone?: string | null;
  /** The option is several tickets bought from different sellers (see `sellers`). */
  separate_tickets: boolean;
  /** Every seller of this option. */
  sellers: string[];
  /** Fare family when Google names one, e.g. `Delta Main Basic`. */
  option_title?: string | null;
  /**
   * Fare rules Google lists, e.g. `No refunds`, `Free seat selection`, `Ticket changes for a fee`.
   * Mostly shown for airline-direct sellers.
   */
  extensions: string[];
  /** Bag fees as Google words them, e.g. `1st checked bag: $45`, `1 free carry-on`. */
  baggage_prices: string[];
}

export interface FlightBookingOptionLocalPricesItem {
  currency: string;
  price: number;
}

export interface FlightBookingOptionBookingRequest {
  /** Google's click-through URL. */
  url: string;
  /** URL-encoded form body. */
  post_data: string;
}

/** Response of `POST /v1/serp/google_flights_booking`. */
export interface FlightsBookingResponse {
  /** Currency of the original search. */
  currency: string;
  /** `one_way`, `round_trip` or `multi_city`. */
  trip_type: 'one_way' | 'round_trip' | 'multi_city';
  /** Every leg of the chosen itinerary, in order. */
  legs: FlightLeg[];
  /** Airline-direct and online travel agency sellers. */
  booking_options: FlightBookingOption[];
  /** Number of entries in `booking_options`. */
  option_count: number;
  /** Lowest `price` in `booking_options`; null when none is priced. */
  cheapest_price?: number | null;
  /**
   * Null when Google gives none. Omitted when `booking_options` is empty; that answer is not
   * billed.
   */
  price_insights?: FlightPriceInsights | null;
  /** Google Flights booking page for this itinerary. */
  google_flights_url: string;
  /**
   * Time Google took to answer, seconds (typically 3-12 s: Google checks seller prices while the
   * request is open).
   */
  elapsed_s: number;
}

/** One autocomplete result. */
export interface FlightLocation {
  type: 'airport' | 'city' | 'region' | 'train_station';
  /** e.g. `Paris, France`. */
  name: string;
  /** IATA code of an airport or train station; null for cities and regions. */
  iata?: string | null;
  /**
   * Google entity id, e.g. `/m/05qtj`. A city's id can be passed as `departure_id`/`arrival_id`
   * (or a `multi_city` leg's `departure`/`arrival`) of `/v1/serp/google_flights` to search all of
   * its airports.
   */
  id?: string | null;
  city?: string | null;
  /** e.g. `Capital of France`, `Airport in France`. */
  description?: string | null;
  /** For a city: its airports and train stations. Empty otherwise. */
  airports: FlightLocationAirportsItem[];
}

export interface FlightLocationAirportsItem {
  iata: string;
  name?: string | null;
  city?: string | null;
  type: 'airport' | 'city' | 'region' | 'train_station';
  /** Distance from the city as Google shows it, e.g. `14 mi`. */
  distance?: string | null;
}

/** Response of `POST /v1/serp/google_flights_location_search`. */
export interface FlightsLocationSearchResponse {
  /** Echo of the request's `q`. */
  q: string;
  /** Google's autocomplete results, in its order. An empty list is not billed. */
  locations: FlightLocation[];
  /** Number of entries in `locations`. */
  count: number;
  /** Time Google took to answer, seconds; 0 when served from cache. */
  elapsed_s: number;
  /** Served from the 6-hour cache of repeated queries. */
  cached: boolean;
}

export interface GoogleHotelsSearchImage {
  /** Image URL as Google sent it (card size). */
  thumbnail: string;
  /** Largest rendition of the same image; equals `thumbnail` when no larger size is available. */
  original: string;
}

export interface GoogleHotelsSearchReviewCategory {
  /** Review topic, e.g. `Fitness`. */
  name: string;
  description: string;
  /** Reviews that mention the topic. */
  total: number;
  positive: number;
  /** `total - positive - negative`, never below 0. */
  neutral: number;
  negative: number;
}

export interface GoogleHotelsSearchNearbyPlace {
  name: string;
  /** Google's place category code, as sent. */
  category_code?: number | null;
  transportations: GoogleHotelsSearchNearbyPlaceTransportationsItem[];
}

export interface GoogleHotelsSearchNearbyPlaceTransportationsItem {
  /** `Taxi`, `Walking` or `Public transport`; null for an unmapped `type_code`. */
  type?: string | null;
  /** Google's code: 0 taxi, 2 walking, 3 public transport. */
  type_code?: number | null;
  /** As displayed, e.g. `35 min`. */
  duration: string;
}

/**
 * One seller row Google attached to a result card; mostly on vacation rentals. All prices are in
 * the property's currency.
 */
export interface GoogleHotelsSearchSellerPrice {
  /** Seller name, with country-domain variants merged (e.g. `Booking.com`). */
  source: string;
  /** Seller name as displayed. */
  raw_source: string;
  /**
   * Every price string on the row, as displayed, including a lone one whose basis Google does not
   * label.
   */
  displayed_prices: string[];
  /** Google's partner id for the seller. */
  partner_id?: string | null;
  /** Logo URL; may be protocol-relative (`//...`). */
  logo?: string | null;
  /**
   * Nightly display string including taxes and fees. Null unless the row shows a before-taxes /
   * all-in pair.
   */
  price_per_night?: string | null;
  /** Nightly display string before taxes. Null unless the row shows a pair. */
  price_per_night_before_taxes?: string | null;
  /** Nightly price including taxes and fees. */
  extracted_price_per_night?: number | null;
  /** Nightly price before taxes. */
  extracted_price_per_night_before_taxes?: number | null;
  has_free_cancellation: boolean;
  /** Last free-cancellation date as displayed, e.g. `Oct 16`. */
  free_cancellation_until?: string | null;
  /** e.g. `4:00 PM`. */
  free_cancellation_time?: string | null;
  /** True for rows from Google's featured list. */
  is_featured: boolean;
}

/**
 * A brand family Google offers as a filter for this destination. Informational only: brand
 * filtering is not supported.
 */
export interface GoogleHotelsSearchBrand {
  /** Google brand id. */
  id: number;
  /** Brand name; empty string when Google did not name it. */
  title: string;
  /** Sub-brands. */
  children: GoogleHotelsSearchBrandChildrenItem[];
}

export interface GoogleHotelsSearchBrandChildrenItem {
  id: number;
  title: string;
}

/**
 * Pages overlap by a few results (page 2 starts before page 1 ends); de-duplicate by
 * `property_token`.
 */
export interface GoogleHotelsSearchPagination {
  /** 1-based position of the first result on this page. */
  records_from?: number | null;
  /** 1-based position of the last result on this page. */
  records_to?: number | null;
  /**
   * Send it back (as `page_token` on `/v1/hotels/search`, `next_page_token` on
   * `/v1/serp/google_hotels`) with the same query, stay, party and filters for the next page. Null
   * on the last page.
   */
  next_page_token?: string | null;
}

/** Lowest price Google shows for the stay, itemised. Every figure is in `currency`. */
export interface GoogleHotelsSearchRate {
  /** ISO 4217 code every figure in `rate` is in. */
  currency?: string | null;
  /** Stay Google priced (equals the requested stay whenever `total` is set). */
  check_in?: string | null;
  check_out?: string | null;
  nights?: number | null;
  /** Nightly display string including taxes and fees, e.g. `$121`. */
  price_per_night?: string | null;
  /** Nightly display string before taxes (base + mandatory fees); the price Google's card shows. */
  price_per_night_before_taxes?: string | null;
  /** `total / nights`, rounded to 2 decimals: nightly price including taxes and fees. */
  extracted_price_per_night?: number | null;
  /** Google's exact nightly figure before taxes: `(base + fees) / nights`. */
  extracted_price_per_night_before_taxes?: number | null;
  /** Whole-stay display string including taxes and fees. */
  total_price?: string | null;
  /** Whole-stay display string before taxes. */
  total_price_before_taxes?: string | null;
  /** Whole-stay room price before taxes and fees. */
  base?: number | null;
  /** Whole-stay taxes. */
  taxes?: number | null;
  /** Whole-stay mandatory fees (e.g. a rental's cleaning fee), kept separate from taxes. */
  fees?: number | null;
  /** Whole-stay price: `base + taxes + fees`. Null when Google showed only a nightly display price. */
  total?: number | null;
  /** Whole-stay `base + fees`, rounded to 2 decimals (The standard SERP API before-taxes basis). */
  before_taxes?: number | null;
  /**
   * True when Google sent no itemised amounts and `total`/`base` were parsed from the display
   * strings; `taxes` and `fees` are then null and `base` is the displayed before-taxes total.
   */
  from_display_text: boolean;
}

/** One result card. Every key is always present; unknown values are null. */
export interface GoogleHotelsSearchProperty {
  /** Google blends vacation rentals into the default list; this says which each result is. */
  type: 'hotel' | 'vacation_rental';
  /** Google property token; pass it to `/v1/calendar` or `/v1/offers`. */
  property_token: string;
  name: string;
  /** Google Maps data id (`0x...:0x...`). */
  data_id?: string | null;
  description?: string | null;
  /** The property's own website, when Google lists one. */
  link?: string | null;
  gps_coordinates?: GoogleHotelsSearchPropertyGpsCoordinates | null;
  /** ISO 3166-1 alpha-2 country code. */
  country?: string | null;
  /** As displayed, e.g. `3:00 PM`. */
  check_in_time?: string | null;
  /** As displayed, e.g. `11:00 AM`. */
  check_out_time?: string | null;
  /** As displayed, e.g. `4-star hotel`. */
  hotel_class?: string | null;
  /** Star class, 1-5. */
  extracted_hotel_class?: number | null;
  /** Guest rating out of 5. */
  rating?: number | null;
  /** Number of reviews. */
  reviews?: number | null;
  /**
   * Review count per star rating, keyed `1`-`5` (only the stars Google reported). Null when Google
   * gave none.
   */
  reviews_histogram?: GoogleHotelsSearchPropertyReviewsHistogram | null;
  /** Overall location score, out of 5. Null when Google has no score. */
  location_rating?: number | null;
  /** Score for proximity to things to do, out of 5. Null when Google has no score. */
  proximity_to_things_to_do_rating?: number | null;
  /** Score for proximity to restaurants, out of 5. Null when Google has no score. */
  proximity_to_restaurants_rating?: number | null;
  /** Score for proximity to public transit, out of 5. Null when Google has no score. */
  proximity_to_transit_rating?: number | null;
  /** Score for airport access, out of 5. Null when Google has no score. */
  airport_access_rating?: number | null;
  /** Review topics with mention counts; empty when Google gave none. */
  reviews_breakdown: GoogleHotelsSearchReviewCategory[];
  /** Amenity names. Hotel amenity names are always English; rentals use Google's own labels. */
  amenities: string[];
  /**
   * Raw `[flag, code]` pairs from the card. Codes are not the `amenities` filter ids; codes
   * without a known name appear only here. The flag does not mark an amenity as absent.
   */
  amenity_codes: number[][];
  /** Amenities a rental states it lacks, e.g. `No balcony`; usually empty for hotels. */
  excluded_amenities: string[];
  /** Rental basics such as `Entire apartment` or `Sleeps 2`; usually empty for hotels. */
  essential_info: string[];
  thumbnail?: string | null;
  images: GoogleHotelsSearchImage[];
  nearby_places: GoogleHotelsSearchNearbyPlace[];
  /**
   * Deal text, e.g. `27% less than usual` or `Great price for a 4-star hotel`. Null when there is
   * no deal.
   */
  deal?: string | null;
  /** Badge Google renders: `Deal`, `Great Deal`, `Great Price`, or another label. */
  deal_description?: string | null;
  /** `below_usual_price`, `great_price`, or `code_<n>` for a deal type not yet mapped. Null when there is no deal. */
  deal_kind?: string | null;
  /**
   * Lowest price for the stay. Null when the card carried no price, or Google priced other dates
   * and the price was removed (see `warnings`).
   */
  rate?: GoogleHotelsSearchRate | null;
  /** Seller rows Google attached to the card; mostly vacation rentals, usually empty for hotels. */
  sources: GoogleHotelsSearchSellerPrice[];
  /** Provenance of `rate`; null unless `rate.total` is known. */
  provenance?: RateProvenance | null;
}

export interface GoogleHotelsSearchPropertyGpsCoordinates {
  latitude: number;
  longitude: number;
}

export interface GoogleHotelsSearchPropertyReviewsHistogram {
  "1"?: number;
  "2"?: number;
  "3"?: number;
  "4"?: number;
  "5"?: number;
}

/** Response of `POST /v1/hotels/search`. */
export interface GoogleHotelsSearchResponse {
  /** Echo of the effective request. Optional filters appear only when set. */
  search_parameters: GoogleHotelsSearchResponseSearchParameters;
  search_information: GoogleHotelsSearchResponseSearchInformation;
  /** About 20 per page. */
  properties: GoogleHotelsSearchProperty[];
  brands: GoogleHotelsSearchBrand[];
  pagination: GoogleHotelsSearchPagination;
  /**
   * Notices about this page: prices removed because Google priced other dates, a currency other
   * than the one requested, results outside a requested `hotel_class`, `min_rating` or
   * `price_max`, or prices not verified for the requested market.
   */
  warnings: string[];
  meta: GoogleHotelsSearchResponseMeta;
}

/** Echo of the effective request. Optional filters appear only when set. */
export interface GoogleHotelsSearchResponseSearchParameters {
  engine: 'google_hotels_search';
  q: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  /** One age per child; empty when none. */
  children_ages: number[];
  /** Requested currency, upper-case. */
  currency: string;
  /** Market country code, lower-case. */
  gl: string;
  hl: string;
  sort_by: 'relevance' | 'lowest_price' | 'highest_rating' | 'most_reviewed';
  /** Present only when set in the request. */
  price_min?: number;
  /** Present only when set in the request. */
  price_max?: number;
  /** 3.5, 4.0 or 4.5. Present only when set in the request. */
  min_rating?: number;
  /** Present only when set in the request. */
  hotel_class?: number[];
  /** Present only when set in the request. */
  amenities?: number[];
  /** Present only when set in the request. */
  property_types?: number[];
  /** Present only when true. */
  free_cancellation?: boolean;
  /** Present only when true. */
  special_offers?: boolean;
  /** Present only when true. */
  eco_certified?: boolean;
  /** Page token this page was fetched with. Present only when one was sent. */
  next_page_token?: string;
}

export interface GoogleHotelsSearchResponseSearchInformation {
  /** Total properties Google reports for the search. */
  total_results?: number | null;
  /** Place Google resolved `q` to. */
  location?: string | null;
  /** Google's place id for `location`. */
  location_data_id?: string | null;
  nights: number;
  /** Properties on this page. */
  returned: number;
  /** Properties on this page with a known stay total. */
  priced: number;
  requested_currency: string;
  /**
   * Currency the prices came back in; `MIXED` when properties differ; null when no property
   * carried a currency.
   */
  returned_currency?: string | null;
  /** False when Google returned another currency (also reported in `warnings`). */
  currency_matches_request: boolean;
  /** `gl`, upper-cased. */
  requested_market: string;
  /** Property-type filters Google offers for this destination. */
  available_property_types: GoogleHotelsSearchResponseSearchInformationAvailablePropertyTypesItem[];
}

export interface GoogleHotelsSearchResponseSearchInformationAvailablePropertyTypesItem {
  /** Pass in `property_types` to filter. */
  id: number;
  /** Null for an id without a known name. */
  name?: string | null;
}

export interface GoogleHotelsSearchResponseMeta {
  /** Seconds spent fetching from Google. */
  elapsed_s: number;
  /** Result cards that could not be read and were left out. */
  skipped_records: number;
}

/**
 * One result card, SERP API field names. Keys whose value would be null are omitted, so every key
 * outside `required` is present only when Google supplied it.
 */
export interface GoogleHotelsSearchSerpProperty {
  /** Google blends vacation rentals into the default list; this says which each result is. */
  type: 'hotel' | 'vacation_rental';
  /** Google property token; pass it to `/v1/serp/google_hotels_property` or `/v1/calendar`. */
  property_token: string;
  /** Google Maps data id (`0x...:0x...`). */
  data_id?: string;
  name: string;
  /** The property's own website. */
  link?: string;
  description?: string;
  gps_coordinates?: GoogleHotelsSearchSerpPropertyGpsCoordinates;
  /**
   * The place Google resolved `q` to (same as `search_information.location`), not a per-property
   * city.
   */
  city?: string;
  /** ISO 3166-1 alpha-2 country code. */
  country?: string;
  /** As displayed, e.g. `3:00 PM`. */
  check_in_time?: string;
  check_out_time?: string;
  /** Present only when the stay total is known. */
  price_per_night?: GoogleHotelsSearchSerpPropertyPricePerNight;
  /** Present only when the stay total is known. */
  total_price?: GoogleHotelsSearchSerpPropertyTotalPrice;
  /** Deal text, e.g. `27% less than usual`. */
  deal?: string;
  /** Badge Google renders: `Deal`, `Great Deal`, `Great Price`, or another label. */
  deal_description?: string;
  nearby_places: GoogleHotelsSearchSerpPropertyNearbyPlacesItem[];
  /** As displayed, e.g. `4-star hotel`. */
  hotel_class?: string;
  /** Star class, 1-5. */
  extracted_hotel_class?: number;
  /** Guest rating out of 5. */
  rating?: number;
  reviews?: number;
  /** Review count per star rating, keyed `1`-`5`. */
  reviews_histogram?: GoogleHotelsSearchSerpPropertyReviewsHistogram;
  /** Overall location score, out of 5. */
  location_rating?: number;
  /** Score for proximity to things to do, out of 5. */
  proximity_to_things_to_do_rating?: number;
  /** Score for proximity to restaurants, out of 5. */
  proximity_to_restaurants_rating?: number;
  /** Score for proximity to public transit, out of 5. */
  proximity_to_transit_rating?: number;
  /** Score for airport access, out of 5. */
  airport_access_rating?: number;
  /** Empty when Google gave none. */
  reviews_breakdown: GoogleHotelsSearchReviewCategory[];
  /** Hotel amenity names are always English; rentals use Google's own labels. */
  amenities: string[];
  /** Amenities a rental states it lacks, e.g. `No balcony`. */
  excluded_amenities?: string[];
  /** Rental basics such as `Entire apartment` or `Sleeps 2`. */
  essential_info?: string[];
  images: GoogleHotelsSearchImage[];
  thumbnail?: string;
  /**
   * Seller rows Google attached to the card (an addition to the standard SERP API shape); mostly
   * vacation rentals.
   */
  prices?: GoogleHotelsSearchSellerPrice[];
  /** ISO 4217 code of every price on the property. */
  currency?: string;
}

export interface GoogleHotelsSearchSerpPropertyGpsCoordinates {
  latitude: number;
  longitude: number;
}

/** Present only when the stay total is known. */
export interface GoogleHotelsSearchSerpPropertyPricePerNight {
  /** Display string including taxes and fees. */
  price?: string | null;
  /** Stay total / nights: nightly price including taxes and fees. */
  extracted_price?: number | null;
  /** Display string before taxes; the price Google's card shows. */
  price_before_taxes?: string | null;
  /** Google's exact nightly figure before taxes (base + mandatory fees). */
  extracted_price_before_taxes?: number | null;
}

/** Present only when the stay total is known. */
export interface GoogleHotelsSearchSerpPropertyTotalPrice {
  /** Whole-stay display string including taxes and fees. */
  price?: string | null;
  /** Whole-stay price including taxes and fees. */
  extracted_price: number;
  /** Whole-stay display string before taxes. */
  price_before_taxes?: string | null;
  /** Whole-stay base + mandatory fees. */
  extracted_price_before_taxes?: number | null;
}

export interface GoogleHotelsSearchSerpPropertyNearbyPlacesItem {
  name: string;
  transportations: GoogleHotelsSearchSerpPropertyNearbyPlacesItemTransportationsItem[];
}

export interface GoogleHotelsSearchSerpPropertyNearbyPlacesItemTransportationsItem {
  /** `Taxi`, `Walking` or `Public transport`; null for an unmapped mode. */
  type?: string | null;
  /** As displayed, e.g. `35 min`. */
  duration: string;
}

/** Review count per star rating, keyed `1`-`5`. */
export interface GoogleHotelsSearchSerpPropertyReviewsHistogram {
  "1"?: number;
  "2"?: number;
  "3"?: number;
  "4"?: number;
  "5"?: number;
}

/** Response of `POST /v1/serp/google_hotels`. */
export interface SerpGoogleHotelsResponse {
  search_metadata: SerpGoogleHotelsResponseSearchMetadata;
  /** Echo of the effective request. Optional filters appear only when set. */
  search_parameters: SerpGoogleHotelsResponseSearchParameters;
  search_information: SerpGoogleHotelsResponseSearchInformation;
  /** About 20 per page. */
  properties: GoogleHotelsSearchSerpProperty[];
  brands: GoogleHotelsSearchBrand[];
  pagination: GoogleHotelsSearchPagination;
}

export interface SerpGoogleHotelsResponseSearchMetadata {
  status: 'Success';
  /** UTC, ISO-8601 with `Z`. */
  created_at: string;
  /** Seconds. */
  request_time_taken: number;
  /** Seconds. */
  total_time_taken: number;
}

/** Echo of the effective request. Optional filters appear only when set. */
export interface SerpGoogleHotelsResponseSearchParameters {
  engine: 'google_hotels';
  q: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
  /** One age per child; empty when none. */
  children_ages: number[];
  /** Requested currency, upper-case. */
  currency: string;
  /** Market country code, lower-case. */
  gl: string;
  hl: string;
  sort_by: 'relevance' | 'lowest_price' | 'highest_rating' | 'most_reviewed';
  /** Present only when set in the request. */
  price_min?: number;
  /** Present only when set in the request. */
  price_max?: number;
  /** 3.5, 4.0 or 4.5. Present only when set in the request. Converted from the `rating` code (7, 8, 9). */
  min_rating?: number;
  /** Present only when set in the request. */
  hotel_class?: number[];
  /** Present only when set in the request. */
  amenities?: number[];
  /** Present only when set in the request. */
  property_types?: number[];
  /** Present only when true. */
  free_cancellation?: boolean;
  /** Present only when true. */
  special_offers?: boolean;
  /** Present only when true. */
  eco_certified?: boolean;
  /** Page token this page was fetched with. Present only when one was sent. */
  next_page_token?: string;
  /** Always `hotel`. */
  property_type: 'hotel';
}

export interface SerpGoogleHotelsResponseSearchInformation {
  /** Total properties Google reports for the search. */
  total_results?: number | null;
  /** Place Google resolved `q` to. */
  location?: string | null;
  /** False when Google returned a currency other than the one requested. */
  currency_matches_request: boolean;
}

/** Query parameters for `GET /v1/rates/stored`. */
export interface StoredRatesListParams {
  /**
   * Google property token whose rates have already been collected into stored rates (for example
   * by a `POST /v1/jobs` batch).
   */
  token: string;
  /** Inclusive first stay date. */
  start?: string | null;
  /** Inclusive last stay date. */
  end?: string | null;
  /**
   * @default 500
   * @minimum 1
   * @maximum 2000
   */
  limit?: number;
}

/** Query parameters for `GET /v1/usage`. */
export interface AccountUsageParams {
  /**
   * Aggregation window: 24 hours, 7, 30, or 90 days.
   *
   * @default "30d"
   */
  period?: string;
}

/** Query parameters for `GET /v1/requests`. */
export interface AccountListRequestsParams {
  /**
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /** Opaque `next_cursor` from the previous page. */
  cursor?: string | null;
  status?: number | null;
  method?: string | null;
  /** Exact normalized route path, such as `/v1/calendar`. */
  path?: string | null;
}

/** Query parameters for `GET /v1/jobs/{job_id}`. */
export interface CalendarJobsGetParams {
  /**
   * Include each completed calendar payload. Leave false for a small status-only response.
   *
   * @default false
   */
  include_results?: boolean;
}

/** Query parameters for `GET /api/v1/search`. */
export interface AirbnbSearchGetParams {
  /**
   * `airbnb` (the parameters below), or `google_autocomplete`, `google_images`, `google_videos` (the parameters of `POST /v1/google/autocomplete`, `/images`, `/videos`: `q`, `gl`, `hl`, `location`, `uule`, `page` and each engine's filters).
   *
   * @default "airbnb"
   */
  engine?: 'airbnb' | 'google_autocomplete' | 'google_images' | 'google_videos' | (string & {});
  /**
   * Airbnb: destination text, required unless `bounding_box` is supplied. Google engines: the
   * search query (required).
   */
  q?: string | null;
  /** Map bounds as `[[ne_lat,ne_lng],[sw_lat,sw_lng]]`; takes precedence over `q`. */
  bounding_box?: string | null;
  /**
   * Country/language Airbnb host.
   *
   * @default "airbnb.com"
   */
  airbnb_domain?: AirbnbDomain | (string & {});
  /** Airbnb-supported ISO 4217 display currency. */
  currency?: Currency51 | (string & {}) | null;
  /**
   * Include tax-inclusive totals when Airbnb exposes a tax line.
   *
   * @default false
   */
  include_taxes?: boolean;
  /** Exact check-in date in `YYYY-MM-DD` form. */
  check_in_date?: string | null;
  /** Exact check-out date; defaults to the next day. */
  check_out_date?: string | null;
  /** Flexible dates: `weekend_trip`, `one_week`, or `one_month`; cannot be mixed with exact dates. */
  time_period?: 'one_month' | 'one_week' | 'weekend_trip' | (string & {}) | null;
  /** Adults aged 13+, from 0 through 16. */
  adults?: number | null;
  /** Children aged 2–12, from 0 through 15. */
  children?: number | null;
  /** Infants under 2, from 0 through 5. */
  infants?: number | null;
  /** Pets, from 0 through 5. */
  pets?: number | null;
  /** Minimum displayed trip price. */
  price_min?: number | null;
  /** Maximum displayed trip price. */
  price_max?: number | null;
  /**
   * `any`, `room`, or `entire_home`.
   *
   * @default "any"
   */
  type_of_place?: 'any' | 'entire_home' | 'room' | (string & {});
  /** Comma-separated `house`, `guesthouse`, `apartment`, and/or `hotel`. */
  property_types?: string | null;
  /** Minimum bedrooms, from 0 through 8. */
  bedrooms?: number | null;
  /** Minimum beds, from 0 through 8. */
  beds?: number | null;
  /** Minimum bathrooms, from 0 through 8. */
  bathrooms?: number | null;
  /** Comma-separated SERP API amenity names. */
  amenities?: string | null;
  /** Opaque cursor from `pagination.next_page_token` on the prior page. */
  next_page_token?: string | null;
  /**
   * Accepted for SERP API compatibility; raw search HTML and results are never persisted.
   *
   * @default false
   */
  zero_retention?: boolean;
}

/** Query parameters for `GET /v1/billing/ledger`. */
export interface AccountBillingLedgerParams {
  /**
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /** Return entries with an id below this. */
  before?: number | null;
}
