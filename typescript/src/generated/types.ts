// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


/** A JSON object whose shape the API spec does not describe. */
// biome-ignore lint/suspicious/noExplicitAny: shape not described by the spec
export type JsonObject = Record<string, any>;


export type Currency =
  | 'AED'
  | 'ARS'
  | 'AUD'
  | 'BHD'
  | 'BRL'
  | 'CAD'
  | 'CHF'
  | 'CNY'
  | 'COP'
  | 'CZK'
  | 'EGP'
  | 'EUR'
  | 'GBP'
  | 'HKD'
  | 'HUF'
  | 'IDR'
  | 'ILS'
  | 'INR'
  | 'JOD'
  | 'JPY'
  | 'KRW'
  | 'KWD'
  | 'MXN'
  | 'MYR'
  | 'NZD'
  | 'OMR'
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
  | 'UAH'
  | 'USD'
  | 'VND'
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
export type Country14 =
  | 'international'
  | 'uae'
  | 'saudi-arabia'
  | 'qatar'
  | 'egypt'
  | 'kuwait'
  | 'bahrain'
  | 'oman'
  | 'jordan'
  | 'lebanon'
  | 'morocco'
  | 'iraq'
  | 'pakistan'
  | 'india';
export type MinRating = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'D-' | 'F';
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
export type Sport =
  | 'NFL'
  | 'NBA'
  | 'MLB'
  | 'NHL'
  | 'PGA'
  | 'SOC'
  | 'MMA'
  | 'CFB'
  | 'CBB'
  | 'NASCAR'
  | 'WNBA'
  | 'TEN'
  | 'LOL'
  | 'CSGO';
export type Color =
  | 'color'
  | 'Monochrome'
  | 'Red'
  | 'Orange'
  | 'Yellow'
  | 'Green'
  | 'Blue'
  | 'Purple'
  | 'Pink'
  | 'Brown'
  | 'Black'
  | 'Gray'
  | 'Teal'
  | 'White';
export type Source =
  | 'eventbrite'
  | 'luma'
  | 'residentadvisor'
  | 'tradeshows'
  | 'songkick'
  | 'runsignup'
  | 'sports'
  | 'eventim'
  | 'bandsintown'
  | 'livenation'
  | 'dice'
  | 'allevents'
  | 'university'
  | '10times';
export type Color14 =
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
export type Market52V2 =
  | 'AE'
  | 'AR'
  | 'AT'
  | 'AU'
  | 'BE'
  | 'BG'
  | 'BR'
  | 'CA'
  | 'CH'
  | 'CL'
  | 'CO'
  | 'CZ'
  | 'DE'
  | 'DK'
  | 'EC'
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
  | 'RO'
  | 'RS'
  | 'SE'
  | 'SG'
  | 'SI'
  | 'SK'
  | 'TH'
  | 'TR'
  | 'TW'
  | 'US'
  | 'UY'
  | 'VN'
  | 'ZA';
export type Currency36 =
  | 'AED'
  | 'ARS'
  | 'AUD'
  | 'BRL'
  | 'CAD'
  | 'CHF'
  | 'CLP'
  | 'COP'
  | 'CZK'
  | 'DKK'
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
  | 'RON'
  | 'SEK'
  | 'SGD'
  | 'THB'
  | 'TRY'
  | 'TWD'
  | 'USD'
  | 'UYU'
  | 'VND'
  | 'ZAR';
export type Region =
  | 'us'
  | 'uk'
  | 'gb'
  | 'ca'
  | 'ie'
  | 'in'
  | 'sg'
  | 'ph'
  | 'my'
  | 'id'
  | 'de'
  | 'at'
  | 'ch'
  | 'fr'
  | 'es'
  | 'it'
  | 'nl'
  | 'se'
  | 'dk'
  | 'no'
  | 'fi'
  | 'pl'
  | 'br'
  | 'mx'
  | 'ar'
  | 'cl'
  | 'co'
  | 'pe'
  | 've'
  | 'hk'
  | 'tw'
  | 'vn'
  | 'ru'
  | 'tr'
  | 'gr';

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
   * Any value 1-8 works.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  rooms?: number;
  /**
   * One of 40 supported. Unlike Hotels.com these ARE comparable — Agoda converts one underlying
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
   * says sold out, re-ask the same check-in at 2, 3, 4, 5 and 7 nights and report `availability:
   * min_stay` with `min_stay_quote` if one prices. False keeps Agoda's flag as is.
   *
   * @default true
   */
  probe_min_stay?: boolean;
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and CA
   * visitors saw 276 for the same night - so this asks for the price a visitor from that country
   * sees. The answer's `point_of_sale` block echoes it, with a `warning` when the price could not
   * be confirmed as seen from that country (it may then be the default market's). Omit for the
   * previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
}

/**
 * Agoda guest reviews: Agoda's own and the Booking.com reviews Agoda republishes, each row naming
 * its `provider`.
 *
 * Agoda pages per provider: a page of 10 holds up to 10 Agoda and 10 Booking.com reviews.
 * `providers` keeps only those listed; Agoda does not filter upstream, so a filtered page can hold
 * fewer rows. Ratings 0-10.
 */
export interface AgodaReviewsRequest {
  /** Numeric id from `POST /v1/ota/agoda/search`, or the `hotel_id` in an Agoda URL. */
  property_id: string;
  /**
   * Page, from 1.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /**
   * Reviews per page per provider.
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
  /**
   * Agoda's own sort options.
   *
   * @default "recent"
   */
  sort?: 'recent' | 'rating_high' | 'rating_low' | 'helpful' | (string & {});
  /** Keep only these providers' reviews. */
  providers?: Array<'agoda' | 'booking' | (string & {})> | null;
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
   * default currency. `airbnb.ca`, `airbnb.com` and `airbnb.co.uk` all work.
   *
   * @default "airbnb.com"
   */
  airbnb_domain?: AirbnbDomain | (string & {});
  /**
   * ScraperCompany addition. Default `none` returns exactly the standard SERP API fields at the
   * base cost. `none`: availability only (one upstream request). `sample`: quote
   * `max_price_quotes` check-in dates spread evenly over the valid ones (default 12). `all`: quote
   * every valid check-in date in order, up to `max_price_quotes` (default and maximum 92). Each
   * quote is one credit.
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
   * default currency. `airbnb.ca`, `airbnb.com` and `airbnb.co.uk` all work.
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
   * `none`: availability only (one upstream request). `sample`: quote `max_price_quotes` check-in dates spread evenly over the valid ones (default 12). `all`: quote every valid check-in date in order, up to `max_price_quotes` (default and maximum 92). Each quote is one credit.
   *
   * @default "sample"
   */
  price_nights?: 'none' | 'sample' | 'all' | (string & {});
  /**
   * Add title, property type, rating, capacity and coordinates. No extra credits.
   *
   * @default false
   */
  include_listing?: boolean;
}

/**
 * Airbnb listing reviews with the host's replies. Ratings 1-5; reply dates are month precision
 * (`YYYY-MM`), as Airbnb publishes them.
 */
export interface AirbnbReviewsRequest {
  /**
   * Numeric Airbnb listing id: the number in `https://www.airbnb.com/rooms/<id>`, or
   * `properties[].id` from `/v1/serp/airbnb`.
   */
  listing_id: string;
  /**
   * Rows to skip; page by `offset += limit` or use `next_page_token`.
   *
   * @default 0
   * @minimum 0
   */
  offset?: number;
  /**
   * Reviews per page.
   *
   * @default 24
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * Airbnb's own review sorts.
   *
   * @default "recent"
   */
  sort?: 'recent' | 'relevant' | 'rating_high' | 'rating_low' | (string & {});
  /**
   * Airbnb domain to ask.
   *
   * @default "airbnb.com"
   */
  airbnb_domain?: AirbnbDomain | (string & {});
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
  /**
   * Comma-separated or list of Airbnb amenity keys, such as
   * `guest_favorite,wifi,kitchen,instant_book`.
   */
  amenities?: string | string[] | null;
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

export interface AircraftRequest {
  /**
   * US registration number, e.g. N172SP (the N is optional in the source's own form but required
   * here).
   */
  n_number: string;
}

/**
 * Search the FAA registry. Every field is optional; set the ones you need.
 *
 * A field the chosen ``dataset`` cannot search on is refused (422) with the
 * fields it accepts. Text is matched case-insensitively; ``name``,
 * ``manufacturer``, ``model`` and ``engine_manufacturer`` match the start of
 * the value (the FAA writes individuals ``LAST FIRST``).
 */
export interface AircraftSearchRequest {
  /**
   * registered (current registrations), deregistered, reserved (N-numbers), dealers, documents
   * (FAA document index), models (aircraft model reference) or engines (engine model reference).
   *
   * @default "registered"
   */
  dataset?: 'registered' | 'deregistered' | 'reserved' | 'dealers' | 'documents' | 'models' | 'engines' | (string & {});
  /** Tail number, e.g. N172SP (the N is optional). */
  n_number?: string | null;
  /** Manufacturer serial number, exact. */
  serial_number?: string | null;
  /** Mode S code, hex (ICAO 24-bit address). */
  mode_s_hex?: string | null;
  /**
   * Owner, registrant, dealer or document party: names starting with this. Individuals are LAST
   * FIRST.
   */
  name?: string | null;
  /** Aircraft manufacturer, starting with this. */
  manufacturer?: string | null;
  /** Aircraft model, starting with this. */
  model?: string | null;
  /** FAA aircraft model code. */
  mfr_mdl_code?: string | null;
  /** Engine manufacturer, starting with this. */
  engine_manufacturer?: string | null;
  /** FAA engine model code (engines dataset). */
  eng_mfr_mdl?: string | null;
  /** Two-letter state. */
  state?: string | null;
  /** Owner's or dealer's city, exact (e.g. AUSTIN). */
  city?: string | null;
  /** Five-digit ZIP code. */
  zip?: string | null;
  /** FAA country code, e.g. US. */
  country?: string | null;
  /** Deregistered: country exported to. */
  export_country?: string | null;
  /** Aircraft type, as the FAA labels it. */
  type_aircraft?: 'Glider' | 'Balloon' | 'Blimp/Dirigible' | 'Fixed Wing Single-Engine' | 'Fixed Wing Multi-Engine' | 'Rotorcraft' | 'Weight-Shift-Control' | 'Powered Parachute' | 'Gyroplane' | 'Hybrid Lift' | 'Other' | (string & {}) | null;
  /** Engine type, as the FAA labels it. */
  type_engine?: 'None' | 'Reciprocating' | 'Turbo-prop' | 'Turbo-shaft' | 'Turbo-jet' | 'Turbo-fan' | 'Ramjet' | '2 Cycle' | '4 Cycle' | 'Unknown' | 'Electric' | 'Rotary' | (string & {}) | null;
  /** Who the aircraft is registered to. */
  type_registrant?: 'Individual' | 'Partnership' | 'Corporation' | 'Co-Owned' | 'Government' | 'LLC' | 'Non-Citizen Corporation' | 'Non-Citizen Co-Owned' | (string & {}) | null;
  /** FAA status code, e.g. V (valid). */
  status_code?: string | null;
  /** Reserved: FAA reservation type, e.g. AA. */
  reservation_type?: string | null;
  /** Dealers: certificate number. */
  certificate_number?: string | null;
  /** Dealers: only expired (true) or current (false). */
  expired?: boolean | null;
  /** Documents: collateral as the FAA writes it. */
  collateral?: string | null;
  /** Documents: BOS, S/A, REL, ... */
  document_type?: string | null;
  /** Documents: FAA document id, exact. */
  document_id?: string | null;
  /** Year manufactured, from. */
  year_from?: number | null;
  /** Year manufactured, up to. */
  year_to?: number | null;
  /** Seats, from. */
  seats_from?: number | null;
  /** Seats, up to. */
  seats_to?: number | null;
  /** Number of engines, from. */
  engines_from?: number | null;
  /** Number of engines, up to. */
  engines_to?: number | null;
  /** Engine horsepower, from. */
  horsepower_from?: number | null;
  /** Engine horsepower, up to. */
  horsepower_to?: number | null;
  /** Engine thrust in pounds, from. */
  thrust_from?: number | null;
  /** Engine thrust in pounds, up to. */
  thrust_to?: number | null;
  /** YYYY-MM-DD */
  expiration_from?: string | null;
  /** Registration expiration date, up to (YYYY-MM-DD). */
  expiration_to?: string | null;
  /** Certificate issue date, from (YYYY-MM-DD). */
  certificate_issue_from?: string | null;
  /** Certificate issue date, up to (YYYY-MM-DD). */
  certificate_issue_to?: string | null;
  /** Deregistered: cancel date, from. */
  cancel_from?: string | null;
  /** Deregistered: cancel date, up to (YYYY-MM-DD). */
  cancel_to?: string | null;
  /** Reserved: date reserved, from (YYYY-MM-DD). */
  reserved_from?: string | null;
  /** Reserved: date reserved, up to (YYYY-MM-DD). */
  reserved_to?: string | null;
  /** Documents: received date, from. */
  received_from?: string | null;
  /** Documents: received date, up to (YYYY-MM-DD). */
  received_to?: string | null;
  /**
   * Records per page (up to 100).
   *
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Page number, from 1.
   *
   * @default 1
   * @minimum 1
   * @maximum 10000
   */
  page?: number;
}

/** One 1688.com product by link or offer id. */
export interface Alibaba1688ProductRequest {
  /** A 1688.com product link, e.g. https://detail.1688.com/offer/1057376718563.html. */
  url?: string | null;
  /** The product's numeric offer id (the digits in its link). Give this or url. */
  offer_id?: string | null;
}

/** One page of 1688.com wholesale products for a keyword. */
export interface Alibaba1688SearchRequest {
  /**
   * Search keyword. Chinese finds the most products; English matches products whose titles contain
   * the English words.
   */
  q: string;
  /**
   * 1-based results page. Only the first 2,000 results can be paged through.
   *
   * @default 1
   * @minimum 1
   * @maximum 2000
   */
  page?: number;
  /**
   * Products per page (1-60).
   *
   * @default 20
   * @minimum 1
   * @maximum 60
   */
  page_size?: number;
  /**
   * Sort order: price_asc (cheapest first), price_desc, or sales (best recent sellers first).
   * Default: the site's relevance order. Sorted pages carry no sponsored products.
   */
  sort?: 'price_asc' | 'price_desc' | 'sales' | (string & {}) | null;
  /** Lowest price in Chinese yuan (CNY). */
  min_price_cny?: number | null;
  /**
   * Highest price in Chinese yuan (CNY). The filter uses the site's lowest listed price, so a
   * product priced per variant can show a higher price; sponsored products can fall outside the
   * range.
   */
  max_price_cny?: number | null;
  /**
   * Only suppliers in this mainland China province, in English or Chinese, e.g. 'Guangdong',
   * 'Zhejiang' or '浙江'.
   */
  province?: string | null;
}

/**
 * Events on one AllEvents.in city page (optionally one category).
 *
 * Returns name, link, start/end date, status, venue name and address, city, region, country and
 * coordinates. 2 credits; an empty page is free.
 */
export interface AllEventsSearchRequest {
  /** City slug as in the site's URL, e.g. 'nashville', 'toronto' */
  city: string;
  /** Category slug (e.g. 'music', 'festivals'); default all */
  category?: string | null;
}

/**
 * Drop-in replacement for retired Amadeus Self-Service Flight Cheapest Date Search (`GET
 * /v1/shopping/flight-dates`).
 */
export interface AmadeusCheapestDatesRequest {
  /** 3-letter IATA origin airport code. */
  origin: string;
  /** 3-letter IATA destination airport code. */
  destination: string;
  /** Center departure date (`YYYY-MM-DD`). */
  departureDate: string;
  /**
   * When true, scan one-way fares.
   *
   * @default false
   */
  oneWay?: boolean;
  /**
   * Sets the return date: `departureDate` plus this many days. Every scanned departure keeps that
   * return date, so trip length varies; read `returnDate` (ignored when `oneWay` is true).
   *
   * @default 5
   */
  duration?: number | null;
  /**
   * Number of departure days to scan around `departureDate` (3-60).
   *
   * @default 14
   * @minimum 3
   * @maximum 60
   */
  dateWindowDays?: number;
  /** Optional maximum price filter. */
  maxPrice?: number | null;
  /**
   * 3-letter ISO currency code.
   *
   * @default "USD"
   */
  currencyCode?: string;
}

/**
 * Drop-in replacement for retired Amadeus Self-Service Flight Offers Search (`GET
 * /v2/shopping/flight-offers`).
 */
export interface AmadeusFlightOffersRequest {
  /** 3-letter IATA origin airport code (e.g. `JFK`). */
  originLocationCode: string;
  /** 3-letter IATA destination airport code (e.g. `LAX`). */
  destinationLocationCode: string;
  /** Outbound departure date (`YYYY-MM-DD`). */
  departureDate: string;
  /** Optional return date (`YYYY-MM-DD`). Omit for one-way. */
  returnDate?: string | null;
  /**
   * Number of adult passengers (1-9).
   *
   * @default 1
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /**
   * Number of child passengers (0-9).
   *
   * @default 0
   * @minimum 0
   * @maximum 9
   */
  children?: number;
  /**
   * Number of infant passengers (0-9).
   *
   * @default 0
   * @minimum 0
   * @maximum 9
   */
  infants?: number;
  /**
   * Cabin class.
   *
   * @default "ECONOMY"
   */
  travelClass?: 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST' | (string & {});
  /**
   * When true, return only nonstop flights.
   *
   * @default false
   */
  nonStop?: boolean;
  /** Optional list of 2-letter IATA airline codes to include. */
  includedAirlineCodes?: string[] | null;
  /** Optional list of 2-letter IATA airline codes to exclude. */
  excludedAirlineCodes?: string[] | null;
  /** Optional maximum total price filter. */
  maxPrice?: number | null;
  /**
   * 3-letter ISO currency code (e.g. `USD`, `EUR`, `GBP`).
   *
   * @default "USD"
   */
  currencyCode?: string;
  /**
   * Maximum flight offers to return (1-250).
   *
   * @default 50
   * @minimum 1
   * @maximum 250
   */
  max?: number;
}

/**
 * Drop-in replacement for retired Amadeus Self-Service Flight Price Analysis (`GET
 * /v1/analytics/itinerary-price-metrics`).
 */
export interface AmadeusPriceMetricsRequest {
  /** 3-letter IATA origin airport code. */
  originIataCode: string;
  /** 3-letter IATA destination airport code. */
  destinationIataCode: string;
  /** Departure date (`YYYY-MM-DD`). */
  departureDate: string;
  /**
   * 3-letter ISO currency code.
   *
   * @default "USD"
   */
  currencyCode?: string;
  /** Return date (`YYYY-MM-DD`) to analyze round-trip prices. Needed when `oneWay` is false. */
  returnDate?: string | null;
  /**
   * True for one-way prices, false for round-trip prices (send `returnDate` too). Defaults to
   * one-way unless `returnDate` is given.
   */
  oneWay?: boolean | null;
}

/**
 * Amazon Best Sellers, New Releases, Movers & Shakers, or Most Wished For charts.
 *
 * Returns up to 30 ranked products per page across 22 Amazon storefronts, with rank, ASIN, title,
 * price, rating, ratings count, image, and URL.
 */
export interface AmazonBestsellersRequest {
  /**
   * Category slug (e.g. `electronics`, `books`, `home-garden`, `beauty`, `toys-and-games`,
   * `kitchen`). Omit for the store's top-level chart.
   */
  category?: string | null;
  /**
   * Amazon chart type: `bestsellers`, `new-releases`, `movers-and-shakers`, or `most-wished-for`.
   *
   * @default "bestsellers"
   */
  list_type?: 'bestsellers' | 'new-releases' | 'movers-and-shakers' | 'most-wished-for' | (string & {});
  /**
   * Optional full Amazon Best Sellers / New Releases URL (overrides `category`, `list_type`, and
   * `domain`).
   */
  url?: string | null;
  /**
   * Amazon storefront domain (e.g. `amazon.com`, `amazon.co.uk`, `amazon.de`, `amazon.co.jp`) or
   * 2-letter country code. Defaults to `amazon.com`.
   */
  domain?: string | null;
  /**
   * Chart page (1 or 2).
   *
   * @default 1
   * @minimum 1
   * @maximum 2
   */
  page?: number;
}

/**
 * A product's ratings histogram and featured reviews.
 *
 * The `/product-reviews` list requires sign-in, so this answers with the product page's own
 * reviews widget: the 5→1 histogram, the global ratings count, and the featured reviews.
 */
export interface AmazonReviewsRequest {
  /**
   * Amazon's 10-character product id: `asin` of a result from `POST /v1/amazon/search`, or the
   * code after `/dp/` in an amazon.com link.
   */
  asin: string;
  /**
   * Amazon storefront domain (e.g. `amazon.com`, `amazon.co.uk`, `amazon.de`) or 2-letter country
   * code. Defaults to `amazon.com`.
   */
  domain?: string | null;
}

/**
 * Amazon product search.
 *
 * One page (~48) of result cards. Prices follow the point of sale Amazon picks for the request (a
 * Canadian one answers CAD): `price_text` is the display string verbatim with a best-effort
 * `currency` guess — never silently USD'd. Sponsored rows are labelled, not dropped.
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
  /**
   * Amazon storefront domain (e.g. `amazon.com`, `amazon.co.uk`, `amazon.de`, `amazon.co.jp`,
   * `amazon.ca`) or 2-letter country code (`us`, `uk`, `de`, `fr`, `it`, `es`, `ca`, `jp`, `au`,
   * `in`, etc.). Defaults to `amazon.com`.
   */
  domain?: string | null;
}

/** Read complete AniList anime or manga metadata by numeric AniList ID. */
export interface AniListMediaRequest {
  /**
   * Numeric AniList media ID (e.g. 16498).
   *
   * @minimum 1
   */
  media_id: number;
}

/** Search AniList anime and manga titles by keyword, genre, year, and sort order. */
export interface AniListSearchRequest {
  /** Optional anime or manga title keyword (e.g. 'Attack on Titan'). */
  query?: string | null;
  /**
   * Media type: ANIME or MANGA.
   *
   * @default "ANIME"
   */
  media_type?: 'ANIME' | 'MANGA' | (string & {});
  /** Optional genre filter (e.g. 'Action', 'Sci-Fi', 'Fantasy'). */
  genre?: string | null;
  /** Optional release season year. */
  year?: number | null;
  /**
   * Sort order.
   *
   * @default "POPULARITY_DESC"
   */
  sort?: 'POPULARITY_DESC' | 'SCORE_DESC' | 'TRENDING_DESC' | 'START_DATE_DESC' | 'FAVOURITES_DESC' | (string & {});
  /**
   * 1-based page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Items per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** One Apartments.com property with floor plans and unit availability. */
export interface ApartmentsPropertyRequest {
  /** An apartments.com property URL matching https://www.apartments.com/<slug>/<listing_id>/. */
  url: string;
}

/** Apartments.com US rental search. */
export interface ApartmentsSearchRequest {
  /** US city and state ('Austin, TX', 'austin-tx') or Apartments.com city URL. */
  location: string;
  /** Minimum bedrooms (0 for studio). */
  min_beds?: number | null;
  /** Maximum bedrooms. */
  max_beds?: number | null;
  /** Minimum monthly rent in USD. */
  min_price?: number | null;
  /** Maximum monthly rent in USD. */
  max_price?: number | null;
  /** Optional pet filter: 'dogs', 'cats', or 'both'. */
  pet_friendly?: string | null;
  /**
   * Result page (1-28).
   *
   * @default 1
   * @minimum 1
   * @maximum 28
   */
  page?: number;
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

/** Fetch Apple App Store top free or top paid app charts. */
export interface AppstoreChartsRequest {
  /**
   * 2-letter App Store country code.
   *
   * @default "us"
   */
  country?: string;
  /**
   * Chart type (`top-free` or `top-paid`).
   *
   * @default "top-free"
   */
  chart?: 'top-free' | 'top-paid' | (string & {});
  /**
   * Number of ranked apps to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search European and remote tech jobs on Arbeitnow. */
export interface ArbeitnowJobsRequest {
  /** Optional keyword matched against title, company, and tags. */
  query?: string | null;
  /** Optional city or country substring filter (e.g. 'Berlin', 'Munich', 'Remote'). */
  location?: string | null;
  /**
   * Return only remote-eligible jobs.
   *
   * @default false
   */
  remote_only?: boolean;
  /** Optional job tag filter. */
  tag?: string | null;
  /**
   * 1-based page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Maximum jobs to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** One archive.org item's metadata, optionally with its files. */
export interface ArchiveItemRequest {
  /** Item identifier, or its archive.org details, download or metadata URL. */
  identifier: string;
  /**
   * Also return the item's files with direct download URLs.
   *
   * @default false
   */
  include_files?: boolean;
  /**
   * With include_files, keep only these formats (e.g. EPUB, Text PDF, MP3) or extensions (pdf,
   * epub).
   */
  file_formats?: string[] | null;
}

/** One page of archive.org items matching the filters. */
export interface ArchiveSearchRequest {
  /** Free text, or archive.org query syntax (e.g. 'title:(moby dick) AND year:[1900 TO 1930]'). */
  query?: string | null;
  /** Match titles only. */
  title?: string | null;
  /** Match creators/authors only. */
  creator?: string | null;
  /**
   * Keep one media type: texts, movies, audio, software, image, data, collection, web or
   * opensource.
   */
  mediatype?: 'texts' | 'movies' | 'audio' | 'software' | 'image' | 'data' | 'collection' | 'web' | 'opensource' | (string & {}) | null;
  /** Keep one collection id. */
  collection?: string | null;
  /** Language code, e.g. eng. */
  language?: string | null;
  /** Earliest year (inclusive). */
  year_from?: number | null;
  /** Latest year (inclusive). */
  year_to?: number | null;
  /**
   * Result order.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'downloads_desc' | 'downloads_asc' | 'date_desc' | 'date_asc' | 'title_asc' | 'title_desc' | 'creator_asc' | 'rating_desc' | (string & {});
  /**
   * Results page.
   *
   * @default 1
   * @minimum 1
   * @maximum 10000
   */
  page?: number;
  /**
   * Results per page (1-100).
   *
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  rows?: number;
}

/** Wayback Machine snapshots of one URL. */
export interface ArchiveWaybackRequest {
  /** Page URL (scheme optional). */
  url: string;
  /**
   * available: the closest snapshot. snapshots: the capture list, oldest first.
   *
   * @default "available"
   */
  mode?: 'available' | 'snapshots' | (string & {});
  /** With mode=available, prefer snapshots near this YYYYMMDDhhmmss time. */
  timestamp?: string | null;
  /**
   * With mode=snapshots, max captures.
   *
   * @default 100
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
  /** With snapshots, first year. */
  year_from?: number | null;
  /** With snapshots, last year. */
  year_to?: number | null;
}

/** Read complete arXiv preprint metadata by arXiv ID or URL. */
export interface ArxivPaperRequest {
  /** arXiv ID (e.g. '1706.03762', '2402.05964v2') or arxiv.org URL. */
  arxiv_id: string;
}

/** Search arXiv research preprints by keyword and optional subject category. */
export interface ArxivSearchRequest {
  /** Search keywords or arXiv field expression (e.g. 'transformer', 'ti:diffusion'). */
  query: string;
  /** Optional arXiv category filter (e.g. 'cs.AI', 'cs.CL', 'cs.LG', 'q-fin.PM'). */
  category?: string | null;
  /**
   * Sort order.
   *
   * @default "relevance"
   */
  sort_by?: 'relevance' | 'submitted' | 'updated' | (string & {});
  /**
   * Zero-based result offset for pagination (0-5000).
   *
   * @default 0
   * @minimum 0
   * @maximum 5000
   */
  start?: number;
  /**
   * Papers per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** A customer-owned S3 or GCS bucket for finished async jobs. */
export interface AsyncDestinationRequest {
  /** Display name, unique per account. */
  name: string;
  /**
   * `s3` for AWS/R2/B2/MinIO and any S3-compatible store; `gcs` for a Google Cloud Storage HMAC key (its S3-compatibility endpoint).
   *
   * @default "s3"
   */
  kind?: 's3' | 'gcs' | (string & {});
  /** Bucket name. It must already exist and the credentials must be allowed to write to it. */
  bucket: string;
  /**
   * Optional key prefix inside the bucket, for example `scrapercompany`. A job writes
   * `<prefix>/async-jobs/<date>/<job_id>/manifest.json` and one gzipped object per item under
   * `items/`.
   */
  prefix?: string | null;
  /** S3 region (ignored for GCS, which uses `auto`). */
  region?: string | null;
  /**
   * Optional custom S3 endpoint (R2, B2, MinIO). It must be public HTTPS: the hostname is resolved
   * when the destination is saved and again on every upload, and private, loopback, link-local,
   * CGNAT and cloud-metadata addresses are rejected, including after a redirect. GCS always uses
   * `https://storage.googleapis.com`.
   */
  endpoint?: string | null;
  /**
   * Use path-style addressing, needed by some S3-compatible stores (MinIO, B2). GCS always uses
   * virtual-host style.
   *
   * @default false
   */
  path_style?: boolean;
  /**
   * How each item object is encoded. `json` and `jsonl` are one gzipped JSON document per item;
   * `csv` is one gzipped row. `manifest.json` lists the object keys.
   *
   * @default "json"
   */
  format?: 'json' | 'jsonl' | 'csv' | (string & {});
  /** S3 access key id, or a GCS HMAC key id. */
  access_key_id: string;
  /** S3 secret access key, or a GCS HMAC secret. Stored encrypted and never returned. */
  secret_access_key: string;
}

/** A ScraperAPI-style callback object; only webhooks are supported. */
export interface AsyncJobCallback {
  /**
   * Callback transport. `webhook` is the only supported value.
   *
   * @default "webhook"
   */
  type?: string;
  /** Public HTTPS endpoint that receives the signed completion event. */
  url: string;
}

/**
 * One operation in an asynchronous job.
 *
 * Name the work one way: `operation` (an operation id such as
 * `google_calendar`, or `METHOD /path`), `path` with an optional `method`,
 * or `url` for the generic scrape endpoint.
 */
export interface AsyncJobItem {
  /**
   * Operation id (`google_calendar`) or `METHOD /path` (`POST /v1/calendar`). Get the list from
   * `GET /v1/async/operations`.
   */
  operation?: string | null;
  /** HTTP method for a `path` item. Defaults to `POST`. */
  method?: string | null;
  /** Route path for a `path` item, for example `/v1/calendar`. */
  path?: string | null;
  /**
   * Shorthand for the generic scrape endpoint: this URL is fetched as a `/v1/scrape` job. Other
   * item fields in `body` are passed through.
   */
  url?: string | null;
  /** The operation's JSON request body, exactly as the synchronous endpoint takes it. */
  body?: Record<string, unknown>;
  /** Query-string parameters, for a GET operation. */
  query?: Record<string, unknown>;
  /** Optional customer label returned with this item. */
  label?: string | null;
}

/**
 * Submit one operation or a batch of operations to run in the background.
 *
 * Either supply `items`, or put one operation's fields (`operation`, `path` with `method`, or
 * `url`, plus `body`) at the top level for a single job.
 */
export interface AsyncJobRequest {
  /**
   * One to 500 operations. Each keeps its own method, path, body, query and label. Omit when
   * submitting a single operation at the top level.
   */
  items?: AsyncJobItem[] | null;
  /** Single-job shorthand: operation id or `METHOD /path`. */
  operation?: string | null;
  /** Single-job shorthand: HTTP method for `path`. */
  method?: string | null;
  /** Single-job shorthand: route path such as `/v1/calendar`. */
  path?: string | null;
  /** Single-job shorthand for the generic scrape endpoint. */
  url?: string | null;
  /** Single-job shorthand: the operation's JSON body. */
  body?: Record<string, unknown>;
  /** Single-job shorthand: query-string parameters. */
  query?: Record<string, unknown>;
  /** Single-job shorthand: label returned with the item. */
  label?: string | null;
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
   * Optional public HTTPS endpoint. A signed `async_job.completed` event is POSTed after the job
   * reaches a terminal state. Verify `x-scrapercompany-signature` (HMAC-SHA256 of
   * `x-scrapercompany-timestamp` + `.` + the raw body) with the enabled HTTPS webhook secret for
   * this URL, or with `GET /v1/async/callback-secret` when the URL is not an enabled registered
   * webhook. For 24 hours after rotating the account secret the header lists both HMACs,
   * comma-separated. Dedupe on `x-scrapercompany-delivery`.
   */
  callback_url?: string | null;
  /** ScraperAPI-style webhook callback object. An alternative to `callback_url`. */
  callback?: AsyncJobCallback | null;
  /**
   * Saved S3/GCS destination (`POST /v1/async/destinations`) to upload the finished job to.
   * Delivery is independent of the scrape outcome.
   */
  destination_id?: string | null;
  /** Caller metadata echoed unchanged in status responses and webhooks. Maximum 8 KB. */
  meta?: Record<string, unknown>;
  /**
   * Stop starting items once this many credits are spent or reserved. An item starts only when
   * credits already spent, plus the listed price of items in flight, plus this item's listed
   * price, fit under the limit. The listed price is the synchronous route cost; the charge is
   * never higher. Items that do not fit are cancelled.
   */
  max_credits?: number | null;
  /**
   * When true, the completion webhook includes item response bodies if they fit in 256 KB.
   * Otherwise the webhook is a summary plus `results_url`. Polling follows its own
   * `include_results` query parameter.
   *
   * @default false
   */
  include_results?: boolean;
}

/**
 * A recurring async job: one operation/batch, run on a cadence.
 *
 * Send `items` for a fixed batch, or one `operation` with `inputs` to run it over up to 5,000
 * rows, with dates relative to each run.
 */
export interface AsyncScheduleRequest {
  /**
   * One to 500 operations. Each keeps its own method, path, body, query and label. Omit when
   * submitting a single operation at the top level.
   */
  items?: AsyncJobItem[] | null;
  /** Single-job shorthand: operation id or `METHOD /path`. */
  operation?: string | null;
  /** Single-job shorthand: HTTP method for `path`. */
  method?: string | null;
  /** Single-job shorthand: route path such as `/v1/calendar`. */
  path?: string | null;
  /** Single-job shorthand for the generic scrape endpoint. */
  url?: string | null;
  /** Single-job shorthand: the operation's JSON body. */
  body?: Record<string, unknown>;
  /** Single-job shorthand: query-string parameters. */
  query?: Record<string, unknown>;
  /** Single-job shorthand: label returned with the item. */
  label?: string | null;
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
   * Optional public HTTPS endpoint. A signed `async_job.completed` event is POSTed after the job
   * reaches a terminal state. Verify `x-scrapercompany-signature` (HMAC-SHA256 of
   * `x-scrapercompany-timestamp` + `.` + the raw body) with the enabled HTTPS webhook secret for
   * this URL, or with `GET /v1/async/callback-secret` when the URL is not an enabled registered
   * webhook. For 24 hours after rotating the account secret the header lists both HMACs,
   * comma-separated. Dedupe on `x-scrapercompany-delivery`.
   */
  callback_url?: string | null;
  /** ScraperAPI-style webhook callback object. An alternative to `callback_url`. */
  callback?: AsyncJobCallback | null;
  /**
   * Saved S3/GCS destination (`POST /v1/async/destinations`) to upload the finished job to.
   * Delivery is independent of the scrape outcome.
   */
  destination_id?: string | null;
  /** Caller metadata echoed unchanged in status responses and webhooks. Maximum 8 KB. */
  meta?: Record<string, unknown>;
  /**
   * Stop starting items once this many credits are spent or reserved. An item starts only when
   * credits already spent, plus the listed price of items in flight, plus this item's listed
   * price, fit under the limit. The listed price is the synchronous route cost; the charge is
   * never higher. Items that do not fit are cancelled.
   */
  max_credits?: number | null;
  /**
   * When true, the completion webhook includes item response bodies if they fit in 256 KB.
   * Otherwise the webhook is a summary plus `results_url`. Polling follows its own
   * `include_results` query parameter.
   *
   * @default false
   */
  include_results?: boolean;
  /** Display name, unique per account. */
  name: string;
  /**
   * How often to run. `hourly` is the fastest; `manual` creates a schedule that only `POST
   * .../run` starts. Missed slots are skipped, not replayed.
   *
   * @default "daily"
   */
  cadence?: 'hourly' | 'every_6h' | 'twice_daily' | 'daily' | 'weekly' | 'manual' | (string & {});
  /**
   * Hour of the day in `timezone` for `daily`/`weekly`; ignored by interval cadences.
   *
   * @default 0
   * @minimum 0
   * @maximum 23
   */
  run_hour?: number;
  /**
   * Day for `weekly`: 0 = Monday, 6 = Sunday.
   *
   * @default 0
   * @minimum 0
   * @maximum 6
   */
  weekday?: number;
  /**
   * IANA timezone for `run_hour`/`weekday` (`America/New_York`). Interval cadences advance from
   * the previous run in UTC.
   *
   * @default "UTC"
   */
  timezone?: string;
  /**
   * Pause a schedule (false) without deleting it.
   *
   * @default true
   */
  enabled?: boolean;
}

/** One theme park's ticket price and status for every visit date. */
export interface AttractionCalendarRequest {
  /** Park id from GET /v1/attractions/parks, e.g. `dollywood` or `alton-towers`. */
  park?: string | null;
  /**
   * The park's website or ticket-shop URL, instead of `park`. Parks sharing one site are told
   * apart by path (`https://www.sixflags.com/knotts`).
   */
  url?: string | null;
  /** First visit date, `YYYY-MM-DD`; defaults to today where the park is. */
  start_date?: string | null;
  /**
   * Visit dates to return from start_date, 1 to 92. Each started 31 days is billed separately.
   *
   * @default 31
   * @minimum 1
   * @maximum 92
   */
  days?: number;
  /**
   * Also return each date's capacity numbers (daily capacity, tickets sold, remaining, percent
   * available) where the park's shop states them. Only for parks whose `capacity` is true in GET
   * /v1/attractions/parks (others answer 422, free). Adds 2 credits per started 31 days.
   *
   * @default false
   */
  include_capacity?: boolean;
}

export interface AutoScoutDetailRequest {
  /**
   * An AutoScout24 listing URL on a country site: /offers/ on .com, or that site's own listing
   * path (/angebote/, /offres/, /annunci/, ...).
   */
  url: string;
}

export interface AutoScoutSearchRequest {
  /** An AutoScout24 search URL (any country site); overrides make/model. */
  url?: string | null;
  /** Vehicle make slug, e.g. 'bmw'. Needed unless url is given. */
  make?: string | null;
  /** Model group slug, e.g. '3-series'. */
  model?: string | null;
  /**
   * Maximum vehicles to return (one page).
   *
   * @default 20
   * @minimum 1
   * @maximum 20
   */
  limit?: number;
}

export interface AutoTraderSearchRequest {
  /** An AutoTrader search URL; overrides the make/model/zip fields. */
  url?: string | null;
  /** Vehicle make slug, e.g. 'honda'. Needed unless url is given. */
  make?: string | null;
  /** Vehicle model slug, e.g. 'civic'. */
  model?: string | null;
  /** 5-digit US ZIP code for the search area. */
  zip?: string | null;
  /**
   * Maximum vehicles to return (one page).
   *
   * @default 25
   * @minimum 1
   * @maximum 25
   */
  limit?: number;
}

/**
 * Upcoming concerts on one Bandsintown city page.
 *
 * Returns concert name, link, start time, artist, venue name and the public RSVP total per concert
 * (a demand signal). Never who RSVP'd.
 */
export interface BandsintownSearchRequest {
  /** City slug as in the site's URL (e.g. 'nashville-tn', 'new-york-ny') */
  city: string;
  /** Optional date YYYY-MM-DD */
  date?: string | null;
}

/** Look up payment card scheme, type, tier, issuing bank, and country by 6-8 digit BIN/IIN. */
export interface BankingBinRequest {
  /** First 6 to 8 digits of a payment card (BIN / IIN). */
  bin: string;
}

/** Official public and bank holidays for 100+ countries. */
export interface BankingHolidaysRequest {
  /** ISO 3166-1 alpha-2 country code (e.g. `US`, `GB`, `DE`, `FR`, `JP`). */
  country_code: string;
  /** Calendar year (defaults to current UTC year). */
  year?: number | null;
}

/** Validate an IBAN (ISO 13616 mod-97) and resolve issuing bank & BIC. */
export interface BankingIbanRequest {
  /** International Bank Account Number (spaces/hyphens allowed). */
  iban: string;
}

/** Validate a 9-digit US ABA routing number and look up bank & ACH/Wire support. */
export interface BankingRoutingRequest {
  /** 9-digit US ABA routing transit number (e.g. `021000021`). */
  routing_number: string;
}

/** Validate and look up a SWIFT / BIC code (8 or 11 characters). */
export interface BankingSwiftRequest {
  /** 8- or 11-character SWIFT / BIC code (e.g. `CHASUS33`, `COBADEFFXXX`). */
  bic: string;
}

/** Fetch one Bayt.com job posting in full. */
export interface BaytJobRequest {
  /** Full Bayt job URL or relative /en/... path. */
  url: string;
}

/** Search Bayt.com MENA job listings. */
export interface BaytJobsRequest {
  /** Job title or keywords (e.g. 'python', 'accountant'). */
  query?: string | null;
  /**
   * Bayt country or 'international' for all MENA markets.
   *
   * @default "international"
   */
  country?: Country14 | (string & {});
  /**
   * Result page (1-based, up to 30 jobs per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
}

/** Full Better Business Bureau business profile. */
export interface BbbBusinessRequest {
  /** BBB business profile URL or relative path (e.g. '/us/tx/austin/profile/...'). */
  url: string;
}

/** Paginated customer reviews for a Better Business Bureau business. */
export interface BbbReviewsRequest {
  /** BBB business profile URL (business_id and bbb_id are extracted automatically). */
  url?: string | null;
  /** BBB businessId when url is omitted. */
  business_id?: string | null;
  /** Local BBB bureau ID (bbbId) when url is omitted. */
  bbb_id?: string | null;
  /**
   * Review page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Reviews per page (1-50).
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
}

/** Better Business Bureau (BBB.org) business directory search. */
export interface BbbSearchRequest {
  /** Business name, service, or category (e.g. 'plumber', 'roofing'). */
  query: string;
  /** US or Canadian city, state/province, or postal code (e.g. 'Austin, TX'). */
  location?: string | null;
  /**
   * When true, return only BBB Accredited businesses.
   *
   * @default false
   */
  accredited_only?: boolean;
  /** Filter by BBB letter grade. */
  min_rating?: MinRating | (string & {}) | null;
  /**
   * Result sort order.
   *
   * @default "Relevance"
   */
  sort?: 'Relevance' | 'Distance' | 'Rating' | 'AToZ' | 'ZToA' | (string & {});
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Businesses per page (1-50).
   *
   * @default 15
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
}

/** Fetch paginated comments for a Bilibili video. */
export interface BilibiliCommentsRequest {
  /** Bilibili BV ID, aid, or video URL. */
  video: string;
  /**
   * Comment page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Comments per page (1-40).
   *
   * @default 20
   * @minimum 1
   * @maximum 40
   */
  page_size?: number;
  /**
   * Comment sort: 2 (hot/top), 1 (likes), 0 (newest).
   *
   * @default 2
   */
  sort?: 0 | 1 | 2 | number;
}

/** List trending/popular Bilibili videos. */
export interface BilibiliPopularRequest {
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Videos per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
}

/** Search Bilibili videos by keyword. */
export interface BilibiliSearchRequest {
  /** Search keyword. */
  query: string;
  /**
   * Sort order: relevance, views (click), newest (pubdate), danmaku (dm), or favorites (stow).
   *
   * @default "totalrank"
   */
  order?: 'totalrank' | 'click' | 'pubdate' | 'dm' | 'stow' | (string & {});
  /**
   * Result page (1-based, 20 videos per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** Fetch a Bilibili creator profile card. */
export interface BilibiliUserRequest {
  /** Numeric Bilibili mid or space.bilibili.com URL. */
  user: string;
}

/** Fetch full Bilibili video metadata and stats. */
export interface BilibiliVideoRequest {
  /** Bilibili BV ID (e.g. 'BV1BR1uzxE2C'), av ID, or video URL. */
  video: string;
}

/** Bing Images: one page of image results for a query. */
export interface BingImagesRequest {
  /** Search query. */
  q: string;
  /**
   * 1-based image to start from; 36 is the second page of 35.
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  first?: number;
  /**
   * Images per page (Bing serves up to 35).
   *
   * @default 35
   * @minimum 1
   * @maximum 35
   */
  count?: number;
  /**
   * Bing `mkt` (`en-US`, `de-DE`). Defaults to `en-US`; without a market Bing would answer for the
   * server's own country.
   */
  market?: string | null;
}

/** Bing News: one page of news cards for a query. */
export interface BingNewsRequest {
  /** Search query. */
  q: string;
  /**
   * 1-based card to start from; 11 skips the first ten.
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  first?: number;
  /**
   * Cards to ask for (Bing often answers a few fewer).
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  count?: number;
  /** Only stories from the past hour, day, week or month. */
  freshness?: 'hour' | 'day' | 'week' | 'month' | (string & {}) | null;
  /**
   * `date` puts the newest stories first.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'date' | (string & {});
  /**
   * Bing `mkt` (`en-US`, `de-DE`). Defaults to `en-US`; without a market Bing would answer for the
   * server's own country.
   */
  market?: string | null;
}

/**
 * Bing organic web search.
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

/** Bing Shopping: product offers for a query. */
export interface BingShoppingRequest {
  /** Product search. */
  q: string;
  /**
   * Bing `mkt` (`en-US`, `de-DE`). Defaults to `en-US`; without a market Bing would answer for the
   * server's own country. Shopping answers in fewer markets than web search.
   */
  market?: string | null;
}

/** Bing Videos: one page of video results for a query. */
export interface BingVideosRequest {
  /** Search query. */
  q: string;
  /**
   * 1-based video to start from; the first page holds about 30, later pages about 24.
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  first?: number;
  /**
   * Bing `mkt` (`en-US`, `de-DE`). Defaults to `en-US`; without a market Bing would answer for the
   * server's own country.
   */
  market?: string | null;
}

/** Read cursor-paginated posts from a Bluesky account feed. */
export interface BlueskyPostsRequest {
  /** Bluesky handle, DID, or bsky.app profile URL. */
  actor: string;
  /**
   * Posts per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** Pagination cursor from the previous response. */
  cursor?: string | null;
  /**
   * Feed filter mode.
   *
   * @default "posts_with_replies"
   */
  feed_filter?: 'posts_with_replies' | 'posts_no_replies' | 'posts_with_media' | 'posts_and_author_threads' | (string & {});
}

/** Read a Bluesky user profile by handle, DID, or bsky.app profile URL. */
export interface BlueskyProfileRequest {
  /** Bluesky handle (e.g. 'bsky.app'), DID, or bsky.app profile URL. */
  actor: string;
}

/** Read a Bluesky post and its nested replies. */
export interface BlueskyThreadRequest {
  /** Bluesky post URL (bsky.app/profile/<handle>/post/<id>) or at:// URI. */
  post: string;
  /**
   * Maximum reply tree depth to fetch (0-20).
   *
   * @default 6
   * @minimum 0
   * @maximum 20
   */
  depth?: number;
}

/** Search Bluesky accounts and creators by keyword. */
export interface BlueskyUsersRequest {
  /** Search term for Bluesky handles, display names, or bios. */
  query: string;
  /**
   * Accounts per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** Pagination cursor from the previous response. */
  cursor?: string | null;
}

/**
 * Booking.com destination search: the properties Booking lists for a place and a stay, with the
 * stay price, review score and stars.
 *
 * Name the place with `query` (as a guest types it), with `dest_id` and
 * `dest_type` from `POST /v1/ota/booking/destinations`, or paste a
 * Booking search results link as `url`. Fields you send override the
 * link's. Each property carries the `pagename` and `country` that
 * `POST /v1/ota/booking` and `/v1/ota/booking/rooms` price.
 */
export interface BookingHotelsRequest {
  /**
   * Destination as a guest would type it: a city, region, district, landmark or airport. Booking
   * resolves free text itself; `search_information.destination` says what it chose. For an exact
   * place use `dest_id`.
   */
  query?: string | null;
  /**
   * Booking's destination id from `POST /v1/ota/booking/destinations` (negative for most cities,
   * e.g. Lisbon is `-2167973`).
   */
  dest_id?: number | null;
  /** The `dest_type` that came with `dest_id`. */
  dest_type?: 'airport' | 'city' | 'country' | 'district' | 'hotel' | 'landmark' | 'region' | (string & {}) | null;
  /**
   * A `booking.com/searchresults.html` link. Its destination, dates, guests, filters (`nflt`),
   * sort (`order`), currency and language are used unless this request sets them.
   */
  url?: string | null;
  /** First night of the stay, `YYYY-MM-DD`. Taken from `url` when it has one. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 90
   */
  nights?: number;
  /**
   * Adults across all rooms.
   *
   * @default 2
   * @minimum 1
   * @maximum 30
   */
  adults?: number;
  /** One age (0-17) per child. Booking prices children by age. */
  children_ages?: number[];
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 30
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
   * Booking's site language for names and labels (`en-us`, `en-gb`, `fr`, `de`, `es`, `it`,
   * `pt-pt`, `ja`...).
   *
   * @default "en-us"
   */
  language?: string;
  /**
   * Booking's own sort orders:
   *
   * - `popularity`: Our top picks (Booking's default)
   * - `upsort_bh`: Homes and apartments first
   * - `price`: Price, lowest first
   * - `price_from_high_to_low`: Price, highest first
   * - `review_score_and_price`: Best reviewed and lowest price
   * - `class`: Stars, highest first
   * - `class_asc`: Stars, lowest first
   * - `class_and_price`: Stars and price
   * - `distance_from_search`: Distance from the searched place
   * - `bayesian_review_score`: Top reviewed
   *
   * @default "popularity"
   */
  sort?: 'bayesian_review_score' | 'class' | 'class_and_price' | 'class_asc' | 'distance_from_search' | 'popularity' | 'price' | 'price_from_high_to_low' | 'review_score_and_price' | 'upsort_bh' | (string & {});
  /** Star classes to keep: any of `1`-`5` and `unrated`. */
  stars?: string[];
  /**
   * Booking's review filter: 6, 7, 8 or 9 and up. Booking also keeps properties with no reviews
   * yet (`review_score` null).
   */
  min_review_score?: 6 | 7 | 8 | 9 | number | null;
  /**
   * Booking's property types by name (`Hotels`, `Apartments`, `Hostels`, `Resorts`, `Villas`...)
   * or numeric `ht_id`. Booking groups some types with others, so a row's own `property_type` can
   * differ.
   */
  property_types?: string[];
  /** Lowest price per night, in `currency`. */
  price_min?: number | null;
  /** Highest price per night, in `currency`. */
  price_max?: number | null;
  /**
   * Only properties with a free-cancellation rate.
   *
   * @default false
   */
  free_cancellation?: boolean;
  /**
   * Only properties that take no prepayment.
   *
   * @default false
   */
  no_prepayment?: boolean;
  /** Keep properties with this meal plan. */
  meal_plan?: 'all_inclusive' | 'all_meals' | 'breakfast' | 'breakfast_and_dinner' | 'breakfast_and_lunch' | 'kitchen' | (string & {}) | null;
  /**
   * Advanced: Booking's own filter string (the `nflt` parameter of a search link, e.g.
   * `hotelfacility=107;di=929`), added to the fields above.
   */
  filters?: string;
  /**
   * Properties to return, in Booking's order. Billed per started 25 returned.
   *
   * @default 25
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
  /**
   * Properties to skip: page on with `pagination.next_offset`. Booking lists about 1,000
   * properties per search at most.
   *
   * @default 0
   * @minimum 0
   * @maximum 1000
   */
  offset?: number;
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and CA
   * visitors saw 276 for the same night - so this asks for the price a visitor from that country
   * sees. The answer's `point_of_sale` block echoes it, with a `warning` when the price could not
   * be confirmed as seen from that country (it may then be the default market's). Omit for the
   * previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
}

/** Booking.com's own price calendar — 61 priced dates in one call. */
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
   * Any value 1-8 works.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 8
   */
  rooms?: number;
  /**
   * Only price one room that seats every adult. Booking's calendar answers a party no single room
   * fits that night with the cheapest set of rooms, summed (3 adults on a night with only Doubles:
   * a 1-adult room plus a 2-adult room). With this on, those nights come back unpriced with
   * `availability: no_single_room` and the summed figure in `multi_room_price`. Needs `rooms` 1
   * and `adults` 2 or more. Each smaller party is read too, so it adds 6 credits per adult below
   * the party (3 adults: 12 + 12 = 24 credits).
   *
   * @default false
   */
  single_room?: boolean;
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and CA
   * visitors saw 276 for the same night - so this asks for the price a visitor from that country
   * sees. The answer's `point_of_sale` block echoes it, with a `warning` when the price could not
   * be confirmed as seen from that country (it may then be the default market's). Omit for the
   * previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
  /**
   * `after_promotions` (default): each available night is re-priced from Booking's own search listing for the hotel, so `price` is the lowest price a guest pays that night after promotions (it matches the cheapest rate in `POST /v1/ota/booking/rooms`), with the calendar's figure in `standard_price`, Booking's crossed-out price in `original_price`, and `on_promotion`, `discount_percent` and `deal_badges`. `price_source` says where each night's price came from (`search`, `rooms` when verified for `single_room: true`, or `calendar` when the listing could not price it). Up to 62 days per call; adds 1 credit per night priced from the listing. Pass `standard` for Booking's pre-promotion calendar price (12 credits, up to 365 days).
   *
   * @default "after_promotions"
   */
  price_mode?: 'standard' | 'after_promotions' | (string & {});
}

/**
 * Booking.com guest reviews for one property.
 *
 * Ratings are 0-10. `sort` accepts the enums Booking's own UI lists.
 * `text` filters reviews by keyword — Booking counts matches upstream, so
 * a keyworded page can return fewer rows than `limit`.
 */
export interface BookingReviewsRequest {
  /** URL slug returned by `POST /v1/ota/booking/search`. Taken from `url` when it is given. */
  pagename: string;
  /**
   * Two-letter segment before the slug in that URL.
   *
   * @default "us"
   */
  country?: Country | (string & {});
  /** A Booking.com hotel page link, instead of `pagename` and `country`. */
  url?: string | null;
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
   * One of Booking's own sort enums: `MOST_RELEVANT`, `NEWEST_FIRST`, `OLDEST_FIRST`, `SCORE_DESC`
   * (highest scores first), `SCORE_ASC` (lowest first).
   *
   * @default "MOST_RELEVANT"
   */
  sort?: 'MOST_RELEVANT' | 'NEWEST_FIRST' | 'OLDEST_FIRST' | 'SCORE_ASC' | 'SCORE_DESC' | (string & {});
  /** Keyword filter Booking applies server-side. */
  text?: string | null;
}

/**
 * Booking.com room types and after-promotion rate plans across a date range (up to 31 check-in
 * dates in one call).
 *
 * Prices the whole range for the `country_market` you ask for, skips sold-out dates
 * when `nights` is 1 and there are more than 3 dates, and returns every room type
 * and after-promotion rate plan per date with `original_price`, `on_promotion`,
 * `discount_percent`, a `tax_included` flag and the `free_cancellation` and
 * `non_refundable` flags.
 */
export interface BookingRoomsCalendarRequest {
  /**
   * URL slug returned by `POST /v1/ota/booking/search`, e.g. `avenir-montmartre` from
   * `booking.com/hotel/fr/avenir-montmartre.html`.
   */
  pagename: string;
  /**
   * Two-letter segment before the slug in that URL.
   *
   * @default "us"
   */
  country?: Country | (string & {});
  /** First check-in date (defaults to today). */
  start?: string | null;
  /**
   * Number of consecutive check-in dates to price (1-31).
   *
   * @default 7
   * @minimum 1
   * @maximum 31
   */
  days?: number;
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
   * Any value 1-8 works.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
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
   * Keep only rate plans whose room seats the full party (`fits_occupancy` true when occupancy is
   * labelled). Nights where no single room seats all adults come back with `availability:
   * no_single_room` and empty `rooms`.
   *
   * @default false
   */
  single_room?: boolean;
  /**
   * Visitor country (point of sale), two letters, e.g. `GB`. Booking and Agoda price by the
   * visitor's country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and CA
   * visitors saw 276 for the same night - so this asks for the price a visitor from that country
   * sees. The answer's `point_of_sale` block echoes it, with a `warning` when the price could not
   * be confirmed as seen from that country (it may then be the default market's). Omit for the
   * previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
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
   * Any value 1-8 works.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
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
   * visitor's country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and CA
   * visitors saw 276 for the same night - so this asks for the price a visitor from that country
   * sees. The answer's `point_of_sale` block echoes it, with a `warning` when the price could not
   * be confirmed as seen from that country (it may then be the default market's). Omit for the
   * previous behaviour.
   */
  country_market?: CountryMarket | (string & {}) | null;
  /**
   * Browser profile for the Booking.com page: `desktop` (default, 12 credits) or `mobile` (18
   * credits, requests the mobile web view to surface `Mobile-only price` discounts where offered).
   *
   * @default "desktop"
   */
  device?: 'desktop' | 'mobile' | (string & {});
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

/** Lookup a Brazilian company by 14-digit CNPJ (Receita Federal). */
export interface BrazilCnpjLookupRequest {
  /** 14-digit Brazilian CNPJ (digits or formatted). */
  cnpj: string;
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
  /**
   * ISO currency for the returned prices. It is part of the request, so it does not depend on
   * where the request is served from.
   */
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
   * Occupancy. Any value 1-8 works. Children are not supported by the calendar.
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
   * The calendar gives one price per night and never says which source it came from — usually a
   * mainstream OTA, but where a discounter undercuts them it reports the discounter. Measured on
   * four properties: three matched the cheapest mainstream OTA to the cent, the fourth's figure
   * was Super.com's at 15% under. Costs one offers lookup per sampled night, so it is a sample,
   * not every date.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  verify_sources?: number;
  /**
   * Return only essential fields per night (stay_date, rate, rate_total, rate_including_vat,
   * currency, rates_include_tax) for smaller responses over MCP. Omits base/tax/fees breakdown,
   * mainstream rates, and min_length_of_stay details.
   *
   * @default false
   */
  compact?: boolean;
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
   * Optional public HTTPS endpoint. A signed `job.completed` event is POSTed after the batch
   * finishes. Verify `x-scrapercompany-signature` with the enabled HTTPS webhook secret for this
   * URL, or with `GET /v1/async/callback-secret` when the URL is not an enabled registered
   * webhook. For 24 hours after rotating the account secret the header lists both HMACs,
   * comma-separated. Dedupe on `x-scrapercompany-delivery`. A submission is rejected with 503 when
   * callback signing is not enabled.
   */
  callback_url?: string | null;
}

/**
 * A forward horizon of nightly rates for one property.
 *
 * The cheapest call here by a wide margin: one call returns the whole window, so a 90-night sweep
 * costs one request, not 90.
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
  /**
   * ISO currency for the returned prices. It is part of the request, so it does not depend on
   * where the request is served from.
   */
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
   * Occupancy. Any value 1-8 works. Children are not supported by the calendar.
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
   * The calendar gives one price per night and never says which source it came from — usually a
   * mainstream OTA, but where a discounter undercuts them it reports the discounter. Measured on
   * four properties: three matched the cheapest mainstream OTA to the cent, the fourth's figure
   * was Super.com's at 15% under. Costs one offers lookup per sampled night, so it is a sample,
   * not every date.
   *
   * @default 0
   * @minimum 0
   * @maximum 5
   */
  verify_sources?: number;
  /**
   * Return only essential fields per night (stay_date, rate, rate_total, rate_including_vat,
   * currency, rates_include_tax) for smaller responses over MCP. Omits base/tax/fees breakdown,
   * mainstream rates, and min_length_of_stay details.
   *
   * @default false
   */
  compact?: boolean;
}

/** Read full California State Bar attorney profile including email, law school, and status history. */
export interface CaliforniaBarAttorneyRequest {
  /** California State Bar number (e.g. '230000'). */
  bar_number: string;
}

/** Search California State Bar licensed attorneys by name or Bar number. */
export interface CaliforniaBarSearchRequest {
  /** Attorney name or California Bar number (e.g. 'Smith', '230000'). */
  query: string;
  /**
   * Maximum attorneys to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** One page (25) of a Capterra product's reviews, newest first. */
export interface CapterraReviewsRequest {
  /**
   * The product's Capterra id (`product_id` from `POST /v1/capterra/search`, the number in
   * `capterra.com/p/<id>/<name>/`) or its Capterra link.
   */
  product: string;
  /**
   * Review page, 25 reviews each.
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  page?: number;
}

/** Capterra product search: find a product's id by its name. */
export interface CapterraSearchRequest {
  /** Product or company name, as you would type it into Capterra's search box. */
  query: string;
  /**
   * Most products to return.
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** One CarGurus vehicle listing in full, by listing_id or URL. */
export interface CarGurusListingRequest {
  /** Numeric CarGurus listing_id from /v1/cargurus/search. */
  listing_id?: string | null;
  /** A cargurus.com vehicle detail URL containing listingId. */
  url?: string | null;
}

/** CarGurus US vehicle listings search. */
export interface CarGurusSearchRequest {
  /** 5-digit US ZIP code for distance search. */
  zip_code: string;
  /**
   * Search radius in miles (10-500).
   *
   * @default 50
   * @minimum 10
   * @maximum 500
   */
  distance?: number;
  /** Explicit CarGurus make ('m7') or model ('d292') entity id. */
  entity_id?: string | null;
  /** Vehicle make name (e.g. 'Toyota', 'Honda', 'BMW'). */
  make?: string | null;
  /** Vehicle model name (e.g. 'Camry', 'CR-V', 'Model 3'). */
  model?: string | null;
  /** Body type filter: sedan, suv, truck, coupe, hatchback, minivan, convertible, wagon, van. */
  body_type?: string | null;
  /**
   * Inventory condition: used, new, or all.
   *
   * @default "used"
   */
  condition?: string;
  /** Minimum price in USD. */
  min_price?: number | null;
  /** Maximum price in USD. */
  max_price?: number | null;
  /** Minimum model year. */
  min_year?: number | null;
  /** Maximum model year. */
  max_year?: number | null;
  /** Maximum mileage. */
  max_mileage?: number | null;
  /**
   * Sort order: best_match, price_asc, price_desc, mileage_asc, distance.
   *
   * @default "best_match"
   */
  sort?: string;
  /**
   * Result page (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Listings per page (1-48).
   *
   * @default 24
   * @minimum 1
   * @maximum 48
   */
  page_size?: number;
}

/** Find the place or branch ids a car-rental search takes. */
export interface CarLocationsRequest {
  /** Airport code, airport, city, station or address, as typed into the site's own search box. */
  query: string;
  /**
   * Most results returned.
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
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

/** Read a single US CFPB consumer complaint record by ID. */
export interface CfpbComplaintRequest {
  /** Numeric CFPB complaint ID (e.g. '9995967') or detail URL. */
  complaint_id: string;
}

/** Search US CFPB consumer complaints against banks, lenders, and fintechs. */
export interface CfpbSearchRequest {
  /** Free-text search term across complaint narratives and metadata. */
  query?: string | null;
  /** Exact or partial financial company name (e.g. 'WELLS FARGO & COMPANY', 'EQUIFAX, INC.'). */
  company?: string | null;
  /**
   * Optional CFPB product category (e.g. 'Credit card', 'Mortgage', 'Checking or savings
   * account').
   */
  product?: string | null;
  /** Optional 2-letter US state code (e.g. 'CA', 'NY', 'TX'). */
  state?: string | null;
  /** Optional earliest date received (YYYY-MM-DD). */
  date_from?: string | null;
  /** Optional latest date received (YYYY-MM-DD). */
  date_to?: string | null;
  /**
   * Only return complaints with published consumer narratives.
   *
   * @default false
   */
  has_narrative?: boolean;
  /**
   * Complaints per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Pagination offset (0-9900).
   *
   * @default 0
   * @minimum 0
   * @maximum 9900
   */
  offset?: number;
}

/** Search ClinicalTrials.gov v2 clinical studies. */
export interface ClinicalTrialsSearchRequest {
  /** Disease or medical condition (e.g. `diabetes`, `lung cancer`, `obesity`). */
  condition?: string | null;
  /** Drug, therapy, device, or intervention name (e.g. `semaglutide`, `pembrolizumab`). */
  intervention?: string | null;
  /** Lead sponsor or pharmaceutical company (e.g. `Pfizer`, `Eli Lilly`, `Novartis`). */
  sponsor?: string | null;
  /**
   * Recruitment status filter: `RECRUITING`, `NOT_YET_RECRUITING`, `ACTIVE_NOT_RECRUITING`,
   * `COMPLETED`, `TERMINATED`.
   */
  status?: string | null;
  /** Trial site city, state, or country (e.g. `Boston`, `United States`). */
  location?: string | null;
  /** Cursor token returned by `next_page_token` to fetch the next page. */
  page_token?: string | null;
  /**
   * Studies per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch a single ClinicalTrials.gov v2 study record by NCT ID. */
export interface ClinicalTrialsStudyRequest {
  /** ClinicalTrials.gov NCT identifier or study URL (e.g. `NCT04280705`). */
  nct_id: string;
}

/** One Clutch.co B2B agency profile in full, by slug or profile URL. */
export interface ClutchCompanyRequest {
  /** Company slug after /profile/ in a Clutch.co link (e.g. 'bairesdev'). */
  slug?: string | null;
  /** A clutch.co/profile/<slug> URL. */
  url?: string | null;
}

/** One page (up to 50) of Clutch.co B2B agency directory listings. */
export interface ClutchDirectoryRequest {
  /**
   * Clutch.co directory category path (e.g. 'developers', 'developers/new-york', 'us/developers',
   * 'agencies/digital-marketing').
   */
  category?: string | null;
  /** A clutch.co directory page URL (alternative to category). */
  url?: string | null;
  /**
   * Result page (1-1000, up to 50 agencies per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  page?: number;
  /** Minimum project budget filter (e.g. '10000', '25000', '50000'). */
  min_budget?: string | null;
  /** Hourly rate filter (e.g. '25-49', '50-99', '100-149'). */
  hourly_rate?: string | null;
  /** Company size filter (e.g. '10-49', '50-249', '250-999'). */
  agency_size?: string | null;
  /** Minimum verified review count. */
  min_reviews?: number | null;
  /** Optional Clutch.co sort order (e.g. 'reviews', 'rating', 'hourly_rate'). */
  sort_by?: string | null;
}

/** Verified B2B client reviews of one Clutch.co company, 10 per page. */
export interface ClutchReviewsRequest {
  /** Company slug after /profile/ in a Clutch.co link (e.g. 'bairesdev'). */
  slug?: string | null;
  /** A clutch.co/profile/<slug> URL. */
  url?: string | null;
  /**
   * Review page (1-500, 10 reviews per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
}

/** Search Clutch.co for matching B2B companies and directory categories. */
export interface ClutchSearchRequest {
  /** Agency name, technology, or service keyword. */
  query: string;
}

/** Search US Medicare-certified hospitals from official CMS Provider Data. */
export interface CmsHospitalsSearchRequest {
  /** Hospital name keyword (e.g. `Mayo`, `Mount Sinai`, `Memorial`). */
  query?: string | null;
  /** 2-letter US state abbreviation (e.g. `NY`, `CA`, `TX`, `FL`). */
  state?: string | null;
  /** Optional US city filter (e.g. `Boston`, `Chicago`). */
  city?: string | null;
  /** Optional facility type filter (e.g. `Acute Care`, `Critical Access`, `Childrens`). */
  hospital_type?: string | null;
  /** Optional CMS Overall Star Rating filter (1-5). */
  overall_rating?: number | null;
  /**
   * Zero-based pagination offset.
   *
   * @default 0
   * @minimum 0
   * @maximum 20000
   */
  offset?: number;
  /**
   * Hospitals per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search Chicago municipal building code violations. */
export interface CodeViolationsSearchRequest {
  /** Address, ordinance, or violation keyword. */
  query?: string | null;
  /** Optional violation status filter. */
  status?: 'OPEN' | 'COMPLIED' | 'NO ENTRY' | (string & {}) | null;
  /**
   * Maximum violations to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read complete CoinGecko token fundamentals, links, supply, and market metrics. */
export interface CoinGeckoCoinRequest {
  /** CoinGecko coin ID (e.g. 'bitcoin', 'ethereum', 'solana') or coingecko.com URL. */
  coin_id: string;
}

/** List top cryptocurrencies with live price, market cap, 24h volume, and ATH metrics. */
export interface CoinGeckoMarketsRequest {
  /**
   * Target fiat or crypto quote currency (e.g. 'usd', 'eur', 'btc').
   *
   * @default "usd"
   */
  vs_currency?: string;
  /** Optional CoinGecko category slug (e.g. 'decentralized-finance-defi', 'layer-1'). */
  category?: string | null;
  /**
   * Sort order.
   *
   * @default "market_cap_desc"
   */
  order?: 'market_cap_desc' | 'market_cap_asc' | 'volume_desc' | 'volume_asc' | 'id_asc' | 'id_desc' | (string & {});
  /**
   * 1-based page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Coins per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search CoinGecko coins and exchanges by keyword or ticker symbol. */
export interface CoinGeckoSearchRequest {
  /** Coin name or ticker symbol (e.g. 'solana', 'btc', 'chainlink'). */
  query: string;
  /**
   * Maximum coins to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Search cryptocurrencies and exchanges on CoinPaprika. */
export interface CoinPaprikaSearchRequest {
  /** Coin name, ticker symbol, or exchange name (e.g. 'bitcoin', 'sol', 'binance'). */
  query: string;
  /**
   * Maximum matches per entity type (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch top cryptocurrency tickers with market cap, 24h volume, beta, and ATH drawdown. */
export interface CoinPaprikaTickersRequest {
  /**
   * Quote currency code (e.g. 'USD', 'EUR', 'BTC').
   *
   * @default "USD"
   */
  quotes?: string;
  /**
   * Number of top-ranked tickers to return (1-250).
   *
   * @default 50
   * @minimum 1
   * @maximum 250
   */
  limit?: number;
}

/** Look up Brazil ComexStat filter codes and latest data release date. */
export interface ComexStatMetadataRequest {
  /**
   * Dimension table to look up.
   *
   * @default "country"
   */
  filter_name?: 'country' | 'economicBlock' | 'state' | 'via' | 'urf' | 'ncm' | 'subHeading' | 'heading' | 'chapter' | (string & {});
  /** Optional substring filter on code or label (e.g. 'United', 'coffee', '2710'). */
  query?: string | null;
  /**
   * Label language.
   *
   * @default "en"
   */
  language?: 'en' | 'pt' | 'es' | (string & {});
  /**
   * Maximum filter values to return (1-200).
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/** Query Brazil MDIC ComexStat bilateral import/export trade flows (USD FOB & KG). */
export interface ComexStatTradeRequest {
  /**
   * Trade flow direction ('export' or 'import').
   *
   * @default "export"
   */
  flow?: 'export' | 'import' | (string & {});
  /**
   * Start year-month in YYYY-MM format (e.g. '2026-01').
   *
   * @default "2026-01"
   */
  period_from?: string;
  /**
   * End year-month in YYYY-MM format (e.g. '2026-10').
   *
   * @default "2026-10"
   */
  period_to?: string;
  /** Breakdown dimensions (default: ['country']). */
  details?: Array<'country' | 'economicBlock' | 'state' | 'via' | 'urf' | 'ncm' | 'subHeading' | 'heading' | 'chapter' | (string & {})> | null;
  /** Optional ComexStat partner country IDs (from /v1/comexstat/metadata). */
  country_ids?: string[] | null;
  /** Optional Brazilian state (UF) IDs. */
  state_ids?: string[] | null;
  /** Optional 8-digit NCM commodity codes. */
  ncm_codes?: string[] | null;
  /** Optional 4-digit HS heading (SH4) codes. */
  heading_codes?: string[] | null;
  /**
   * When true, break down rows by individual month instead of yearly totals.
   *
   * @default false
   */
  month_detail?: boolean;
  /**
   * Response label language.
   *
   * @default "en"
   */
  language?: 'en' | 'pt' | 'es' | (string & {});
  /**
   * Maximum aggregated rows to return (1-500).
   *
   * @default 50
   * @minimum 1
   * @maximum 500
   */
  limit?: number;
}

/** Read a UK company overview from Companies House. */
export interface CompaniesHouseCompanyRequest {
  /** UK company number (e.g. '09446231') or Companies House URL. */
  company: string;
}

/** List statutory filing history for a UK company. */
export interface CompaniesHouseFilingsRequest {
  /** UK company number or Companies House URL. */
  company: string;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** List directors and secretaries for a UK company. */
export interface CompaniesHouseOfficersRequest {
  /** UK company number or Companies House URL. */
  company: string;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** Search UK Companies House by company name or number. */
export interface CompaniesHouseSearchRequest {
  /** UK company name or number. */
  query: string;
  /**
   * Result page (1-based, 20 companies per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** Resolve a company name to its canonical apex domain and website URL. */
export interface CompanyDomainRequest {
  /** Company name to resolve (for example `Stripe`, `Datadog`, `Deutsche Telekom AG`). */
  company_name: string;
  /**
   * Optional ISO 3166-1 alpha-2 country hint (for example `US`, `DE`, `FR`, `AU`) used to prefer
   * regional entities and country-code domains.
   */
  country?: string | null;
  /**
   * Maximum number of alternative candidate domains to return (1-10, default 5).
   *
   * @default 5
   * @minimum 1
   * @maximum 10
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
   * Any value 1-8 works.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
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
  /** Hotels.com numeric id from `POST /v1/ota/hotels/search`. Omit to skip Hotels.com. */
  hotels_property_id?: string | null;
  /**
   * Hotels.com point-of-sale; also picks its currency.
   *
   * @default "US"
   */
  hotels_market?: 'AU' | 'CA' | 'DE' | 'EU' | 'FR' | 'GB' | 'IE' | 'IT' | 'NL' | 'NZ' | 'US' | (string & {});
  /** Agoda numeric id from `POST /v1/ota/agoda/search`. Omit to skip Agoda. */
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
   * visitor's country - measured 2026-10-03, Booking showed a GB visitor 321 USD where US and CA
   * visitors saw 276 for the same night - so this asks for the price a visitor from that country
   * sees. The answer's `point_of_sale` block echoes it, with a `warning` when the price could not
   * be confirmed as seen from that country (it may then be the default market's). Omit for the
   * previous behaviour. In a comparison it applies to Booking and Agoda, and becomes
   * `hotels_market`/`expedia_market` when those are not given and the source sells that
   * point-of-sale.
   */
  country_market?: CountryMarket | (string & {}) | null;
}

/**
 * Screen a person, company, or vessel against official US OFAC SDN and UN Security Council
 * sanctions lists.
 */
export interface ComplianceSanctionsRequest {
  /** Person, company, vessel, or alias to screen. */
  query: string;
  /**
   * Sanctions lists to screen: `all`, `ofac` (US Treasury SDN), or `un` (UN Security Council).
   *
   * @default "all"
   */
  sources?: 'all' | 'ofac' | 'un' | (string & {});
  /** Optional entity type filter (e.g. `individual`, `entity`, `vessel`, `aircraft`). */
  entity_type?: string | null;
  /**
   * Maximum matches to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** US WARN Act corporate layoff notices (official state workforce agency filings). */
export interface CorporateLayoffsRequest {
  /**
   * US state code (currently `TX` — Texas Workforce Commission WARN feed).
   *
   * @default "TX"
   */
  state?: string;
  /** Optional case-insensitive company name filter. */
  company?: string | null;
  /** Optional city name filter. */
  city?: string | null;
  /** Optional earliest notice date (`YYYY-MM-DD`). */
  since?: string | null;
  /** Optional minimum affected employee count. */
  min_employees?: number | null;
  /**
   * Maximum notices to return (1-200).
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/** Official US Federal NAICS industry code hierarchy and search. */
export interface CorporateNaicsRequest {
  /**
   * 2- to 6-digit NAICS industry code (e.g. `54`, `5415`, `541511`). Omit to list all 20 top-level
   * sectors.
   */
  code?: string | null;
  /** Optional keyword filter on NAICS descriptions. */
  query?: string | null;
}

export interface CraigslistSearchRequest {
  /** Craigslist city subdomain, e.g. newyork. */
  city: string;
  /** Search keywords. */
  query: string;
  /**
   * Maximum listings to return. One Craigslist page holds up to about 350; the default returns all
   * of them.
   *
   * @default 400
   * @minimum 1
   * @maximum 400
   */
  limit?: number;
}

/** Map bounding box for Crexi geographic filtering. */
export interface CrexiBounds {
  /**
   * Southern latitude bound.
   *
   * @minimum -90
   * @maximum 90
   */
  lat_min: number;
  /**
   * Northern latitude bound.
   *
   * @minimum -90
   * @maximum 90
   */
  lat_max: number;
  /**
   * Western longitude bound.
   *
   * @minimum -180
   * @maximum 180
   */
  lng_min: number;
  /**
   * Eastern longitude bound.
   *
   * @minimum -180
   * @maximum 180
   */
  lng_max: number;
}

/** Fetch one Crexi commercial property detail record by URL or property_id. */
export interface CrexiPropertyRequest {
  /** A crexi.com property URL (/properties/<id> or /lease/properties/<id>). */
  url?: string | null;
  /** Crexi numeric asset id (from /v1/crexi/search). */
  property_id?: number | null;
  /**
   * Transaction mode ('sale' or 'lease'). Inferred from url when omitted; defaults to 'sale' with
   * property_id.
   */
  mode?: 'sale' | 'lease' | (string & {}) | null;
  /**
   * Fetch listing broker contacts.
   *
   * @default true
   */
  include_brokers?: boolean;
  /**
   * Fetch full property photo gallery.
   *
   * @default true
   */
  include_gallery?: boolean;
}

/** Search Crexi commercial real-estate listings (for sale or for lease). */
export interface CrexiSearchRequest {
  /**
   * Listing transaction type: 'sale' or 'lease'.
   *
   * @default "sale"
   */
  mode?: 'sale' | 'lease' | (string & {});
  /** Free-text US location: 'Austin, TX', 'TX', 'Texas', or '78701'. */
  location?: string | null;
  /** City filter (overrides city in location). */
  city?: string | null;
  /** US state code or name, e.g. 'TX'. */
  state?: string | null;
  /** 5-digit US ZIP code. */
  zip_code?: string | null;
  /**
   * Commercial property types: Retail, Office, Industrial, Multifamily, Land, Hospitality, Mixed
   * Use, etc.
   */
  property_types?: string[] | null;
  /** Minimum asking price (sale) or rate (lease). */
  min_price?: number | null;
  /** Maximum asking price (sale) or rate (lease). */
  max_price?: number | null;
  /** Minimum cap rate (%) for sale listings. */
  min_cap_rate?: number | null;
  /** Maximum cap rate (%) for sale listings. */
  max_cap_rate?: number | null;
  /** Minimum square footage. */
  min_sqft?: number | null;
  /** Maximum square footage. */
  max_sqft?: number | null;
  /** Optional map bounding box. */
  bounds?: CrexiBounds | null;
  /**
   * Include unpriced / undisclosed-rate listings.
   *
   * @default true
   */
  include_unpriced?: boolean;
  /**
   * Sort order.
   *
   * @default "rank"
   */
  sort?: 'rank' | 'price' | 'newest' | 'updated' | 'sqft' | 'cap_rate' | 'rate' | (string & {});
  /**
   * Sort direction.
   *
   * @default "desc"
   */
  sort_direction?: 'desc' | 'asc' | (string & {});
  /**
   * Maximum listings to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Pagination offset.
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  offset?: number;
}

/** Look up bibliographic metadata and citation counts for one DOI. */
export interface CrossRefDoiRequest {
  /** Digital Object Identifier (e.g. `10.1038/nature14539`) or `doi.org/...` URL. */
  doi: string;
}

/** Search 160M+ scholarly works and DOIs in CrossRef. */
export interface CrossRefSearchRequest {
  /** Bibliographic search keywords, title, or author (e.g. `CRISPR gene editing`). */
  query?: string | null;
  /**
   * Optional CrossRef type filter (e.g. `journal-article`, `proceedings-article`, `book-chapter`,
   * `posted-content`).
   */
  work_type?: string | null;
  /** Optional minimum publication year (e.g. `2022`). */
  from_year?: number | null;
  /**
   * Sort field: `relevance`, `is-referenced-by-count`, `published`, `updated`, or `deposited`.
   *
   * @default "relevance"
   */
  sort?: string;
  /**
   * Zero-based pagination offset.
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  offset?: number;
  /**
   * Works per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** One cruise port's ship calls for a month. */
export interface CruisePortRequest {
  /** Port name ('Miami'), CruiseMapper port URL or port id. */
  port: string | number;
  /** YYYY-MM. Default: the current month. */
  month?: string | null;
}

/** Latest reported positions of tracked cruise ships. */
export interface CruisePositionsRequest {
  /** Only ships of this cruise line (name or id), or of this operating brand (e.g. 'MOBY LINES'). */
  line?: string | number | null;
  /** Box south edge. */
  min_lat?: number | null;
  /** Box north edge. */
  max_lat?: number | null;
  /** Box west edge. */
  min_lon?: number | null;
  /** Box east edge (must be greater than min_lon). */
  max_lon?: number | null;
}

/** One page of cruises matching the filters, earliest departure first. */
export interface CruiseSearchRequest {
  /**
   * Destination region, by name or id, e.g. 'Bahamas - Caribbean - Bermuda' (8), 'Alaska' (22),
   * 'Mediterranean - Black Sea' (4), 'Europe Rivers' (14). A unique part of the name is enough
   * ('caribbean').
   */
  region?: string | number | null;
  /**
   * Cruise theme, by name or id, e.g. 'Christmas', 'New Year', 'Transatlantic', 'Panama Canal',
   * 'Reposition Spring', 'Mini', 'World'.
   */
  cruise_type?: string | number | null;
  /** Port the cruise leaves from: a port name ('Miami'), a CruiseMapper port URL or a port id. */
  departure_port?: string | number | null;
  /** A port the cruise visits: name, CruiseMapper port URL or port id. */
  port_of_call?: string | number | null;
  /** Ship name ('Wonder Of The Seas'), CruiseMapper ship URL or ship id. */
  ship?: string | number | null;
  /** Cruise line name ('Royal Caribbean'), CruiseMapper cruise-line URL or line id. */
  line?: string | number | null;
  /**
   * Cruise length in nights.
   *
   * @default "any"
   */
  nights?: 'any' | '1-2' | '3-5' | '6-10' | '11-14' | '15+' | (string & {});
  /**
   * YYYY-MM. Lists cruises departing on or after the first day of this month (results are sorted
   * by departure date, so the first pages hold this month). Default: from today.
   */
  month?: string | null;
  /**
   * Highest price per person in USD (up to 10000). Cruises with no listed price are still
   * included, with price_usd null.
   */
  max_price_usd?: number | null;
  /**
   * Result page, 15 cruises per page.
   *
   * @default 1
   * @minimum 1
   * @maximum 10000
   */
  page?: number;
  /**
   * Also return each cruise's day-by-day itinerary (ports, dates, arrival and departure times),
   * route distance in nautical miles and theme.
   *
   * @default false
   */
  include_itinerary?: boolean;
}

/** One cruise ship's specifications, position and schedule. */
export interface CruiseShipRequest {
  /** Ship name, CruiseMapper ship URL or ship id. */
  ship: string | number;
}

/** Fetch cross-exchange perpetual funding rates, annualized APR, and open interest. */
export interface CryptoPerpsFundingRequest {
  /** Base crypto ticker or USDT pair (e.g. 'BTC', 'ETH', 'SOL', 'BTCUSDT'). */
  symbol: string;
  /** Optional subset of exchanges to query (defaults to all three: binance, bybit, okx). */
  exchanges?: Array<'binance' | 'bybit' | 'okx' | (string & {})> | null;
}

/** Screen top USDT perpetual futures contracts by open interest, funding rate, or 24h volume. */
export interface CryptoPerpsMarketsRequest {
  /**
   * Derivatives exchange to screen.
   *
   * @default "bybit"
   */
  exchange?: 'bybit' | 'binance' | (string & {});
  /**
   * Ranking metric.
   *
   * @default "open_interest_usd"
   */
  sort_by?: 'open_interest_usd' | 'funding_rate_desc' | 'funding_rate_asc' | 'volume_24h_usd' | (string & {});
  /**
   * Maximum contracts to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** List blockchains ranked by Total Value Locked (TVL) on DefiLlama. */
export interface DefiLlamaChainsRequest {
  /**
   * Maximum blockchains to return (1-100).
   *
   * @default 30
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read one DefiLlama protocol's chain TVL breakdown, audits, funding raises, and links. */
export interface DefiLlamaProtocolRequest {
  /** DefiLlama protocol slug (e.g. 'aave', 'lido', 'uniswap') or defillama.com URL. */
  slug: string;
}

/** List and filter DeFi protocols ranked by Total Value Locked (TVL). */
export interface DefiLlamaProtocolsRequest {
  /** Optional protocol name, slug, or token symbol filter. */
  query?: string | null;
  /** Optional DeFi category (e.g. 'Lending', 'Dexes', 'Liquid Staking', 'Bridge'). */
  category?: string | null;
  /** Optional blockchain filter (e.g. 'Ethereum', 'Solana', 'Arbitrum', 'Base'). */
  chain?: string | null;
  /** Optional minimum TVL in USD. */
  min_tvl?: number | null;
  /**
   * Maximum protocols to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read real-time market data for a single DEX trading pair. */
export interface DexScreenerPairRequest {
  /** Chain ID (e.g. 'solana', 'ethereum', 'base'). Required unless url is provided. */
  chain_id?: string | null;
  /** DEX pair/pool address. Required unless url is provided. */
  pair_address?: string | null;
  /** Full dexscreener.com pair URL instead of chain_id + pair_address. */
  url?: string | null;
}

/** Search DEX trading pairs across 80+ blockchains on DEXScreener. */
export interface DexScreenerSearchRequest {
  /** Token symbol, name, pair (e.g. 'SOL/USDC'), or contract address. */
  query: string;
  /** Optional chain filter (e.g. 'solana', 'ethereum', 'base', 'arbitrum', 'bsc'). */
  chain_id?: string | null;
  /**
   * Maximum pairs to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** List all active DEX pairs for a token contract address. */
export interface DexScreenerTokenRequest {
  /** Token mint or contract address. */
  token_address: string;
  /** Optional chain ID (e.g. 'solana', 'ethereum', 'base'). */
  chain_id?: string | null;
  /**
   * Maximum pairs to return (1-50).
   *
   * @default 30
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** One Dice.com job posting in full. */
export interface DiceJobRequest {
  /** Full Dice job detail URL. */
  url?: string | null;
  /** Dice job UUID/ID when url is omitted. */
  job_id?: string | null;
}

/** Dice.com US technology job search. */
export interface DiceJobsRequest {
  /** Keywords, skills, or job title (e.g. 'python', 'machine learning'). */
  query?: string | null;
  /** US city, state, or ZIP code (e.g. 'New York, NY', 'Austin, TX'). */
  location?: string | null;
  /** Search radius in miles around location. */
  radius?: number | null;
  /** Employment type filter. */
  employment_type?: 'FULLTIME' | 'PARTTIME' | 'CONTRACTS' | 'THIRD_PARTY' | (string & {}) | null;
  /** When true, return only remote jobs. */
  work_from_home?: boolean | null;
  /** Freshness filter: ONE (today), THREE (last 3 days), or SEVEN (last 7 days). */
  posted_date?: 'ONE' | 'THREE' | 'SEVEN' | (string & {}) | null;
  /** Optional employer type filter (e.g. 'Direct Hire', 'Recruiter'). */
  employer_type?: string | null;
  /** When true, return only jobs open to work-visa sponsorship. */
  willing_to_sponsor?: boolean | null;
  /** When true, return only Easy Apply listings. */
  easy_apply?: boolean | null;
  /**
   * Sort order: 'relevance' or 'date'.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'date' | (string & {});
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Jobs per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  page_size?: number;
}

/**
 * The first page (up to 30) of Dice events for a city.
 *
 * Returns name, link, start/end time and timezone, venue name, address, city and country, lowest
 * price, on-sale date and status (on-sale / sold-out). 2 credits; an empty page is free.
 */
export interface DiceSearchRequest {
  /** Dice city slug: london, new-york, berlin, paris, ... */
  city: string;
  /** Optional date YYYY-MM-DD */
  date?: string | null;
}

/** Every DiscoverCars offer for one pick-up place and rental window. */
export interface DiscoverCarsRequest {
  /** Pick-up date and local time, `YYYY-MM-DDTHH:MM`. */
  pickup: string;
  /** Drop-off date and local time, `YYYY-MM-DDTHH:MM`; same place as pick-up. */
  dropoff: string;
  /**
   * Currency of every price.
   *
   * @default "USD"
   */
  currency?: string;
  /**
   * Offers to return, cheapest first.
   *
   * @default 100
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
  /**
   * Airport code, airport or city name, looked up with DiscoverCars' own search box. A numeric
   * DiscoverCars `place_id` (e.g. `1729` or `"1729"`) is also accepted and treated as `place_id`.
   * Ignored with `place_id`.
   */
  location?: string | null;
  /**
   * DiscoverCars place id (LAX is 4798): `place_id` of a result from `POST
   * /v1/cars/discovercars/locations`.
   */
  place_id?: number | null;
  /**
   * Driver's age.
   *
   * @default 35
   * @minimum 18
   * @maximum 99
   */
  driver_age?: number;
  /**
   * Driver's country of residence (ISO code); some suppliers price by it.
   *
   * @default "US"
   */
  residence_country?: string;
}

/** Read Docker Hub repository pull count, stars, and recent published tags. */
export interface DockerHubRepositoryRequest {
  /** Repository name (e.g. 'nginx', 'bitnami/redis') or hub.docker.com URL. */
  repository: string;
  /**
   * Maximum recent image tags to include (0-50).
   *
   * @default 10
   * @minimum 0
   * @maximum 50
   */
  tags_limit?: number;
}

/** Search public Docker Hub container repositories. */
export interface DockerHubSearchRequest {
  /** Container image keyword (e.g. 'nginx', 'redis', 'python'). */
  query: string;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Repositories per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Find Domain.com.au location slugs by place name. */
export interface DomainLocationsRequest {
  /** Suburb, area, region or postcode, e.g. `Bondi Beach`, `Surry Hills NSW`, `3000`. */
  query: string;
  /**
   * Most results returned.
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** One page of Domain.com.au listings. */
export interface DomainSearchRequest {
  /**
   * Domain location slug (`sydney-nsw-2000`, `eastern-suburbs-nsw`) or a place name (`Bondi
   * Beach`, `Surry Hills NSW`), resolved to the first match of `POST /v1/domain/locations`.
   */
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

/** RDAP registration metadata and live DNS / MX / SPF / DMARC intelligence for any domain. */
export interface DomainsIntelRequest {
  /** Domain name or URL (e.g. `stripe.com`). */
  domain: string;
}

/** Resolve company logo, apple-touch-icon, high-res favicon, and og:image URLs for any domain. */
export interface DomainsLogoRequest {
  /** Domain name or URL (e.g. `stripe.com`). */
  domain: string;
}

/** List live DraftKings DFS contests ranked by prize pool. */
export interface DraftKingsContestsRequest {
  /**
   * DraftKings sport code.
   *
   * @default "NBA"
   */
  sport?: Sport | (string & {});
  /** Optional DraftKings draft group (slate) ID to filter contests. */
  draft_group_id?: number | null;
  /**
   * Return only guaranteed prize pool (GPP) contests.
   *
   * @default false
   */
  guaranteed_only?: boolean;
  /** Optional minimum prize pool in USD. */
  min_prize_pool?: number | null;
  /** Optional maximum entry fee in USD. */
  max_entry_fee?: number | null;
  /**
   * Maximum contests to return (1-200).
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/** Fetch the DFS player salary pool, positions, injury status and FPPG for a DraftKings slate. */
export interface DraftKingsSalariesRequest {
  /**
   * DraftKings draft group (slate) ID from /v1/draftkings/slates.
   *
   * @minimum 1
   */
  draft_group_id: number;
  /** Optional position filter (e.g. 'PG', 'QB', 'C', 'WR'). */
  position?: string | null;
  /** Optional team abbreviation filter (e.g. 'MIL', 'LAL', 'KC'). */
  team?: string | null;
  /**
   * Maximum players to return (1-500).
   *
   * @default 200
   * @minimum 1
   * @maximum 500
   */
  limit?: number;
}

/** List active DraftKings DFS slates (draft groups) for a sport. */
export interface DraftKingsSlatesRequest {
  /**
   * DraftKings sport code (e.g. 'NBA', 'NFL', 'MLB', 'NHL', 'PGA', 'SOC').
   *
   * @default "NBA"
   */
  sport?: Sport | (string & {});
  /**
   * Maximum slates to return (1-100).
   *
   * @default 30
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search Dribbble designers and design agencies. */
export interface DribbbleDesignersRequest {
  /** Skill, keyword, or specialty (e.g. 'saas', 'branding', 'webflow'). */
  query?: string | null;
  /** Optional city or country filter. */
  location?: string | null;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** Read a public Dribbble designer profile and published shots. */
export interface DribbbleProfileRequest {
  /** Dribbble username (e.g. 'ramotion') or profile URL. */
  username: string;
}

/** DuckDuckGo images, about 100 a page, with DuckDuckGo's image filters. */
export interface DuckDuckGoImagesRequest {
  /** Search query. */
  q: string;
  /**
   * DuckDuckGo region: 'us-en', 'uk-en', 'de-de', 'fr-fr', 'jp-jp' … ('wt-wt' or empty for no
   * region).
   */
  region?: string | null;
  /** Safe search: 'strict' or 'off' ('moderate' is strict for images). */
  safe_search?: 'strict' | 'moderate' | 'off' | (string & {}) | null;
  /** Image size. */
  size?: 'Small' | 'Medium' | 'Large' | 'Wallpaper' | (string & {}) | null;
  /** 'color' (any colour), 'Monochrome' or a colour. */
  color?: Color | (string & {}) | null;
  /** Image type: photo, clip art, animated GIF, transparent background or line drawing. */
  type?: 'photo' | 'clipart' | 'gif' | 'transparent' | 'line' | (string & {}) | null;
  /** Image shape. */
  layout?: 'Square' | 'Tall' | 'Wide' | (string & {}) | null;
  /** Usage rights the image is published under. */
  license?: 'any' | 'Public' | 'Share' | 'ShareCommercially' | 'Modify' | 'ModifyCommercially' | (string & {}) | null;
  /** Only images from the past day, week, month or year. */
  time?: 'd' | 'w' | 'm' | 'y' | (string & {}) | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
}

/** DuckDuckGo news stories, about 30 a page. */
export interface DuckDuckGoNewsRequest {
  /** Search query. */
  q: string;
  /**
   * DuckDuckGo region: 'us-en', 'uk-en', 'de-de', 'fr-fr', 'jp-jp' … ('wt-wt' or empty for no
   * region).
   */
  region?: string | null;
  /** Safe search: 'strict', 'moderate' (DuckDuckGo's default) or 'off'. */
  safe_search?: 'strict' | 'moderate' | 'off' | (string & {}) | null;
  /** Only stories from the past day (d), week (w) or month (m). */
  time?: 'd' | 'w' | 'm' | (string & {}) | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
}

/** DuckDuckGo web results: 10 on page 1, about 15 on later pages. */
export interface DuckDuckGoSearchRequest {
  /** Search query. */
  q: string;
  /**
   * DuckDuckGo region: 'us-en', 'uk-en', 'de-de', 'fr-fr', 'jp-jp' … ('wt-wt' or empty for no
   * region).
   */
  region?: string | null;
  /** Safe search: 'strict', 'moderate' (DuckDuckGo's default) or 'off'. */
  safe_search?: 'strict' | 'moderate' | 'off' | (string & {}) | null;
  /** Only pages from the past day (d), week (w), month (m) or year (y). */
  time?: 'd' | 'w' | 'm' | 'y' | (string & {}) | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
}

/** Every US company due to report earnings on one day. */
export interface EarningsCalendarRequest {
  /** The report day. */
  day: string;
  /**
   * Most companies returned, largest market cap first.
   *
   * @default 500
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
}

/** One page (up to 60) of eBay search results. */
export interface EbaySearchRequest {
  /** Search terms, as typed into eBay. */
  q: string;
  /**
   * Which eBay site: US (ebay.com), GB, DE, AU, CA, FR, IT or ES. Prices are in that site's
   * currency.
   *
   * @default "US"
   */
  market?: string;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * best_match, price_low, price_high, newly_listed or ending_soonest.
   *
   * @default "best_match"
   */
  sort?: string;
  /** new or used. */
  condition?: string | null;
  /** auction or buy_it_now. */
  buying_format?: string | null;
  /** Minimum price. */
  min_price?: number | null;
  /** Maximum price. */
  max_price?: number | null;
}

/** Check whether an email address or domain is a disposable/throwaway or free webmail provider. */
export interface EmailDisposableRequest {
  /** Email address or domain name to check against 11,000+ known disposable domains. */
  email_or_domain: string;
}

/** Verify up to 100 email addresses via DNS (or up to 25 with live mailbox checks) in one batch. */
export interface EmailVerifyBatchRequest {
  /** List of 1-100 email addresses to validate (max 25 when check_mailbox=true). */
  emails: string[];
  /**
   * Run live mailbox-level deliverability checks (max 25 emails; holds up to 10 credits/email,
   * settled from actual cost; requires paid credit).
   *
   * @default false
   */
  check_mailbox?: boolean;
}

/**
 * Verify a single email address via RFC syntax, DNS MX, SPF, DMARC, disposable/role detection and
 * optional live mailbox check.
 */
export interface EmailVerifyRequest {
  /** Email address to validate (e.g. 'satya@microsoft.com'). */
  email: string;
  /**
   * Run live mailbox-level deliverability check (holds up to 10 credits, settled from actual cost;
   * requires paid credit). Default false runs fast DNS-only check (2 credits).
   *
   * @default false
   */
  check_mailbox?: boolean;
}

/** Online businesses for sale on Empire Flippers, or the ones sold. */
export interface EmpireFlippersRequest {
  /**
   * `for_sale`, `sold` (comparables: asking price and multiple at sale) or `pending_sold`.
   *
   * @default "for_sale"
   */
  status?: 'for_sale' | 'sold' | 'pending_sold' | (string & {});
  /**
   * One business model as the marketplace names it: `SaaS`, `eCommerce`, `Amazon FBA`,
   * `Subscription`, `Application`, `Display Advertising`, `Affiliate`, `Service`, `Agency`,
   * `Newsletter`, `Digital Product`.
   */
  monetization?: string | null;
  /** One niche: `Business`, `Technology`, `Health & Fitness`, `Home`. */
  niche?: string | null;
  /** Words in the title or summary. */
  query?: string | null;
  /** Lowest asking price in USD. */
  min_price?: number | null;
  /** Highest asking price in USD. */
  max_price?: number | null;
  /**
   * Page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 200
   */
  page?: number;
  /**
   * Listings per page.
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /**
   * Add each listing's monthly revenue, expenses and profit.
   *
   * @default false
   */
  include_monthly?: boolean;
}

/** Search US EPA ECHO regulated facilities and environmental compliance history. */
export interface EpaEchoFacilitiesRequest {
  /** Facility or operator name substring. */
  name?: string | null;
  /** US city name (e.g. 'Boston', 'Houston'). */
  city?: string | null;
  /** 2-letter US state code (e.g. 'MA', 'TX', 'CA'). */
  state?: string | null;
  /** 5-digit US ZIP code. */
  zip_code?: string | null;
  /** NAICS industry code prefix (e.g. '325' chemical manufacturing). */
  naics?: string | null;
  /**
   * When true, return only facilities with quarters in noncompliance.
   *
   * @default false
   */
  significant_noncompliance_only?: boolean;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Facilities per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read an EPA ECHO Detailed Facility Report (DFR) by Registry ID. */
export interface EpaEchoFacilityRequest {
  /** Numeric EPA FRS Registry ID (e.g. '3602345822') or echo.epa.gov DFR URL. */
  registry_id: string;
}

/** Fetch latest ESPN news headlines and articles for a league. */
export interface EspnNewsRequest {
  /** League alias ('atp', 'wta', 'nba', 'nfl', 'epl', 'ucl', 'ufc', 'f1') or ESPN league slug. */
  league: string;
  /** Optional ESPN sport slug; inferred automatically for built-in aliases. */
  sport?: string | null;
  /**
   * Maximum news articles to return (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Fetch live or scheduled ESPN scores, match results, and linescores. */
export interface EspnScoreboardRequest {
  /**
   * League alias ('atp', 'wta', 'nba', 'nfl', 'mlb', 'nhl', 'epl', 'ucl', 'laliga', 'bundesliga',
   * 'mls', 'ufc', 'f1') or ESPN league slug ('eng.1', 'uefa.champions').
   */
  league: string;
  /**
   * Optional ESPN sport slug ('tennis', 'basketball', 'football', 'baseball', 'hockey', 'soccer',
   * 'mma'). Inferred automatically for built-in league aliases.
   */
  sport?: string | null;
  /** Optional date filter in YYYYMMDD or YYYY-MM-DD format (e.g. '20261224'). */
  dates?: string | null;
  /**
   * Maximum events/matches to return (1-200).
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/** Fetch ESPN league standings tables by conference/division. */
export interface EspnStandingsRequest {
  /**
   * League alias ('epl', 'nba', 'nfl', 'mlb', 'nhl', 'laliga', 'bundesliga', 'seriea', 'mls') or
   * ESPN league slug.
   */
  league: string;
  /** Optional ESPN sport slug; inferred automatically for built-in aliases. */
  sport?: string | null;
  /** Optional season year (e.g. 2026). */
  season?: number | null;
}

/** Read full Estonian Äriregister company profile by registry code or URL. */
export interface EstoniaCompaniesCompanyRequest {
  /** Estonian 8-digit registry code (e.g. '17449106') or full ariregister.rik.ee URL. */
  reg_code: string;
}

/** Search Estonian legal entities in the e-Business Register (Äriregister). */
export interface EstoniaCompaniesSearchRequest {
  /** Company name or 8-digit Estonian registry code. */
  query: string;
  /**
   * Maximum companies to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

export interface EtsySearchRequest {
  /** Search keywords. */
  q: string;
  /**
   * Maximum listings (one search page).
   *
   * @default 48
   * @minimum 1
   * @maximum 48
   */
  limit?: number;
}

/** Read one EU TED procurement notice by publication number. */
export interface EuTedNoticeRequest {
  /** EU TED publication number (e.g. '370737-2026') or ted.europa.eu notice URL. */
  publication_number: string;
}

/** Search EU TED public procurement tenders. */
export interface EuTedSearchRequest {
  /** Full-text search keywords (e.g. 'software', 'solar panels'). */
  query?: string | null;
  /** Optional 3-letter ISO country code of contracting authority (e.g. 'DEU', 'FRA', 'ESP'). */
  buyer_country?: string | null;
  /** Optional TED notice type (e.g. 'cn-standard', 'can-standard', 'pin-only'). */
  notice_type?: string | null;
  /** Optional numeric CPV procurement classification code (e.g. '48000000'). */
  cpv?: string | null;
  /** Optional earliest publication date (YYYY-MM-DD or YYYYMMDD). */
  date_from?: string | null;
  /** Optional latest publication date (YYYY-MM-DD or YYYYMMDD). */
  date_to?: string | null;
  /** Optional raw EU TED v3 expert query overriding individual filters. */
  expert_query?: string | null;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Notices per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/**
 * Get full Eventbrite event details.
 *
 * Returns complete event data including description, organizer, structured pricing and venue
 * details.
 */
export interface EventbriteEventRequest {
  /** Full Eventbrite event URL */
  url: string;
}

/**
 * Search Eventbrite events by city.
 *
 * Returns events from public /b/ browse pages, with name, dates, venue, organizer and public
 * ticket pricing when available.
 */
export interface EventbriteSearchRequest {
  /** Place slug, e.g. canada--toronto */
  city: string;
  /**
   * Page number
   *
   * @default 1
   * @minimum 1
   */
  page?: number;
  /** Browse slug, e.g. science-and-tech */
  category?: string | null;
}

/**
 * Eventim events in one city of one storefront (DE, AT, CH, NL).
 *
 * Returns product groups (a tour, show series or single event) with name, link, first and last
 * date, categories, venue name, city and postcode, status (Available/SoldOut) and rating count.
 * ``city`` is the storefront's numeric city id: Berlin is 1 on eventim.de, Wien 600 on
 * oeticket.com (at), Zürich 21 on ticketcorner.ch (ch), Amsterdam 23 on eventim.nl.
 */
export interface EventimSearchRequest {
  /** Storefront: de (eventim.de), at (oeticket.com), ch (ticketcorner.ch), nl (eventim.nl) */
  country: string;
  /** Storefront city id, e.g. '1' for Berlin on eventim.de */
  city: string;
  /** Event category (optional) */
  category?: string | null;
  /** Events on or after this date, YYYY-MM-DD (optional) */
  date?: string | null;
  /** Events on or before this date, YYYY-MM-DD (optional) */
  date_to?: string | null;
}

/**
 * One events search, dispatched to a single provider by ``source``.
 *
 * Common fields (plain `city`, dates, category, limit, page) are
 * translated into that provider's native input. Provider-specific fields
 * (league, area_id, metro_area, institution_id, ...) go in
 * `source_params`. The per-provider routes are unchanged.
 */
export interface EventsSearchRequest {
  /** Event provider to query */
  source: Source | (string & {});
  /**
   * Plain city name (e.g. Toronto, or 'Paris, France' / 'Seattle, WA' to disambiguate). Translated
   * per source; a native slug is also accepted. Songkick looks up any city by name
   */
  city?: string | null;
  /** Country name or code when the source needs one (tradeshows, Eventim, 10times) */
  country?: string | null;
  /** Events on or after this date, YYYY-MM-DD */
  start_date?: string | null;
  /** Events on or before this date, YYYY-MM-DD */
  end_date?: string | null;
  /** Category, genre or query text */
  category?: string | null;
  /** Optional free-text query */
  query?: string | null;
  /** Maximum events to return */
  limit?: number | null;
  /**
   * Page number where the source paginates
   *
   * @default 1
   * @minimum 1
   */
  page?: number;
  /**
   * Provider-specific fields (area_id, metro_area, league, institution_id, site, state, zipcode,
   * ...)
   */
  source_params?: Record<string, unknown> | null;
}

/**
 * Expedia rooms, rate plans and headline price for one stay window.
 *
 * Each offer carries the upstream stay total (taxes and fees included, as Expedia labels it), the
 * nightly price before taxes, and the combined taxes and fees derived from the two.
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
  /** One age (0-17) per child. */
  children_ages?: number[];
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
   * Return every room type and rate plan. False returns the headline price only. Same credit cost.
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
 * Ratings are 0-10, parsed from the upstream score label; the "Verified review" disclaimer and
 * "Liked: …" themes ride in `labels`, exactly as Expedia publishes them.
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
   * Strongly recommended. Sent with the name to Expedia's search and used to rank same-brand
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
 * One Meta Ad Library ad with its "See ad details" panel.
 *
 * Name the ad by `ad_archive_id` (every search row's id; the `id=` of an Ad Library ad link) or
 * paste the link itself.
 */
export interface FacebookAdRequest {
  /** The ad's Library id (`ad_archive_id`). */
  ad_archive_id?: string | null;
  /** An Ad Library ad link: `facebook.com/ads/library/?id=…`. */
  url?: string | null;
  /**
   * The country whose transparency to read: `ALL` or a two-letter code. EU reach answers for EU
   * countries.
   *
   * @default "ALL"
   */
  country?: string;
  /**
   * Fetch the 'See ad details' panel (on by default).
   *
   * @default true
   */
  details?: boolean;
}

/**
 * A Facebook page link -> the page id the Ad Library files its ads under.
 *
 * For profile-based pages the Ad Library's page id differs from the profile id in the link
 * (`profile.php?id=…`), so this reads the page.
 */
export interface FacebookAdsPageRequest {
  /** A Facebook page link: `facebook.com/<name>` or `facebook.com/profile.php?id=<id>`. */
  url: string;
}

/**
 * Meta Ad Library search.
 *
 * Name what to search in one of three ways:
 *
 * * `url`: any Ad Library link as copied from the browser, with its
 *   filters (`facebook.com/ads/library/?…q=…` or `…view_all_page_id=…`),
 *   a single-ad link (`…/ads/library/?id=<ad_archive_id>`), or a
 *   Facebook page link (`facebook.com/nike`, `profile.php?id=…`),
 *   which is resolved to the page id the Ad Library files its ads
 *   under;
 * * `query`: keywords, as typed into the Ad Library search box;
 * * `page_id`: an advertiser's numeric Facebook page id (every ad's
 *   `page_id`).
 *
 * The filters below override the pasted URL's own; left out, the URL's value (or Meta's default)
 * applies. Meta pages its results 30 then 10 at a time; `limit` collects up to 300 ads in one call
 * and `next_cursor` continues exactly where the answer stopped.
 */
export interface FacebookAdsSearchRequest {
  /**
   * An Ad Library URL with its filters, a single-ad link (`/ads/library/?id=…`) or a Facebook page
   * link. Exclusive with `query` and `page_id`.
   */
  url?: string | null;
  /** Keywords to find in ad copy and advertiser names. */
  query?: string | null;
  /**
   * An advertiser's numeric Facebook page id: every ad this page ran (the Ad Library's 'all ads
   * from this advertiser' view).
   */
  page_id?: string | null;
  /** With `query`: `keyword_unordered` (any order, the default) or `keyword_exact_phrase`. */
  search_type?: 'keyword_unordered' | 'keyword_exact_phrase' | (string & {}) | null;
  /**
   * Where the ads were shown: `ALL` (default) or a two-letter ISO code such as `US`, `GB`, `DE`.
   * EU reach and transparency are reported for EU countries.
   */
  country?: string | null;
  /** `active` (Meta's default), `inactive` or `all`. */
  active_status?: 'active' | 'inactive' | 'all' | (string & {}) | null;
  /** Ad category; `all` covers every commercial ad. */
  ad_type?: 'all' | 'political_and_issue_ads' | 'housing_ads' | 'employment_ads' | 'credit_ads' | (string & {}) | null;
  /** Creative media type. */
  media_type?: 'all' | 'image' | 'meme' | 'image_and_meme' | 'video' | 'none' | (string & {}) | null;
  /** `relevance` (Meta's own ranking, the default) or `total_impressions` (most impressions first). */
  sort?: 'relevance' | 'total_impressions' | (string & {}) | null;
  /** Only ads shown on or after this date. */
  start_date_min?: string | null;
  /** Only ads shown on or before this date. */
  start_date_max?: string | null;
  /** Only ads shown on these platforms. */
  publisher_platforms?: Array<'facebook' | 'instagram' | 'messenger' | 'audience_network' | 'threads' | (string & {})> | null;
  /** Only ads whose creative is in these languages (ISO 639-1 codes such as `en`, `es`). */
  content_languages?: string[] | null;
  /**
   * Most ads to return (1-300). Billed by the Ad Library pages read: the first page holds 30 ads,
   * each further page 10.
   *
   * @default 30
   * @minimum 1
   * @maximum 300
   */
  limit?: number;
  /**
   * Add each ad's 'See ad details' panel: the advertiser card (likes, Instagram followers,
   * verification), payer and beneficiary, and EU / UK / Brazil transparency (EU reach with age,
   * gender and country breakdowns) where the ad has them. One extra call per ad; `limit` at most
   * 100.
   *
   * @default false
   */
  details?: boolean;
  /** `next_cursor` of a previous answer for the same search: continues exactly where it stopped. */
  cursor?: string | null;
}

/**
 * One public Facebook event's detail.
 *
 * Name the event by `event_id` (from `POST /v1/facebook/events`) or paste its Facebook link;
 * exactly one of the two.
 */
export interface FacebookEventRequest {
  /** Facebook's numeric event id: `event_id` of a row from `POST /v1/facebook/events`. */
  event_id?: string | null;
  /**
   * A Facebook event link instead of `event_id`: `facebook.com/events/<id>` (with or without a
   * venue/title slug before the id).
   */
  url?: string | null;
}

/**
 * Public events from one Facebook events listing page.
 *
 * The page's server-rendered cards: an explore (city/place) page such as
 * `facebook.com/events/explore/wichita-kansas/105674782800210/` or another public `facebook.com`
 * page whose path carries `/events`.
 */
export interface FacebookEventsListRequest {
  /** A public facebook.com events listing page (an explore page or a Page's events page). */
  url: string;
}

/** One Facebook Marketplace listing's detail by id or item URL. */
export interface FacebookMarketplaceItemRequest {
  /** Marketplace listing id from `POST /v1/facebook/marketplace/search`. */
  listing_id?: string | null;
  /** A facebook.com/marketplace/item/<id> link instead of `listing_id`. */
  url?: string | null;
}

/**
 * Facebook Marketplace listings for a city, a pasted URL, or a point.
 *
 * Give a `city` (the place name Facebook uses in its Marketplace URLs, such as `nyc`, `la`,
 * `toronto` or `london_ontario`), or paste the full `url` from facebook.com/marketplace (a city
 * page, city category or city search), or give `latitude` and `longitude` alone to search around
 * that point. A city Facebook does not recognise is a 404 and is not billed.
 */
export interface FacebookMarketplaceSearchRequest {
  /**
   * The city's name in its facebook.com/marketplace/<name>/ URL: `nyc`, `la`, `toronto`,
   * `london_ontario`. An unknown name answers 404.
   */
  city?: string | null;
  /**
   * A facebook.com/marketplace URL instead of `city`: a city page, a city category or a city
   * search.
   */
  url?: string | null;
  /** Search words. With a category the category page is searched. */
  query?: string | null;
  /** Category from a Marketplace URL, e.g. `vehicles`, `furniture`. Needs a `city` or `url`. */
  category?: string | null;
  /** Minimum price. */
  min_price?: number | null;
  /** Maximum price. */
  max_price?: number | null;
  /**
   * Facebook's own order: suggested, cheapest, most expensive, newest, or nearest first.
   *
   * @default "suggested"
   */
  sort?: 'suggested' | 'price_ascend' | 'price_descend' | 'creation_time_descend' | 'distance_ascend' | (string & {});
  /**
   * Keep available listings, sold ones, or both.
   *
   * @default "available"
   */
  availability?: 'available' | 'sold' | 'all' | (string & {});
  /** Search around this point (with `longitude`, no `city` or `url`). */
  latitude?: number | null;
  /** Longitude of the search point. */
  longitude?: number | null;
  /**
   * Search radius around the point, km.
   *
   * @default 65
   * @minimum 1
   * @maximum 500
   */
  radius_km?: number;
  /**
   * Maximum listings to return (20 at most with `include_details`).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  results_limit?: number;
  /**
   * Also read each listing's own page: description, all photos, attributes, category name, listing
   * date. Up to 20 listings; each listing read costs 2 more credits.
   *
   * @default false
   */
  include_details?: boolean;
}

/** Fetch recent public posts and metadata from a Facebook Page. */
export interface FacebookPagePostsRequest {
  /** Facebook Page handle (e.g. 'openai') or full https://www.facebook.com/... URL. */
  page: string;
  /**
   * Maximum recent public posts to return (1-50). Facebook shows visitors who are not logged in
   * only the latest post, so this usually returns one.
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Fetch public Facebook Page profile metadata (followers, category, bio, avatar). */
export interface FacebookPageRequest {
  /** Facebook Page handle (e.g. 'openai', 'nasa') or full https://www.facebook.com/... URL. */
  page: string;
}

/** Search official FDIC BankFind US insured banking institutions. */
export interface FdicInstitutionsRequest {
  /** Bank name or keyword search (e.g. `JPMorgan`, `Community Bank`). */
  query?: string | null;
  /** 2-letter US state abbreviation (e.g. `NY`, `CA`, `TX`, `FL`). */
  state?: string | null;
  /** Exact FDIC Certificate Number (e.g. `628` for JPMorgan Chase Bank). */
  cert?: number | null;
  /**
   * When true, return only currently active FDIC-insured banks.
   *
   * @default true
   */
  active_only?: boolean;
  /**
   * Zero-based pagination offset.
   *
   * @default 0
   * @minimum 0
   * @maximum 100000
   */
  offset?: number;
  /**
   * Banks per page (1-100), sorted by total assets descending.
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read complete US Federal Register regulatory document metadata by document number. */
export interface FederalRegisterDocumentRequest {
  /** Federal Register document number (e.g. '2026-10779') or federalregister.gov URL. */
  document_number: string;
}

/** Search US Federal Register rules, proposed rules, notices, and presidential documents. */
export interface FederalRegisterSearchRequest {
  /** Keyword search across Federal Register titles, abstracts, and full text. */
  query?: string | null;
  /** Optional document type: RULE, PRORULE, NOTICE, or PRESDOCU. */
  document_type?: string | null;
  /**
   * Optional agency slug (e.g. 'securities-and-exchange-commission',
   * 'environmental-protection-agency').
   */
  agency?: string | null;
  /** Optional earliest publication date (YYYY-MM-DD). */
  published_from?: string | null;
  /** Optional latest publication date (YYYY-MM-DD). */
  published_to?: string | null;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Documents per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Live daily FX exchange rates and currency conversion (ECB Frankfurter + 160-currency fallback). */
export interface FinanceExchangeRatesRequest {
  /**
   * 3-letter ISO base currency code (e.g. `USD`, `EUR`, `GBP`).
   *
   * @default "USD"
   */
  base?: string;
  /** Optional list of target 3-letter ISO currency codes. Omit for all available currencies. */
  targets?: string[] | null;
  /**
   * Amount in `base` currency to convert.
   *
   * @default 1.0
   */
  amount?: number;
  /** Optional historical date (`YYYY-MM-DD`, ECB currencies only). Omit for latest rates. */
  date?: string | null;
}

/** Official World Bank macro indicator series (inflation, GDP, unemployment, population). */
export interface FinanceMacroRequest {
  /** ISO alpha-2 or alpha-3 country code (e.g. `US`, `GB`, `DE`, `JP`). */
  country_code: string;
  /**
   * Macroeconomic indicator: `inflation`, `gdp_growth`, `gdp_usd`, `unemployment`, or
   * `population`.
   *
   * @default "inflation"
   */
  indicator?: 'inflation' | 'gdp_growth' | 'gdp_usd' | 'unemployment' | 'population' | (string & {});
  /**
   * Number of most recent years to return (1-30).
   *
   * @default 5
   * @minimum 1
   * @maximum 30
   */
  years?: number;
}

/** Official US Treasury daily par yield curve rates (1M through 30Y). */
export interface FinanceTreasuryYieldsRequest {
  /** Calendar year (defaults to current UTC year). */
  year?: number | null;
  /**
   * Maximum recent trading days to return (1-366).
   *
   * @default 30
   * @minimum 1
   * @maximum 366
   */
  limit?: number;
}

/** Read Finviz stock quote, 80+ fundamental metrics, peers, and recent financial news. */
export interface FinvizQuoteRequest {
  /** US stock or ETF ticker (e.g. 'AAPL', 'MSFT', 'BRK-B') or full Finviz quote URL. */
  ticker: string;
  /**
   * Maximum recent news headlines to return (0-100).
   *
   * @default 20
   * @minimum 0
   * @maximum 100
   */
  news_limit?: number;
}

/** Search Mozilla Firefox Add-ons (extensions and themes). */
export interface FirefoxAddonsSearchRequest {
  /** Extension keyword (e.g. `adblock`, `password`, `vpn`, `ai`). */
  query?: string | null;
  /**
   * Add-on type: `extension`, `statictheme`, `dictionary`, or `language`.
   *
   * @default "extension"
   */
  addon_type?: string | null;
  /** Optional AMO category slug (e.g. `privacy-security`, `web-development`, `shopping`). */
  category?: string | null;
  /**
   * Sort order: `users`, `relevance`, `rating`, `hotness`, `downloads`, `updated`, or `created`.
   *
   * @default "users"
   */
  sort?: string;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Add-ons per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Fetch FlightStats airport arrivals or departures board by airport code or URL. */
export interface FlightStatsAirportRequest {
  /**
   * 3- or 4-character IATA/ICAO/FS airport code (e.g. `DPS`, `JFK`, `LHR`). Optional when `url` is
   * supplied.
   */
  airport?: string | null;
  /**
   * Flight board direction: `arrivals` (default) or `departures`.
   *
   * @default "arrivals"
   */
  board?: 'arrivals' | 'departures' | (string & {});
  /** Optional flight date in `YYYY-MM-DD` format (defaults to today). */
  date?: string | null;
  /**
   * Optional local hour (0-23) selecting the 6-hour FlightStats time window (e.g. `0`, `6`, `12`,
   * `18`).
   */
  hour?: number | null;
  /**
   * Include codeshare marketing flights (default `true`; set `false` for operating carriers only).
   *
   * @default true
   */
  include_codeshares?: boolean;
  /** Optional airline code filter (e.g. `GA`, `SQ`, `TNU`, `AA`). */
  carrier?: string | null;
  /**
   * Maximum number of flights to return (1-500, default 50).
   *
   * @default 50
   * @minimum 1
   * @maximum 500
   */
  limit?: number;
  /**
   * Optional direct FlightStats arrivals/departures URL (e.g.
   * `https://www.flightstats.com/v2/flight-tracker/arrivals/DPS/?year=2027&month=1&date=15&hour=12`).
   */
  url?: string | null;
}

/** Fetch live FlightStats status for an individual flight by code, carrier+number, or URL. */
export interface FlightStatsFlightRequest {
  /** Combined carrier + flight number (e.g. `AA100`, `TNU5104`, `6E 4549`). */
  flight?: string | null;
  /** Airline IATA/ICAO/FS code (e.g. `AA`, `TNU`, `GA`). */
  carrier?: string | null;
  /** Flight number digits (e.g. `100`, `5104`). */
  flight_number?: string | null;
  /** Optional flight date in `YYYY-MM-DD` format (defaults to today). */
  date?: string | null;
  /** Optional FlightStats numeric `flightId` returned by airport or route queries. */
  flight_id?: string | null;
  /** Optional direct FlightStats individual flight URL. */
  url?: string | null;
}

/** Fetch FlightStats scheduled and live flights between an origin and destination airport. */
export interface FlightStatsRouteRequest {
  /** Origin airport IATA/ICAO/FS code (e.g. `CGK`, `JFK`). Optional when `url` is supplied. */
  origin?: string | null;
  /** Destination airport IATA/ICAO/FS code (e.g. `DPS`, `LHR`). Optional when `url` is supplied. */
  destination?: string | null;
  /** Optional flight date in `YYYY-MM-DD` format (defaults to today). */
  date?: string | null;
  /** Optional local hour (0-23) selecting the FlightStats time window. */
  hour?: number | null;
  /**
   * Include codeshare marketing flights (default `true`).
   *
   * @default true
   */
  include_codeshares?: boolean;
  /** Optional airline code filter (e.g. `GA`, `6D`, `AA`). */
  carrier?: string | null;
  /**
   * Maximum number of flights to return (1-500, default 50).
   *
   * @default 50
   * @minimum 1
   * @maximum 500
   */
  limit?: number;
  /** Optional direct FlightStats route URL. */
  url?: string | null;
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

/**
 * Google Flights Explore ("Fly Anywhere" destination discovery).
 *
 * Returns the cheapest flight destinations from an origin airport or city, either globally or
 * within a target region/country, with dates, prices, airlines, stops, durations, coordinates,
 * thumbnails, and Google Flights links.
 */
export interface FlightsExploreRequest {
  /** Origin IATA airport code (`JFK`, `LHR`, `YUL`) or city name (`New York`, `London`). */
  origin: string;
  /**
   * Optional destination region or country to explore (e.g. `Europe`, `Asia`, `Italy`). Google's
   * region page lists only its top few deals per origin (3 in every page checked), so a region
   * answer is short. Omit to explore destinations worldwide.
   */
  destination_region?: string | null;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * Interface language code (e.g. `en`, `fr`, `pt-BR`).
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Market/country code (ISO 3166-1 alpha-2, e.g. `us`).
   *
   * @default "us"
   */
  gl?: Country | (string & {});
  /** Maximum number of stops: `0` (nonstop), `1`, or `2`. */
  stops?: number | null;
  /** Optional maximum fare in `currency`. */
  max_price?: number | null;
  /** Optional maximum outbound flight duration in minutes. */
  max_duration?: number | null;
  /**
   * Sort order for returned destinations.
   *
   * @default "price"
   */
  sort_by?: 'price' | 'duration' | 'recommended' | (string & {});
  /**
   * Maximum destinations to return.
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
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

/** Autocomplete FlixBus / FlixTrain cities and retrieve city UUIDs. */
export interface FlixBusCitiesRequest {
  /** City name to search (e.g. 'Berlin', 'Paris', 'New York'). */
  query: string;
  /**
   * 2-letter language code.
   *
   * @default "en"
   */
  lang?: string;
  /**
   * Maximum cities to return (1-30).
   *
   * @default 10
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Search live FlixBus and FlixTrain departures and ticket prices between two cities. */
export interface FlixBusTripsRequest {
  /** Origin city name (e.g. 'Berlin') or FlixBus city UUID. */
  from_city: string;
  /** Destination city name (e.g. 'Munich') or FlixBus city UUID. */
  to_city: string;
  /** Travel date (YYYY-MM-DD). */
  departure_date: string;
  /**
   * Number of adult passengers (1-9).
   *
   * @default 1
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /**
   * 3-letter currency code (e.g. 'EUR', 'USD', 'GBP').
   *
   * @default "EUR"
   */
  currency?: string;
  /**
   * Maximum trips to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Look up a specific Florida Bar attorney by Bar number. */
export interface FloridaBarAttorneyRequest {
  /** Florida Bar number (e.g. '175684'). */
  bar_number: string;
}

/** Search Florida Bar licensed attorneys by name, city, state, and eligibility. */
export interface FloridaBarSearchRequest {
  /** Attorney last name. */
  last_name?: string | null;
  /** Optional attorney first name. */
  first_name?: string | null;
  /** Optional city filter (e.g. 'Miami', 'Orlando', 'Tampa'). */
  city?: string | null;
  /** Optional 2-letter US state code (e.g. 'FL', 'NY'). */
  state?: string | null;
  /**
   * Return only attorneys eligible to practice law in Florida.
   *
   * @default true
   */
  eligible_only?: boolean;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Attorneys per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Read full Florida Sunbiz corporation or LLC details. */
export interface FloridaSunbizEntityRequest {
  /** Florida Sunbiz document number (e.g. '465121', 'P97000024724') or full Sunbiz detail URL. */
  entity: string;
}

/** Search Florida Sunbiz corporations, LLCs, officers, or FEI/EINs. */
export interface FloridaSunbizSearchRequest {
  /** Entity name, officer/agent name, FEI/EIN, or document number. */
  query?: string | null;
  /**
   * Sunbiz index to search.
   *
   * @default "EntityName"
   */
  search_type?: 'EntityName' | 'OfficerRegisteredAgentName' | 'FEI' | 'DocumentNumber' | (string & {});
  /** Optional next_cursor path from a previous search page. */
  cursor?: string | null;
}

/** Read full debtors and secured parties for one Florida UCC filing row. */
export interface FloridaUccFilingRequest {
  /**
   * Florida UCC row_number from Florida UCC search results.
   *
   * @minimum 1
   */
  row_number: number;
}

/** Search Florida UCC-1/UCC-3 debtor lien records. */
export interface FloridaUccSearchRequest {
  /** Debtor organization or individual name. */
  query: string;
  /**
   * Search organization or individual debtors.
   *
   * @default "OrganizationDebtorName"
   */
  search_type?: 'OrganizationDebtorName' | 'IndividualDebtorName' | (string & {});
  /**
   * Lien status and name-matching mode.
   *
   * @default "filed"
   */
  status?: 'filed' | 'lapsed' | 'all' | 'filed_actual' | 'lapsed_actual' | 'all_actual' | (string & {});
  /** Optional next_row_number cursor from a previous search page. */
  row_number?: number | null;
}

/** Fetch full FMCSA SAFER Company Snapshot by USDOT number or MC/MX docket number. */
export interface FmcsaCarrierRequest {
  /** US DOT number (e.g. '2247505'). Provide either usdot_number or mc_number. */
  usdot_number?: string | null;
  /**
   * MC, MX, or FF docket number (e.g. 'MC-1515' or '1515'). Provide either usdot_number or
   * mc_number.
   */
  mc_number?: string | null;
}

/** Search US DOT FMCSA SAFER trucking carriers and freight brokers by company name. */
export interface FmcsaSearchRequest {
  /** Carrier or freight broker legal/DBA name to search. */
  query: string;
  /**
   * Maximum carriers to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search Spanish homes for sale or rent on Fotocasa. */
export interface FotocasaSearchRequest {
  /**
   * Spanish city/province (`madrid`, `barcelona`, `valencia`, `malaga`, `alicante`, `sevilla`,
   * `mallorca`, `zaragoza`, `spain`) or 9-part Fotocasa `combinedLocationIds`.
   *
   * @default "madrid"
   */
  location?: string;
  /**
   * Transaction type: `buy` or `rent`.
   *
   * @default "buy"
   */
  operation?: string;
  /**
   * Property category: `home`, `commercial`, `office`, `garage`, or `land`.
   *
   * @default "home"
   */
  property_type?: string;
  /** Optional minimum price in EUR. */
  min_price?: number | null;
  /** Optional maximum price in EUR. */
  max_price?: number | null;
  /** Optional minimum bedrooms. */
  min_rooms?: number | null;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Properties per page (1-30).
   *
   * @default 30
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Read a complete French company profile by SIREN, SIRET, or portal URL. */
export interface FranceCompaniesCompanyRequest {
  /** 9-digit French SIREN, 14-digit SIRET, or annuaire-entreprises.data.gouv.fr URL. */
  siren: string;
}

/** Search French companies in INSEE SIRENE & RNE. */
export interface FranceCompaniesSearchRequest {
  /** Company name, SIREN (9 digits), SIRET (14 digits), or executive name. */
  query?: string | null;
  /** Optional 5-digit French postal code (e.g. '75001'). */
  postal_code?: string | null;
  /** Optional French department code (e.g. '75', '69', '2A'). */
  department?: string | null;
  /** Optional NAF/APE activity code (e.g. '62.01Z'). */
  naf_code?: string | null;
  /** Optional administrative status filter ('active' or 'closed'). */
  status?: 'active' | 'closed' | (string & {}) | null;
  /**
   * 1-based page number (1-400).
   *
   * @default 1
   * @minimum 1
   * @maximum 400
   */
  page?: number;
  /**
   * Results per page (1-25).
   *
   * @default 10
   * @minimum 1
   * @maximum 25
   */
  per_page?: number;
}

/** Search French ADEME RGE certified energy-efficiency contractors. */
export interface FranceRgeSearchRequest {
  /** Contractor name, trade, or keyword. */
  query?: string | null;
  /** Optional postal code prefix / department (e.g. `75`). */
  department?: string | null;
  /**
   * Maximum contractors to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** The 25 newest G2 reviews for a product slug. */
export interface G2ReviewsRequest {
  /**
   * G2 product slug, product name, or G2 product URL (e.g. 'slack', 'Mailchimp', or
   * 'https://www.g2.com/products/slack/reviews').
   */
  product: string;
  /**
   * Review page. Only page 1 (the 25 newest reviews) is available; a later page is a 422.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /**
   * Only reviews with this star rating: 5 = 4.5-5 stars, 4 = 3.5-4, 3 = 2.5-3, 2 = 1.5-2, 1 = 0-1.
   * The 25 newest in that rating.
   */
  stars?: number | null;
}

/** Search on-chain DEX liquidity pools by token symbol, name, or address. */
export interface GeckoTerminalSearchRequest {
  /** Token symbol, name, or contract/pool address (e.g. `BONK`, `PEPE`, `WETH`). */
  query: string;
  /** Optional chain slug filter (e.g. `solana`, `eth`, `base`, `arbitrum`). */
  network?: string | null;
  /**
   * 1-based page number (1-10).
   *
   * @default 1
   * @minimum 1
   * @maximum 10
   */
  page?: number;
  /**
   * Pools per page (1-20).
   *
   * @default 20
   * @minimum 1
   * @maximum 20
   */
  limit?: number;
}

/** Fetch trending on-chain DEX pools across all chains or on one network. */
export interface GeckoTerminalTrendingRequest {
  /**
   * Optional GeckoTerminal chain slug (e.g. `solana`, `eth`, `base`, `arbitrum`, `bsc`). Omit for
   * all chains.
   */
  network?: string | null;
  /**
   * 1-based page number (1-10).
   *
   * @default 1
   * @minimum 1
   * @maximum 10
   */
  page?: number;
  /**
   * Pools per page (1-20).
   *
   * @default 20
   * @minimum 1
   * @maximum 20
   */
  limit?: number;
}

/** Read Genius artist profile, followers, social handles, and bio. */
export interface GeniusArtistRequest {
  /**
   * Numeric Genius artist ID (e.g. 1421).
   *
   * @minimum 1
   */
  artist_id: number;
}

/**
 * Search Genius songs, artists and albums, or songs whose lyrics match a phrase (lyrics are not
 * returned).
 */
export interface GeniusSearchRequest {
  /** Song title, artist name, or lyric phrase. */
  query: string;
  /**
   * Result section filter.
   *
   * @default "song"
   */
  section?: 'song' | 'artist' | 'album' | 'lyric' | 'all' | (string & {});
  /**
   * Maximum hits to return (1-30).
   *
   * @default 10
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Read full Genius song metadata, producers, writers, album, and streaming links. */
export interface GeniusSongRequest {
  /**
   * Numeric Genius song ID (e.g. 10359264).
   *
   * @minimum 1
   */
  song_id: number;
}

/** Global live Air Quality Index (US & EU AQI) and pollutants by city or coordinates. */
export interface GeoAirQualityRequest {
  /** City name (e.g. `London`, `Los Angeles`). */
  city?: string | null;
  /** Latitude (optional when `city` is provided). */
  latitude?: number | null;
  /** Longitude (optional when `city` is provided). */
  longitude?: number | null;
  /** Optional ISO alpha-2 country code. */
  country_code?: string | null;
}

/** Search 70,000+ global airports by IATA, ICAO, city/name, or country. */
export interface GeoAirportsRequest {
  /** 3-letter IATA airport code (e.g. `JFK`, `LHR`). */
  iata?: string | null;
  /** 4-letter ICAO airport code (e.g. `KJFK`). */
  icao?: string | null;
  /** Airport name or city substring. */
  query?: string | null;
  /** ISO alpha-2 country filter. */
  country_code?: string | null;
  /**
   * Maximum results (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** IPv4/IPv6 geolocation, timezone, ISP, and ASN lookup. */
export interface GeoIpRequest {
  /** Public IPv4 or IPv6 address (e.g. `8.8.8.8`). */
  ip: string;
}

/** Current local time, UTC offset, and DST status by IANA timezone or city. */
export interface GeoTimezoneRequest {
  /** IANA timezone identifier (e.g. `America/New_York`, `Asia/Tokyo`). */
  timezone_id?: string | null;
  /** City name (resolved automatically to its IANA timezone). */
  city?: string | null;
}

/** Global current weather and up to 16-day forecast by city or coordinates. */
export interface GeoWeatherRequest {
  /** City name (e.g. `Tokyo`, `London`, `New York`). */
  city?: string | null;
  /** Latitude (optional when `city` is provided). */
  latitude?: number | null;
  /** Longitude (optional when `city` is provided). */
  longitude?: number | null;
  /** Optional ISO alpha-2 country code to disambiguate city names. */
  country_code?: string | null;
  /**
   * Number of forecast days (1-16).
   *
   * @default 7
   * @minimum 1
   * @maximum 16
   */
  days?: number;
}

/** Postal / ZIP code lookup across 60+ countries. */
export interface GeoZipcodeRequest {
  /** Postal or ZIP code (e.g. `90210`, `SW1A`, `75001`). */
  postal_code: string;
  /**
   * ISO 3166-1 alpha-2 country code (defaults to `US`).
   *
   * @default "US"
   */
  country_code?: string;
}

/**
 * GetYourGuide activities in one place, 24 a page.
 *
 * Give `query` (a city, area or landmark, resolved the way GetYourGuide's own search box does), a
 * `location` link, or a `location_id`.
 */
export interface GetYourGuideActivitiesRequest {
  /** A city, area or landmark: 'Barcelona', 'Eiffel Tower', 'Colosseum'. */
  query?: string | null;
  /** A GetYourGuide place link (https://www.getyourguide.com/rome-l33/) or its numeric id ('33'). */
  location?: string | null;
  /**
   * Result page, 24 activities each.
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * ISO currency for prices: USD, EUR, GBP, CAD, AUD ...
   *
   * @default "USD"
   */
  currency?: string;
  /**
   * Language of titles and descriptions: en, de, fr, es, it ...
   *
   * @default "en"
   */
  language?: string;
}

/** One GetYourGuide activity, by id or link. */
export interface GetYourGuideActivityRequest {
  /**
   * The activity id (activity_id from /v1/getyourguide/activities, or the number after -t in its
   * link).
   */
  activity_id?: string | null;
  /** A GetYourGuide activity link ending in -t<id>/. */
  url?: string | null;
  /**
   * ISO currency for the price.
   *
   * @default "USD"
   */
  currency?: string;
}

/** The newest reviews of one GetYourGuide activity. */
export interface GetYourGuideReviewsRequest {
  /**
   * The activity id (activity_id from /v1/getyourguide/activities, or the number after -t in its
   * link).
   */
  activity_id?: string | null;
  /** A GetYourGuide activity link ending in -t<id>/. */
  url?: string | null;
  /**
   * ISO currency for the price.
   *
   * @default "USD"
   */
  currency?: string;
  /**
   * Reviews to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * Skip this many of the newest reviews (GetYourGuide serves the latest ~350).
   *
   * @default 0
   * @minimum 0
   * @maximum 300
   */
  offset?: number;
  /**
   * Preferred language code.
   *
   * @default "en"
   */
  language?: string;
}

/** Read full metadata for one public GitHub repository. */
export interface GitHubRepoRequest {
  /** Repository 'owner/repo' (e.g. 'fastapi/fastapi') or github.com repository URL. */
  repo: string;
}

/** Search public GitHub repositories. */
export interface GitHubSearchRequest {
  /** GitHub search query (supports qualifiers like 'language:python stars:>1000'). */
  query: string;
  /** Optional sort field ('stars', 'forks', 'updated', or 'help-wanted-issues'). */
  sort?: 'stars' | 'forks' | 'updated' | 'help-wanted-issues' | (string & {}) | null;
  /**
   * Sort direction ('desc' or 'asc').
   *
   * @default "desc"
   */
  order?: 'desc' | 'asc' | (string & {});
  /**
   * 1-based page number (1-34).
   *
   * @default 1
   * @minimum 1
   * @maximum 34
   */
  page?: number;
  /**
   * Repositories per page (1-30).
   *
   * @default 20
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Fetch trending GitHub repositories by language and timeframe. */
export interface GitHubTrendingRequest {
  /** Optional programming language slug (e.g. 'python', 'typescript', 'rust'). */
  language?: string | null;
  /**
   * Trending window ('daily', 'weekly', or 'monthly').
   *
   * @default "daily"
   */
  since?: 'daily' | 'weekly' | 'monthly' | (string & {});
  /** Optional ISO spoken language code (e.g. 'en', 'zh'). */
  spoken_language?: string | null;
}

/** Read a public GitHub user or organization profile. */
export interface GitHubUserRequest {
  /** GitHub username (e.g. 'tiangolo') or github.com profile URL. */
  username: string;
}

/** Discover GitHub organizations by keyword and creation date. */
export interface GithubOrgsRequest {
  /** Optional organization keyword. */
  query?: string | null;
  /** ISO date filter (`YYYY-MM-DD`). */
  created_after?: string | null;
  /**
   * Maximum organizations to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
}

/** Read a full GLEIF LEI record by 20-character LEI code or gleif.org URL. */
export interface GleifEntityRequest {
  /** 20-character LEI code (e.g. 'HWUPKR0MPOU8FGXBT394') or search.gleif.org URL. */
  lei: string;
}

/** Read direct/ultimate parent and subsidiary ownership tree for a GLEIF LEI. */
export interface GleifRelationshipsRequest {
  /** 20-character LEI code or search.gleif.org URL. */
  lei: string;
  /**
   * Maximum direct/ultimate children to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  children_limit?: number;
}

/** Search global legal entities in the GLEIF LEI index. */
export interface GleifSearchRequest {
  /** Full-text entity name or keyword. */
  query?: string | null;
  /** Optional 2-letter ISO country code (e.g. 'US', 'DE', 'GB'). */
  country?: string | null;
  /** Optional entity status filter ('ACTIVE' or 'INACTIVE'). */
  status?: 'ACTIVE' | 'INACTIVE' | (string & {}) | null;
  /** Optional SWIFT/BIC code filter. */
  bic?: string | null;
  /** Optional 12-character ISIN securities identifier. */
  isin?: string | null;
  /**
   * 1-based page number (1-500).
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /**
   * Results per page (1-100).
   *
   * @default 10
   * @minimum 1
   * @maximum 100
   */
  per_page?: number;
}

/** Fetch complete Goodreads book metadata, ISBN, genres, awards, ratings and description. */
export interface GoodreadsBookRequest {
  /**
   * Numeric Goodreads book ID (e.g. '44767458') or full https://www.goodreads.com/book/show/...
   * URL.
   */
  book_id_or_url: string;
}

/** Search Goodreads books by title, author or ISBN. */
export interface GoodreadsSearchRequest {
  /** Book title, author name or ISBN (e.g. 'dune', 'Frank Herbert', '9780593099322'). */
  query: string;
  /**
   * 1-based search page (1-20).
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
  /**
   * Books per page (1-40).
   *
   * @default 20
   * @minimum 1
   * @maximum 40
   */
  limit?: number;
}

/**
 * Look up advertisers and website domains in Google Ads Transparency Center.
 *
 * Returns matching verified and unverified advertisers (with their
 * `advertiser_id` `AR...`, country and creative count range) plus
 * matching website domains. Feed `advertiser_id` or a domain into
 * `/v1/google/ads/search` to list their ads.
 */
export interface GoogleAdsAdvertisersRequest {
  /** Advertiser name or website domain to look up. */
  query: string;
  /**
   * Filter matches to ads shown in this country: `ALL` (default) or a two-letter ISO code such as
   * `US`, `GB`, `DE`.
   */
  region?: string | null;
  /** Filter advertisers by their registered billing country (two-letter ISO code such as `US`). */
  advertiser_country?: string | null;
  /**
   * Maximum advertiser suggestions to return (1-50).
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * Maximum website domain suggestions to return (0-50).
   *
   * @default 10
   * @minimum 0
   * @maximum 50
   */
  domain_limit?: number;
}

/**
 * Fetch full details for one Google Ads Transparency creative.
 *
 * Pass both `advertiser_id` and `creative_id` (from `/v1/google/ads/search`) or paste the
 * creative's `adstransparency.google.com` link in `url`.
 */
export interface GoogleAdsCreativeRequest {
  /**
   * Advertiser id (`AR...`) owning the creative, from `/v1/google/ads/search` or
   * `/v1/google/ads/advertisers`.
   */
  advertiser_id?: string | null;
  /** Creative id (`CR...`) from `/v1/google/ads/search`. */
  creative_id?: string | null;
  /**
   * A Transparency Center creative link
   * (`adstransparency.google.com/advertiser/AR.../creative/CR...`). Exclusive with `advertiser_id`
   * + `creative_id`.
   */
  url?: string | null;
  /** Optional two-letter ISO country code for regional context (e.g. `DE`, `US`). */
  region?: string | null;
}

/**
 * List ad creatives from Google Ads Transparency Center.
 *
 * Target an advertiser by `advertiser_id` (from `/v1/google/ads/advertisers`),
 * a website `domain` (e.g. `nike.com`), or a pasted Transparency Center `url`.
 * Narrow results by `region`, `platform` (Search, YouTube, Shopping, Maps,
 * Play), creative `format` (`text`, `image`, `video`), and shown date range.
 * Collects up to 200 creatives per call (40 per Google page) and returns
 * `next_cursor` to continue where the response stopped.
 */
export interface GoogleAdsSearchRequest {
  /**
   * Google Ads Transparency advertiser id (`AR...`), from `/v1/google/ads/advertisers` or an
   * advertiser page URL.
   */
  advertiser_id?: string | null;
  /** Website domain shown in the ads (e.g. `nike.com`). */
  domain?: string | null;
  /**
   * A pasted `adstransparency.google.com` advertiser or domain URL; any filters in the link are
   * honoured unless overridden below.
   */
  url?: string | null;
  /**
   * Where the ads were shown: `ALL` (default) or a two-letter ISO country code such as `US`, `GB`,
   * `DE`.
   */
  region?: string | null;
  /** Google surface where the ads ran: `play`, `maps`, `search`, `shopping` or `youtube`. */
  platform?: 'play' | 'maps' | 'search' | 'shopping' | 'youtube' | (string & {}) | null;
  /** Creative format: `text`, `image` or `video`. */
  format?: 'text' | 'image' | 'video' | (string & {}) | null;
  /** Only creatives shown on or after this date (YYYY-MM-DD). */
  start_date?: string | null;
  /** Only creatives shown on or before this date (YYYY-MM-DD). */
  end_date?: string | null;
  /**
   * Maximum creatives to return (1-200). Google returns 40 per page; billed as 2 credits for the
   * first page plus 1 per further page.
   *
   * @default 40
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /** `next_cursor` from a previous `/v1/google/ads/search` response to continue paging. */
  cursor?: string | null;
}

/**
 * Google Autocomplete: the suggestions the search box offers for a partial query.
 *
 * Parameter and response names follow the standard SERP API `google_autocomplete` engine. `client` picks the format: `chrome`
 * (default) adds Google's suggestion type and relevance score;
 * `gws-wiz`/`psy-ab` (the google.com search box) add entity titles,
 * descriptions and thumbnails; `youtube` reads YouTube's search box.
 */
export interface GoogleAutocompleteRequest {
  /** The partial query to complete. */
  q: string;
  /**
   * Which Google suggest client's format to return: `chrome` (type + relevance), `firefox`,
   * `safari`, `toolbar`, `psy-ab`/`gws-wiz` (entity title, description, thumbnail), or `youtube`.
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
   * Country market (Google `gl`). Results are localized to this country.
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
 * A Google Finance quote for one security or pair.
 *
 * The current price with its currency, the day's change and previous
 * close (listed securities), and the page's key-stats block
 * (open/high/low, market cap, P/E, 52-week range, EPS, beta) for a
 * `TICKER:EXCHANGE` symbol such as `TSLA:NASDAQ`, or a crypto/currency
 * pair such as `BTC-USD`. An unknown symbol is a 404.
 */
export interface GoogleFinanceRequest {
  /** TICKER:EXCHANGE (TSLA:NASDAQ) or a crypto/currency pair (BTC-USD). */
  q: string;
}

/**
 * One Google Hotels property's details record, by token.
 *
 * This is the address-bearing record: the search card omits the mailing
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
  /** First night of the stay, `YYYY-MM-DD`. Also accepted as `check_in_date`. */
  check_in: string;
  /** Departure date, after `check_in`; at most 30 nights. Also accepted as `check_out_date`. */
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
 * This call can take several seconds. Parameter and response names follow the standard SERP API
 * `google_images` engine: each image carries `title`, `source` (`name`, `link` of the page),
 * `original` (`link`, `width`, `height`) and the `thumbnail`. Filters map to Google's own `tbs`
 * codes.
 */
export interface GoogleImagesRequest {
  /**
   * Country market (Google `gl`). Results are localized to this country.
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
   * (The standard SERP API `location`). Encoded into Google's `uule` (`w+` form), which localizes
   * results to that city. Set `gl` to the place's country. Cannot be combined with `uule`.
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
   * Result page, 100 images per page. Later pages take longer.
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
  color?: Color14 | (string & {}) | null;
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
 * This call can take several seconds. Each card carries the title, company, location, the upstream
 * publisher (`via`), the relative posting age, the employment type, and the apply links (Google
 * redirects, with their sources).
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
 * Google Patents search results for a query.
 *
 * One page of patent records (title, snippet, priority/filing/grant/ publication dates, inventor,
 * assignee, publication number) plus assignee/inventor/CPC facet counts. Usually answers in a
 * second or two.
 */
export interface GooglePatentsRequest {
  /** Patent search query. */
  q: string;
  /**
   * Result page (0-based).
   *
   * @default 0
   * @minimum 0
   * @maximum 99
   */
  page?: number;
}

/**
 * One app's Google Play listing.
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
 * One page of an app's Google Play reviews.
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

/** Google Play app search: one page of up to ~30 apps. */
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

/** Check where a target domain ranks organically in Google search results. */
export interface GoogleRankRequest {
  /** Google search query to check rankings for. */
  q: string;
  /**
   * Target domain or URL to locate in organic results (e.g. `stripe.com`,
   * `https://docs.stripe.com`).
   */
  domain: string;
  /**
   * 1-based Google results page to inspect (1-3, default 1).
   *
   * @default 1
   * @minimum 1
   * @maximum 3
   */
  page?: number;
  /**
   * Organic results per page (1-20, default 10).
   *
   * @default 10
   * @minimum 1
   * @maximum 20
   */
  num?: number;
  /**
   * 2-letter country code (default `us`).
   *
   * @default "us"
   */
  gl?: string;
  /**
   * Language code (default `en`).
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Optional canonical location name (e.g. `Austin,Texas,United States`) to localize SERP
   * rankings.
   */
  location?: string | null;
  /** Optional raw Google UULE location parameter. */
  uule?: string | null;
  /**
   * Match subdomains of `domain` such as `docs.stripe.com` (default `true`).
   *
   * @default true
   */
  include_subdomains?: boolean;
}

/**
 * Google web search: organic results, People Also Ask, AI overview.
 *
 * This call can take several seconds. `link` values are
 * Google's `/goto` redirects unless `resolve=true`, which follows each
 * redirect (one request per result) and returns the destination.
 * `location` (or a raw `uule`) localizes results to a city.
 */
export interface GoogleSearchRequest {
  /**
   * Country market (Google `gl`). Results are localized to this country.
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
   * (The standard SERP API `location`). Encoded into Google's `uule` (`w+` form), which localizes
   * results to that city. Set `gl` to the place's country. Cannot be combined with `uule`.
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
 * This call can take several seconds. Each card carries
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
 * Short-form video results (Google Shorts) for a query.
 *
 * One page of Shorts (title, YouTube Shorts link, thumbnail, view count as printed). Pass
 * `next_page_token` from the previous answer as `page_token` for the next page.
 */
export interface GoogleShortsRequest {
  /** Shorts search query. */
  q: string;
  /** Opaque cursor from `next_page_token`. */
  page_token?: string | null;
  /**
   * Country market.
   *
   * @default "US"
   */
  gl?: string;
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
 * This call can take several seconds. Parameter and response names
 * follow the standard SERP API `google_videos` engine: each video carries `title`, `link`,
 * `displayed_link`, `snippet`, `length`, `source`, `channel`, `date`, the
 * base64 `thumbnail` and, when Google shows them, `key_moments`.
 * YouTube results link straight to the video; other platforms keep
 * Google's `/goto` redirect unless `link="resolved"`.
 */
export interface GoogleVideosRequest {
  /**
   * Country market (Google `gl`). Results are localized to this country.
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
   * (The standard SERP API `location`). Encoded into Google's `uule` (`w+` form), which localizes
   * results to that city. Set `gl` to the place's country. Cannot be combined with `uule`.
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

/** Search US Federal grant opportunities and RFPs on Grants.gov. */
export interface GrantsGovSearchRequest {
  /** Search keyword for grant opportunities. */
  keyword: string;
  /**
   * Pipe-delimited statuses (`forecasted|posted`).
   *
   * @default "forecasted|posted"
   */
  opp_statuses?: string;
  /**
   * Maximum opportunities to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * 0-based offset.
   *
   * @default 0
   * @minimum 0
   * @maximum 5000
   */
  start_record?: number;
}

/** Read a Greek GEMI company profile by GEMI number, AFM, or URL. */
export interface GreeceGemiCompanyRequest {
  /** Greek GEMI number (e.g. '000237901000'), 9-digit AFM, or businessportal.gr URL. */
  gemi_number: string;
  /**
   * Response language ('en' or 'el').
   *
   * @default "en"
   */
  language?: 'en' | 'el' | (string & {});
}

/** List board members, officers, and shareholders for a Greek GEMI company. */
export interface GreeceGemiPersonsRequest {
  /** Greek GEMI number (e.g. '000237901000') or businessportal.gr URL. */
  gemi_number: string;
  /**
   * Return only currently active board members/officers when true.
   *
   * @default false
   */
  active_only?: boolean;
  /**
   * Response language ('en' or 'el').
   *
   * @default "en"
   */
  language?: 'en' | 'el' | (string & {});
}

/** Search Greek GEMI companies by name, GEMI number, or 9-digit AFM. */
export interface GreeceGemiSearchRequest {
  /** Company name, title, GEMI number, or 9-digit Greek AFM. */
  query: string;
  /** Optional Greek city filter. */
  city?: string | null;
  /** Optional postal code filter. */
  postcode?: string | null;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Response language ('en' for English/Latin, 'el' for Greek).
   *
   * @default "en"
   */
  language?: 'en' | 'el' | (string & {});
}

/** Read a Hacker News story, job, or comment along with its comment tree. */
export interface HackerNewsItemRequest {
  /** Numeric Hacker News item ID (e.g. '8863') or news.ycombinator.com/item URL. */
  item_id: string;
  /**
   * Maximum flattened comments to return (0-1000).
   *
   * @default 200
   * @minimum 0
   * @maximum 1000
   */
  max_comments?: number;
}

/** Search Hacker News stories, comments, Ask HN, Show HN, jobs, or front page. */
export interface HackerNewsSearchRequest {
  /** Full-text search query (omit to list front page or latest by tag). */
  query?: string | null;
  /**
   * Content filter tag ('story', 'comment', 'front_page', 'ask_hn', 'show_hn', 'job', 'poll').
   *
   * @default "story"
   */
  tag?: 'story' | 'comment' | 'front_page' | 'ask_hn' | 'show_hn' | 'job' | 'poll' | (string & {}) | null;
  /**
   * Sort order ('relevance' or 'date').
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'date' | (string & {});
  /** Optional Hacker News username filter. */
  author?: string | null;
  /** Optional minimum score/points filter. */
  min_points?: number | null;
  /** Optional minimum comment count filter. */
  min_comments?: number | null;
  /**
   * 1-based page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Results per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  per_page?: number;
}

/** Read a Hacker News user profile and karma. */
export interface HackerNewsUserRequest {
  /** Hacker News username (e.g. 'pg') or news.ycombinator.com/user URL. */
  username: string;
}

/** Fetch remote jobs from Himalayas.app (120,000+ listings) with offset pagination. */
export interface HimalayasJobsRequest {
  /** Optional title, company, or category keyword filter applied to the page. */
  query?: string | null;
  /**
   * Optional country/region substring filter on location restrictions (e.g. 'United States',
   * 'Europe').
   */
  location?: string | null;
  /** Optional seniority filter (e.g. 'Senior', 'Mid-level', 'Entry-level'). */
  seniority?: string | null;
  /**
   * Zero-based offset for pagination (multiples of 20).
   *
   * @default 0
   * @minimum 0
   * @maximum 100000
   */
  offset?: number;
  /**
   * Maximum jobs to return per page (1-20).
   *
   * @default 20
   * @minimum 1
   * @maximum 20
   */
  limit?: number;
}

/** Search cross-ATS company career-site jobs on Hiring.Cafe. */
export interface HiringCafeJobsRequest {
  /**
   * Job title, skill, or keyword to search across 40+ ATS platforms (e.g. 'python', 'machine
   * learning', 'account executive').
   */
  query: string;
  /** Optional workplace filter: 'remote', 'hybrid', or 'onsite'. */
  workplace_type?: string | null;
  /**
   * Maximum job listings to return (1-100).
   *
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** One Home Depot product, by item id or link. */
export interface HomeDepotProductRequest {
  /** The 9-digit item id (the number at the end of a product link, or `item_id` from a search). */
  item_id?: string | null;
  /** A homedepot.com/p/ product link instead of `item_id`. */
  url?: string | null;
  /** Store number for the store price and its shelf stock. */
  store_id?: string | null;
  /** US ZIP code for delivery options and dates. */
  zip_code?: string | null;
}

/** One page (10) of a Home Depot product's reviews. */
export interface HomeDepotReviewsRequest {
  /** The 9-digit item id (the number at the end of a product link, or `item_id` from a search). */
  item_id?: string | null;
  /** A homedepot.com/p/ product link instead of `item_id`. */
  url?: string | null;
  /**
   * Review order: newest (default), oldest, highest_rating, lowest_rating, most_helpful, or
   * with_photos (reviews with photos first).
   *
   * @default "newest"
   */
  sort?: 'newest' | 'oldest' | 'highest_rating' | 'lowest_rating' | 'most_helpful' | 'with_photos' | (string & {});
  /**
   * Review page, 10 reviews a page.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /** Only reviews with this star rating (1-5). */
  rating?: number | null;
}

/** Home Depot products for a keyword or a category, 24 a page. */
export interface HomeDepotSearchRequest {
  /**
   * What to search for, as typed in Home Depot's search box: 'cordless drill', 'hammer', '2x4
   * lumber'.
   */
  query?: string | null;
  /**
   * A Home Depot category link (https://www.homedepot.com/b/Appliances-Refrigerators/N-5yc1vZc3pi)
   * or its N- code.
   */
  category?: string | null;
  /** Home Depot store number for store prices (from POST /v1/homedepot/stores), e.g. '6175'. */
  store_id?: string | null;
  /** US ZIP code for delivery availability, e.g. '10001'. */
  zip_code?: string | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 84
   */
  page?: number;
  /**
   * Products per page (1-48).
   *
   * @default 24
   * @minimum 1
   * @maximum 48
   */
  page_size?: number;
}

/** One product's price and shelf stock in each store near a ZIP code. */
export interface HomeDepotStockRequest {
  /** The 9-digit item id. */
  item_id?: string | null;
  /** A homedepot.com/p/ product link instead of `item_id`. */
  url?: string | null;
  /** US ZIP code to search stores around. */
  zip_code: string;
  /**
   * Search radius in miles.
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  radius?: number;
  /**
   * Nearest stores to check (1-20).
   *
   * @default 10
   * @minimum 1
   * @maximum 20
   */
  max_stores?: number;
}

/** Home Depot stores near a ZIP code or address. */
export interface HomeDepotStoresRequest {
  /** A US ZIP code or an address, e.g. '10001' or 'Atlanta, GA'. */
  place: string;
  /**
   * Search radius in miles.
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  radius?: number;
  /**
   * Stores to return, nearest first.
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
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
   * `hostelworld.com/pwa/hosteldetails.php/88047/...`.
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
 * Hostelworld guest reviews with category sub-ratings and property replies. Ratings are on
 * Hostelworld's 0-10 scale.
 */
export interface HostelworldReviewsRequest {
  /**
   * Numeric Hostelworld property id (e.g. `282310`) or full Hostelworld property URL (e.g.
   * `https://www.hostelworld.com/hostels/p/282310/mad-monkey-nacpan-beach/`).
   */
  property_id: string;
  /**
   * Page, from 1.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /**
   * Reviews per page.
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
  /**
   * Hostelworld's own sort options.
   *
   * @default "recent"
   */
  sort?: 'recent' | 'oldest' | 'rating_high' | 'rating_low' | (string & {});
  /** Optional ISO language filter (e.g. `en`, `es`, `de`). Omit to return reviews in all languages. */
  language?: string | null;
}

/** Find a source's own hotel id by hotel name, with its own search box. */
export interface HotelNameLookupRequest {
  /**
   * Hotel name as a guest would type it. Japanese and Korean sites list most hotels under their
   * local-language name only.
   */
  name: string;
  /** City or area, used to rank candidates. */
  city?: string;
  /**
   * Most candidates returned.
   *
   * @default 5
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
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
   * Any value 1-8 works.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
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
 * Per-date lookup, not a sweep.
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
   * Any value 1-8 works.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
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

/** Search open-source AI datasets on Hugging Face Hub. */
export interface HuggingFaceDatasetsRequest {
  /** Dataset search keyword (e.g. `fineweb`, `gsm8k`, `code`, `medical`). */
  query?: string | null;
  /** Organization or user namespace (e.g. `HuggingFaceFW`, `allenai`). */
  author?: string | null;
  /**
   * Sort metric: `downloads`, `likes`, `lastModified`, or `trendingScore`.
   *
   * @default "downloads"
   */
  sort?: string;
  /**
   * Maximum datasets to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search AI models on Hugging Face Hub. */
export interface HuggingFaceModelsRequest {
  /** Search keyword or model family (e.g. `llama`, `qwen`, `whisper`, `flux`). */
  query?: string | null;
  /** Task pipeline filter (e.g. `text-generation`, `feature-extraction`, `text-to-image`). */
  pipeline_tag?: string | null;
  /** Organization or user namespace (e.g. `meta-llama`, `Qwen`, `openai`). */
  author?: string | null;
  /**
   * Sort metric: `downloads`, `likes`, `lastModified`, or `trendingScore`.
   *
   * @default "downloads"
   */
  sort?: string;
  /**
   * Maximum models to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Per-merchant offers for one Idealo product. */
export interface IdealoOffersRequest {
  /**
   * Idealo country site. Prices are in that site's currency: EUR on idealo.de/.at/.fr/.it/.es, GBP
   * on idealo.co.uk.
   *
   * @default "idealo.de"
   */
  domain?: 'idealo.at' | 'idealo.co.uk' | 'idealo.de' | 'idealo.es' | 'idealo.fr' | 'idealo.it' | (string & {});
  /** Idealo's numeric product id: `product_id` of a result from `POST /v1/retail/idealo/search`. */
  product_id: string;
}

/** One page of Idealo price-comparison results. */
export interface IdealoSearchRequest {
  /**
   * Idealo country site. Prices are in that site's currency: EUR on idealo.de/.at/.fr/.it/.es, GBP
   * on idealo.co.uk.
   *
   * @default "idealo.de"
   */
  domain?: 'idealo.at' | 'idealo.co.uk' | 'idealo.de' | 'idealo.es' | 'idealo.fr' | 'idealo.it' | (string & {});
  /** Search terms, as typed into Idealo's search box. */
  q: string;
}

/**
 * Ikyu (一休.com): every room and plan for one stay.
 *
 * Prices are JPY for one room and every guest over the whole stay, with consumption tax included
 * and the booking's own points used at once, as the site shows them (`total_without_points` is the
 * same stay without). Local accommodation and bathing taxes are paid at the hotel and are never
 * included.
 */
export interface IkyuRequest {
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 14
   */
  nights?: number;
  /**
   * Adults in the one room quoted. Totals are for all of them.
   *
   * @default 2
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /** Ikyu hotel number (eight digits, `00000065`), or a hotel URL such as `www.ikyu.com/00000065/`. */
  hotel_no: string;
}

/** US import totals and top trading companies for one HS code. */
export interface ImportYetiHsCodeRequest {
  /**
   * HS code: 2 digits (chapter), 4 (heading) or 6 (subheading). Dots and spaces are allowed, e.g.
   * 8473.30.
   */
  code: string;
}

/** One company's or supplier's trade profile. */
export interface ImportYetiProfileRequest {
  /**
   * An ImportYeti company or supplier link, e.g. https://www.importyeti.com/company/apple (the url
   * a search result carries). Give this or type + slug.
   */
  url?: string | null;
  /** company (a US importer) or supplier (a foreign shipper). Needed with slug. */
  type?: 'company' | 'supplier' | (string & {}) | null;
  /** The profile's slug, as in a search result's slug field (e.g. hon-hai-precision-industrial). */
  slug?: string | null;
  /**
   * Also return monthly shipments, weight and TEU since the first recorded shipment.
   *
   * @default false
   */
  include_time_series?: boolean;
}

/** Companies and suppliers in US import records, by name or address. */
export interface ImportYetiSearchRequest {
  /**
   * Company or supplier name, or part of an address when search_by is address. Only the first 50
   * characters are matched.
   */
  q: string;
  /**
   * Match q against names (default) or against registered addresses.
   *
   * @default "name"
   */
  search_by?: 'name' | 'address' | (string & {});
  /**
   * Keep only companies (US importers, consignees) or only suppliers (foreign shippers). Both when
   * omitted.
   */
  type?: 'company' | 'supplier' | (string & {}) | null;
  /**
   * Results page, 10 per page (1-14).
   *
   * @default 1
   * @minimum 1
   * @maximum 14
   */
  page?: number;
}

/**
 * Indeed job search.
 *
 * One page (~45) of job records. Sponsored rows come labelled in `sponsored`, not dropped.
 * Indeed's job links are its own redirects (`/rc/clk?jk=…`).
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

/** Comments on one public post. */
export interface InstagramCommentsRequest {
  /** A post shortcode or post URL. */
  post: string;
}

/** Popular media for one hashtag. */
export interface InstagramHashtagRequest {
  /** A hashtag (`space` or `#space`) or tag URL. */
  tag: string;
  /** Optional cap on posts returned from this page (1-50). */
  limit?: number | null;
}

/** Media filed under one location. */
export interface InstagramLocationRequest {
  /** A numeric location id or location URL. */
  location: string;
}

/** One public post by shortcode or link. */
export interface InstagramPostRequest {
  /** A post or reel shortcode, or its link (instagram.com/p/<code>/, /reel/<code>/). */
  post: string;
}

/** One grid page (~12 posts) of a public profile. */
export interface InstagramPostsRequest {
  /** An Instagram username or profile URL. */
  username: string;
}

/** One public Instagram profile by username or profile URL. */
export interface InstagramProfileRequest {
  /** An Instagram username (`@nasa`), username or profile URL. */
  username: string;
}

/**
 * Jalan (じゃらんnet): every plan and room for one stay.
 *
 * Prices are JPY for one room and every adult over the whole stay, with consumption tax and
 * service charge included. Local accommodation and bathing taxes are paid at the hotel and are
 * never included.
 */
export interface JalanRequest {
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 14
   */
  nights?: number;
  /**
   * Adults in the one room quoted. Totals are for all of them.
   *
   * @default 2
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /**
   * Jalan hotel number (six digits, `yad389255` or `389255`), or a hotel URL such as
   * `jalan.net/yad389255/`.
   */
  hotel_no: string;
}

/** Search remote job listings on Jobicy. */
export interface JobicyJobsRequest {
  /** Skill or role keyword tag (e.g. `python`, `react`, `devops`, `marketing`). */
  tag?: string | null;
  /** Region slug (e.g. `usa`, `europe`, `uk`, `canada`, `apac`, `latam`, `anywhere`). */
  geo?: string | null;
  /** Industry slug (e.g. `dev`, `engineering`, `data-science`, `design`, `marketing`, `finance`). */
  industry?: string | null;
  /**
   * Maximum remote jobs to return (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

export interface KarrotSearchRequest {
  /** Search keywords. */
  query: string;
  /**
   * Karrot region segment, e.g. ca or uk.
   *
   * @default "ca"
   */
  region?: string;
  /**
   * Maximum listings (one search page).
   *
   * @default 60
   * @minimum 1
   * @maximum 60
   */
  limit?: number;
}

/** Generate question, comparison, and commercial-intent keyword ideas via Google Autocomplete. */
export interface KeywordsQuestionsRequest {
  /** Seed topic or product. */
  query: string;
  /**
   * 2-letter country code.
   *
   * @default "us"
   */
  gl?: string;
  /**
   * Language code.
   *
   * @default "en"
   */
  hl?: string;
}

/** Fetch multi-engine keyword autocomplete suggestions (Google, YouTube, Amazon, Bing, DuckDuckGo). */
export interface KeywordsSuggestRequest {
  /** Seed keyword or phrase. */
  query: string;
  /**
   * Autocomplete engine (`google`, `youtube`, `amazon`, `bing`, `duckduckgo`, or `all`).
   *
   * @default "google"
   */
  source?: 'google' | 'youtube' | 'amazon' | 'bing' | 'duckduckgo' | 'all' | (string & {});
  /**
   * 2-letter country code.
   *
   * @default "us"
   */
  gl?: string;
  /**
   * Language code.
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Expand with A-Z suffixes for 80-150+ long-tail keyword ideas.
   *
   * @default false
   */
  expand?: boolean;
  /**
   * Maximum unique keywords to return (1-300).
   *
   * @default 100
   * @minimum 1
   * @maximum 300
   */
  limit?: number;
}

/** Read a public Kick.com creator channel profile, socials, and live stream status. */
export interface KickChannelRequest {
  /** Kick.com channel slug (e.g. 'xqc') or full kick.com URL. */
  slug: string;
}

/** Read top or recent clips for one Kick.com channel. */
export interface KickClipsRequest {
  /** Kick.com channel slug (e.g. 'xqc') or full kick.com URL. */
  slug: string;
  /**
   * Sort clips by views or date.
   *
   * @default "view"
   */
  sort?: 'view' | 'date' | (string & {});
  /**
   * Time window for top clips.
   *
   * @default "all"
   */
  time_range?: 'day' | 'week' | 'month' | 'all' | (string & {});
  /**
   * Maximum clips to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** List top live Kick.com streams sorted by live viewer count. */
export interface KickLivestreamsRequest {
  /**
   * 2-letter ISO language code (e.g. 'en', 'es', 'fr').
   *
   * @default "en"
   */
  language?: string;
  /** Optional Kick category slug filter (e.g. 'just-chatting'). */
  category?: string | null;
  /**
   * 1-based page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Livestreams per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Search Kickstarter crowdfunding projects with funding totals, goals, and backer counts. */
export interface KickstarterSearchRequest {
  /** Optional keyword search (e.g. 'smartwatch', 'coffee', '3d printer'). */
  query?: string | null;
  /**
   * Sort order: 'magic', 'popularity', 'newest', 'end_date', 'most_funded', or 'most_backed'.
   *
   * @default "magic"
   */
  sort?: string;
  /** Optional campaign state: 'live' or 'successful'. */
  state?: string | null;
  /** Optional Kickstarter numeric category ID. */
  category_id?: number | null;
  /**
   * Result page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Maximum campaigns to return per page (1-50).
   *
   * @default 12
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

export interface KijijiSearchRequest {
  /** A www.kijiji.ca search URL. */
  url: string;
  /**
   * Maximum listings to return.
   *
   * @default 40
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search Germany's #1 classifieds marketplace (Kleinanzeigen.de). */
export interface KleinanzeigenSearchRequest {
  /** Search keyword in German or English (e.g. `iphone`, `fahrrad`, `bmw`, `wohnung`). */
  query: string;
  /** Optional minimum price in EUR. */
  min_price?: number | null;
  /** Optional maximum price in EUR. */
  max_price?: number | null;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Ads per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Klook tours and activities by keyword, city name, or city_id. */
export interface KlookActivitiesRequest {
  /** Free-text keyword such as 'shibuya', 'tokyo', or 'disneyland'. */
  query?: string | null;
  /** City name ('Tokyo', 'Singapore'), Klook city URL, or numeric city id. */
  city?: string | null;
  /** Numeric Klook city_id from /v1/klook/locations (e.g. 28 for Tokyo). */
  city_id?: number | null;
  /**
   * Result page (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Activities per page (1-50).
   *
   * @default 24
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
  /**
   * ISO currency for prices: USD, EUR, JPY, SGD ...
   *
   * @default "USD"
   */
  currency?: string;
}

/** Resolve a city or destination name to Klook city IDs. */
export interface KlookLocationsRequest {
  /** City or destination name to resolve. */
  query: string;
}

/**
 * lastminute.com: one hotel's headline price for one stay.
 *
 * The stay for one room as lastminute.com's deal card shows it, in GBP. No room list and no
 * itemised tax.
 */
export interface LastminuteRequest {
  /** lastminute.com hotel id, or its page URL (`.../one-aldwych_hid-134218`). */
  hotel: string;
  /** The hotel's city code (`TOR-5370` is London). Omit it and it is read from the hotel's page. */
  destination?: string | null;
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
   * Adults in the one room quoted.
   *
   * @default 2
   * @minimum 1
   * @maximum 6
   */
  adults?: number;
}

/** Read full Letterboxd film metadata, ratings, cast, and IMDb/TMDB links. */
export interface LetterboxdFilmRequest {
  /** Letterboxd film slug (e.g. 'dune-part-two') or full letterboxd.com/film/... URL. */
  slug: string;
}

/** Search Letterboxd films by title keyword. */
export interface LetterboxdSearchRequest {
  /** Movie title keyword to search. */
  query: string;
  /**
   * 1-based page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Films per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Read full LinkedIn Ad Library creative and advertiser record by ad ID. */
export interface LinkedInAdsDetailRequest {
  /** Numeric LinkedIn Ad Library ID (e.g. '1650556243') or detail URL. */
  ad_id: string;
}

/** Search public LinkedIn Ad Library creatives by keyword, advertiser, and country. */
export interface LinkedInAdsSearchRequest {
  /** Keyword matched across LinkedIn ad copy. */
  keyword?: string | null;
  /** Optional advertiser or company name filter. */
  advertiser?: string | null;
  /** Optional 2-letter ISO country code (e.g. 'US', 'GB', 'DE'). */
  country?: string | null;
  /**
   * Maximum ads to return (1-50).
   *
   * @default 24
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** One LinkedIn company page, by page link or handle; exactly one. */
export interface LinkedInCompanyRequest {
  /**
   * The company page link: `linkedin.com/company/<handle>` (`/school/` and `/showcase/` pages work
   * too).
   */
  linkedin_url?: string | null;
  /** The `<handle>` part of `linkedin.com/company/<handle>`. */
  handle?: string | null;
}

/**
 * Find public LinkedIn employee profiles for a company.
 *
 * Supply at least one of `company_name`, `domain`, or `linkedin_url`, and optionally narrow by
 * `title`, `location`, `limit`, and `page`.
 */
export interface LinkedInEmployeesRequest {
  /**
   * Company name to search employees for (e.g. `Stripe`). At least one of `company_name`,
   * `domain`, or `linkedin_url` is required.
   */
  company_name?: string | null;
  /** Company domain (e.g. `stripe.com`). Used to match employees when `company_name` is omitted. */
  domain?: string | null;
  /** Canonical HTTPS LinkedIn company page link (`https://www.linkedin.com/company/<slug>`). */
  linkedin_url?: string | null;
  /** Optional job title or role filter (e.g. `Software Engineer`, `Product Manager`). */
  title?: string | null;
  /** Optional city, state, or country filter (e.g. `San Francisco`, `Toronto`). */
  location?: string | null;
  /**
   * Maximum number of employees to return per page (1-50, default 10).
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * 1-based results page (1-20, default 1).
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
}

/**
 * One LinkedIn posting's detail.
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
 * LinkedIn job search (the public, signed-out job search).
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

/** One public LinkedIn post, by post or feed-update URL. */
export interface LinkedInPostRequest {
  /**
   * Public LinkedIn post URL (`https://www.linkedin.com/posts/...` or
   * `https://www.linkedin.com/feed/update/urn:li:activity:...`).
   */
  url: string;
}

/** One LinkedIn member profile, by profile link or handle; exactly one. */
export interface LinkedInProfileRequest {
  /** The profile link: `linkedin.com/in/<handle>`. */
  linkedin_url?: string | null;
  /** The `<handle>` part of `linkedin.com/in/<handle>`. */
  handle?: string | null;
}

/** Read a public Linktree creator profile, links, social accounts, and emails. */
export interface LinktreeProfileRequest {
  /** Linktree handle (e.g. 'mrbeast', '@mrbeast') or full https://linktr.ee/<handle> URL. */
  username: string;
}

/**
 * One page (20) of Live Nation AU, NZ or UK events.
 *
 * Returns name, link, local and UTC date, IANA timezone, venue (id, name, address, city, country),
 * genres, lineup, doors/curfew and ticket status. US Live Nation events are Ticketmaster inventory
 * (/v1/ticketmaster/search).
 */
export interface LiveNationSearchRequest {
  /** Site code: au, nz, uk */
  site: string;
  /** City name (optional), e.g. 'Sydney' */
  city?: string | null;
  /** Events on or after this date, YYYY-MM-DD (optional) */
  date?: string | null;
  /**
   * Page number (20 events per page)
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
}

/**
 * Search Luma tech meetups and community events.
 *
 * Returns events with dates, location, hosts and guest/interested counts. Provide either city or
 * both latitude/longitude.
 */
export interface LumaSearchRequest {
  /** City name or place */
  city?: string | null;
  /** Latitude for location search */
  latitude?: number | null;
  /** Longitude for location search */
  longitude?: number | null;
  /** Event category filter */
  category?: string | null;
  /** ISO date for events after this date */
  after?: string | null;
  /** Cursor for pagination */
  pagination_cursor?: string | null;
  /**
   * Results per page
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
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
 * Google Maps business leads with MX-checked emails.
 *
 * Searches Google Maps for each term in `location`, visits each business's own website (home,
 * contact and about pages) and harvests its emails and social links. `email_status` is an MX check
 * only — the domain accepts mail — never mailbox proof.
 */
export interface MapsLeadsRequest {
  /** Business types to search (one Maps search each). */
  search_terms: string[];
  /** City or area to search in. */
  location: string;
  /**
   * Places enriched per search term.
   *
   * @default 10
   * @minimum 1
   * @maximum 20
   */
  max_results?: number;
  /**
   * MX-check every harvested email domain (tags each address valid / risky-role / invalid). Off,
   * or a DNS lookup that failed: `unverified`.
   *
   * @default true
   */
  verify_emails?: boolean;
  /**
   * Return only businesses with at least one harvested email.
   *
   * @default true
   */
  only_with_email?: boolean;
  /**
   * Cap on addresses harvested per business site.
   *
   * @default 5
   * @minimum 1
   * @maximum 20
   */
  max_emails_per_site?: number;
}

/** Fetch high-resolution Google Maps place, Street View, and user review photos. */
export interface MapsPhotosRequest {
  /**
   * Place search query (e.g. `Joe's Pizza Greenwich Village New York`). Optional when
   * `place_token` and `name` are supplied.
   */
  query?: string | null;
  /** Optional Google Maps `0x...:0x...` place token from `/v1/maps/search`. */
  place_token?: string | null;
  /** Place name paired with `place_token` from `/v1/maps/search`. */
  name?: string | null;
  /**
   * 2-letter country code (default `us`).
   *
   * @default "us"
   */
  gl?: string;
  /**
   * Language code (default `en`).
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Maximum photos to return (1-100, default 30).
   *
   * @default 30
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch Google Maps place reviews and 1-5 star rating histogram. */
export interface MapsReviewsRequest {
  /**
   * Place search query (e.g. `Joe's Pizza Greenwich Village New York`). Optional when
   * `place_token` and `name` are supplied.
   */
  query?: string | null;
  /** Optional Google Maps `0x...:0x...` place token from `/v1/maps/search`. */
  place_token?: string | null;
  /** Place name paired with `place_token` from `/v1/maps/search`. */
  name?: string | null;
  /**
   * 2-letter country code (default `us`).
   *
   * @default "us"
   */
  gl?: string;
  /**
   * Language code (default `en`).
   *
   * @default "en"
   */
  hl?: string;
  /**
   * Maximum reviews to return (1-50, default 20).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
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

/** Live vessels in the map tile holding one point. */
export interface MaritimeVesselsRequest {
  /**
   * Latitude of the point to look up.
   *
   * @minimum -90
   * @maximum 90
   */
  lat: number;
  /**
   * Longitude of the point to look up.
   *
   * @minimum -180
   * @maximum 180
   */
  lon: number;
  /**
   * Map zoom (1-20). One tile at this zoom answers; lower zooms cover more sea.
   *
   * @default 12
   * @minimum 1
   * @maximum 20
   */
  zoom?: number;
}

/** Search public Meetup community events by keyword, location, and format. */
export interface MeetupSearchRequest {
  /** Event topic or keyword (e.g. 'python', 'startup', 'hiking'). */
  query: string;
  /** Optional city or location string (e.g. 'us--ny--New York', 'London, GB'). */
  location?: string | null;
  /** Optional format filter: 'online' or 'inPerson'. */
  event_type?: 'online' | 'inPerson' | (string & {}) | null;
  /**
   * Maximum events to return (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Search Middle East & Gulf jobs on Naukrigulf. */
export interface NaukriGulfJobsRequest {
  /** Job role or skill keywords (e.g. `python`, `finance manager`, `civil engineer`). */
  keywords?: string | null;
  /** Gulf city or country (e.g. `dubai`, `riyadh`, `abu dhabi`, `doha`, `uae`, `saudi arabia`). */
  location?: string | null;
  /** Optional years of experience filter (0-40). */
  experience?: number | null;
  /**
   * Zero-based pagination offset.
   *
   * @default 0
   * @minimum 0
   * @maximum 20000
   */
  offset?: number;
  /**
   * Jobs per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/**
 * One Naukri posting in full.
 *
 * Name the job by `job_id` (from `POST /v1/naukri/jobs`) or paste its naukri.com link
 * (`naukri.com/job-listings-…-<id>`); exactly one of the two.
 */
export interface NaukriJobRequest {
  /** Naukri's numeric job id (`job_id` in a search row). */
  job_id?: string | null;
  /** A naukri.com job link instead of `job_id`. */
  url?: string | null;
}

/**
 * Naukri.com job search.
 *
 * One page of up to 20 jobs for `keywords`, a `location`, or both, as the naukri.com search box
 * takes them. `experience` keeps jobs whose experience range includes that many years;
 * `freshness_days` keeps jobs posted within the last 1, 3, 7, 15 or 30 days; `work_mode` keeps
 * office, remote or hybrid jobs. Naukri serves up to 150 pages (3,000 jobs) per search.
 */
export interface NaukriJobsRequest {
  /** Skills, designations or companies, as typed into Naukri's search box. */
  keywords?: string | null;
  /** City or area, e.g. `bangalore`, `pune`, `delhi ncr`; several cities comma-separated. */
  location?: string | null;
  /** Years of experience: only jobs whose range includes it (Naukri's experience filter). */
  experience?: number | null;
  /** Only jobs posted within the last N days. */
  freshness_days?: 1 | 3 | 7 | 15 | 30 | number | null;
  /** Only office, remote or hybrid jobs. */
  work_mode?: 'office' | 'remote' | 'hybrid' | (string & {}) | null;
  /**
   * Result page, 20 jobs each. A page past the last match is an empty page and is not charged.
   *
   * @default 1
   * @minimum 1
   * @maximum 150
   */
  page?: number;
}

/** Search Naver Blog posts by keyword. */
export interface NaverBlogRequest {
  /** Blog search keyword (Korean or English). */
  query: string;
  /**
   * 1-based results page (1-20, default 1).
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
  /**
   * Maximum blog posts to return (1-30, default 15).
   *
   * @default 15
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Search Naver News articles by keyword and sort order. */
export interface NaverNewsRequest {
  /** News search keyword (Korean or English). */
  query: string;
  /**
   * Article sort order: `relevance` (default), `latest`, or `oldest`.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'latest' | 'oldest' | (string & {});
  /**
   * 1-based results page (1-20, default 1).
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
  /**
   * Maximum news articles to return (1-30, default 15).
   *
   * @default 15
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Search Naver South Korea organic web results. */
export interface NaverSearchRequest {
  /** Search query (Korean or English, e.g. `서울 호텔`, `python tutorial`). */
  query: string;
  /**
   * 1-based results page (1-20, default 1).
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
  /**
   * Maximum organic results to return (1-30, default 15).
   *
   * @default 15
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Fetch NHTSA consumer defect complaints by vehicle make, model, and year. */
export interface NhtsaComplaintsRequest {
  /** Vehicle make (e.g. 'Tesla', 'Toyota', 'Ford'). */
  make: string;
  /** Vehicle model (e.g. 'Model 3', 'Camry', 'F-150'). */
  model: string;
  /**
   * 4-digit model year (e.g. 2023).
   *
   * @minimum 1950
   * @maximum 2030
   */
  model_year: number;
  /**
   * Maximum complaints to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch US DOT NHTSA safety recalls by vehicle make, model, and year. */
export interface NhtsaRecallsRequest {
  /** Vehicle make (e.g. 'Tesla', 'Toyota', 'Ford'). */
  make: string;
  /** Vehicle model (e.g. 'Model 3', 'Camry', 'F-150'). */
  model: string;
  /**
   * 4-digit model year (e.g. 2023).
   *
   * @minimum 1950
   * @maximum 2030
   */
  model_year: number;
  /**
   * Maximum recalls to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Decode a 11-17 character Vehicle Identification Number (VIN) with US DOT NHTSA data. */
export interface NhtsaVinRequest {
  /** 11-17 character VIN (letters/digits, no I/O/Q). */
  vin: string;
  /** Optional model year hint for partial VINs. */
  model_year?: number | null;
}

/** Reverse-geocode latitude and longitude coordinates into a structured OpenStreetMap address. */
export interface NominatimReverseRequest {
  /**
   * Latitude in decimal degrees (-90 to 90).
   *
   * @minimum -90
   * @maximum 90
   */
  latitude: number;
  /**
   * Longitude in decimal degrees (-180 to 180).
   *
   * @minimum -180
   * @maximum 180
   */
  longitude: number;
  /**
   * Address granularity zoom level (3=country, 10=city, 18=building).
   *
   * @default 18
   * @minimum 0
   * @maximum 18
   */
  zoom?: number;
  /**
   * Preferred response language.
   *
   * @default "en"
   */
  language?: string;
}

/** Forward-geocode an address, landmark, or place name via OpenStreetMap Nominatim. */
export interface NominatimSearchRequest {
  /** Free-form address, landmark, or city name (e.g. 'Eiffel Tower', '1600 Amphitheatre Pkwy'). */
  query: string;
  /** Optional comma-separated 2-letter ISO country codes (e.g. 'us,ca', 'fr'). */
  country_codes?: string | null;
  /**
   * Preferred response language.
   *
   * @default "en"
   */
  language?: string;
  /**
   * Maximum places to return (1-40).
   *
   * @default 10
   * @minimum 1
   * @maximum 40
   */
  limit?: number;
}

/**
 * Search European companies across Germany, France, Austria, Switzerland, Belgium, UK and more on
 * North Data.
 */
export interface NorthDataSearchRequest {
  /**
   * Company name, city, or register number to search on North Data (e.g. 'SAP', 'Siemens', 'HRB
   * 719915').
   */
  query: string;
  /**
   * Maximum company matches to return (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Read full Norwegian BRREG company profile by 9-digit organization number or URL. */
export interface NorwayBrregCompanyRequest {
  /** 9-digit Norwegian organisasjonsnummer (e.g. '923609016') or brreg.no URL. */
  org_number: string;
}

/** Read CEO, board members, and auditors for a Norwegian company. */
export interface NorwayBrregRolesRequest {
  /** 9-digit Norwegian organisasjonsnummer (e.g. '923609016') or brreg.no URL. */
  org_number: string;
}

/** Search Norwegian companies in Brønnøysundregistrene (Enhetsregisteret). */
export interface NorwayBrregSearchRequest {
  /** Company or organization name. */
  query: string;
  /** Optional Norwegian organization form code (e.g. 'AS', 'ASA', 'ENK', 'NUF'). */
  org_form?: string | null;
  /** Optional 4-digit Norwegian municipality code (e.g. '0301' for Oslo). */
  municipality?: string | null;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Companies per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Look up a single US healthcare provider or organization by 10-digit NPI. */
export interface NpiProviderRequest {
  /** 10-digit US National Provider Identifier (NPI). */
  npi: string;
}

/** Search US physicians, clinicians, and healthcare organizations in the CMS NPI Registry. */
export interface NpiSearchRequest {
  /** Individual clinician first name (supports trailing wildcard '*'). */
  first_name?: string | null;
  /** Individual clinician last name (supports trailing wildcard '*'). */
  last_name?: string | null;
  /** Healthcare organization or clinic name. */
  organization_name?: string | null;
  /** Medical specialty or taxonomy (e.g. 'Cardiology', 'Dentist', 'Dermatology'). */
  taxonomy_description?: string | null;
  /** Practice city (e.g. 'Boston', 'Austin'). */
  city?: string | null;
  /** 2-letter US state code (e.g. 'MA', 'CA', 'NY'). */
  state?: string | null;
  /** 5-digit ZIP code or prefix (e.g. '02115'). */
  postal_code?: string | null;
  /** 'NPI-1' for individual clinicians or 'NPI-2' for healthcare organizations. */
  enumeration_type?: 'NPI-1' | 'NPI-2' | (string & {}) | null;
  /**
   * Providers per page (1-200).
   *
   * @default 20
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /**
   * Offset for pagination (0-1000).
   *
   * @default 0
   * @minimum 0
   * @maximum 1000
   */
  skip?: number;
}

/** Read npm package metadata, dependencies, maintainers, and last-month downloads. */
export interface NpmPackageRequest {
  /** npm package name (e.g. 'express', '@types/node') or npmjs.com URL. */
  package: string;
}

/** Search npm Registry packages by keyword, author, or scope. */
export interface NpmSearchRequest {
  /** Search keyword, package name, or scope (e.g. 'express', 'react', '@types'). */
  query: string;
  /**
   * Packages per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Result offset for pagination (0-5000).
   *
   * @default 0
   * @minimum 0
   * @maximum 5000
   */
  offset?: number;
}

/** Search .NET / C# packages on the NuGet gallery. */
export interface NuGetSearchRequest {
  /** Package ID or keyword (e.g. 'Newtonsoft.Json', 'Serilog', 'Dapper'). */
  query: string;
  /**
   * Include prerelease versions in results.
   *
   * @default false
   */
  prerelease?: boolean;
  /**
   * Zero-based result offset for pagination (0-5000).
   *
   * @default 0
   * @minimum 0
   * @maximum 5000
   */
  skip?: number;
  /**
   * Packages per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read full details for a single CVE by ID or URL. */
export interface NvdCveRequest {
  /** CVE identifier (e.g. 'CVE-2024-3094') or nvd.nist.gov URL. */
  cve_id: string;
}

/** Search NIST NVD CVE 2.0 vulnerabilities. */
export interface NvdSearchRequest {
  /** Keyword search across CVE descriptions (e.g. 'openssl', 'kubernetes'). */
  query?: string | null;
  /** Optional CVSS v3 severity filter. */
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | (string & {}) | null;
  /** Optional CWE weakness ID (e.g. 'CWE-79', 'CWE-89'). */
  cwe_id?: string | null;
  /** Optional CPE 2.3 product string. */
  cpe_name?: string | null;
  /**
   * When true, return only CVEs listed in CISA's Known Exploited Vulnerabilities catalog.
   *
   * @default false
   */
  has_kev?: boolean;
  /**
   * CVEs per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * 0-based offset for pagination (0-10000).
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  start_index?: number;
}

/** Fetch official NOAA / National Weather Service 7-day forecast for a US coordinate. */
export interface NwsForecastRequest {
  /**
   * US latitude in decimal degrees.
   *
   * @minimum 18
   * @maximum 72
   */
  latitude: number;
  /**
   * US longitude in decimal degrees.
   *
   * @minimum -180
   * @maximum -64
   */
  longitude: number;
}

/** Compare odds for one game, or for one question, across sites. */
export interface OddsCompareRequest {
  /**
   * Question mode: words of a prediction-market question, for example 'Fed decision December' or
   * '2028 Republican nominee'. Compares Polymarket, Kalshi, PredictIt and Smarkets. Leave out
   * sport and teams.
   */
  query?: string | null;
  /**
   * Game mode: the league. Compares the game's moneyline on Polymarket, Kalshi, Pinnacle and
   * FanDuel. Needs teams.
   */
  sport?: 'nba' | 'nfl' | 'nhl' | 'mlb' | 'ncaab' | 'ncaaf' | (string & {}) | null;
  /**
   * Game mode: one or two teams, as a nickname ('Lakers'), a full name ('Los Angeles Lakers') or,
   * for college, the school ('Duke').
   */
  teams?: string[] | null;
  /** Game mode: the game's US date (YYYY-MM-DD). Without it, the next game between the teams. */
  date?: string | null;
  /**
   * Optional subset of sites. Game mode takes polymarket, kalshi, pinnacle and fanduel; question
   * mode takes polymarket, kalshi, predictit and smarkets. Default: all four of the mode.
   */
  sites?: Array<'polymarket' | 'kalshi' | 'pinnacle' | 'fanduel' | 'predictit' | 'smarkets' | (string & {})> | null;
  /**
   * Question mode: markets per site (1-10).
   *
   * @default 3
   * @minimum 1
   * @maximum 10
   */
  limit?: number;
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
   * Market/country, e.g. `US`, `MX`, `AU`, `GB`. Sets `gl` and the default tax basis. Null when
   * omitted.
   */
  market?: Market52 | (string & {}) | null;
  /**
   * ISO currency for the returned prices. It is part of the request, so it does not depend on
   * where the request is served from.
   */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Occupancy. Any value 1-8 works. Children are not supported by the calendar.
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
   * Fetch this many device profiles and merge. Each one is an extra page fetch; 2 is the sensible
   * maximum.
   *
   * @default 1
   * @minimum 1
   * @maximum 3
   */
  coverage?: number;
  /**
   * Sources to insist on; retries a thin answer. Defaults to official + Booking + Hotels.com +
   * Expedia + Agoda. Pass [] to disable.
   */
  require_sources?: string[] | null;
  /**
   * Fetch again (up to 3 extra pages) until an offer carries per-room detail. Google omits room
   * detail from about half of its pages at random; `carried_room_detail` says which you got. A
   * truthy value costs 14 credits instead of 10. A failed call is free either way.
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
   * Any value 1-8 works.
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
   * Children besides `adults`, ages in `children_ages`; 422 if the hotel cannot price children.
   *
   * @default 0
   * @minimum 0
   * @maximum 6
   */
  children?: number;
  /** One age (0-17) per child. */
  children_ages?: number[];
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
  /**
   * Promotional or voucher code for special rates, where the hotel's booking engine takes one. A
   * code in the booking link you send is used too; this field wins when both are given. Letters,
   * digits, `_` and `-` only (anything else is a 422). Rates a code unlocks come back with
   * `access_type: "promo"` and never replace `cheapest_rate`. Without a code you get public rates
   * only.
   */
  promo_code?: string | null;
}

/** One page (up to 30) of OnTheMarket listings, for sale or to rent. */
export interface OnTheMarketSearchRequest {
  /**
   * sale or rent.
   *
   * @default "sale"
   */
  mode?: string;
  /** Minimum price (GBP; per month for rent). */
  min_price?: number | null;
  /** Maximum price (GBP; per month for rent). */
  max_price?: number | null;
  /** Minimum bedrooms. */
  min_bedrooms?: number | null;
  /**
   * Place name, turned into OnTheMarket's slug (St Albans -> st-albans). Ignored when place is
   * supplied.
   */
  location?: string | null;
  /** OnTheMarket place slug from its URLs, e.g. st-albans. */
  place?: string | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** One OpenAlex researcher profile with h-index, citation history, and top papers. */
export interface OpenAlexAuthorRequest {
  /** OpenAlex author ID (e.g. 'A5108093963'). */
  author_id?: string | null;
  /** ORCID identifier (e.g. '0000-0002-9322-3515'). */
  orcid?: string | null;
  /** An openalex.org/A... or orcid.org/... URL. */
  url?: string | null;
  /**
   * Include the author's top works alongside their profile.
   *
   * @default true
   */
  include_works?: boolean;
  /**
   * Number of top works to include (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  works_limit?: number;
  /**
   * Sort order for included works: cited_by_count or publication_date.
   *
   * @default "cited_by_count"
   */
  works_sort?: 'cited_by_count' | 'publication_date' | (string & {});
}

/** Search 100M+ researchers and academics on OpenAlex. */
export interface OpenAlexAuthorsRequest {
  /** Researcher name to search. */
  query: string;
  /**
   * Sort order: relevance, cited_by_count, or works_count.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'cited_by_count' | 'works_count' | (string & {});
  /**
   * Result page (1-200).
   *
   * @default 1
   * @minimum 1
   * @maximum 200
   */
  page?: number;
  /**
   * Authors per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
}

/** One OpenAlex academic paper in full by work_id, doi, or url. */
export interface OpenAlexWorkRequest {
  /** OpenAlex work ID (e.g. 'W2626778328') or 'pmid:<num>'. */
  work_id?: string | null;
  /** DOI string (e.g. '10.48550/arXiv.1706.03762'). */
  doi?: string | null;
  /** An openalex.org/W... or doi.org/... URL. */
  url?: string | null;
}

/** Search OpenAlex academic papers, preprints, and citation graphs. */
export interface OpenAlexWorksRequest {
  /** Search keywords across titles, abstracts, and full text. */
  query?: string | null;
  /** OpenAlex work ID (e.g. 'W2626778328') to list papers citing it. */
  cites?: string | null;
  /** OpenAlex author ID (e.g. 'A5108093963') to list their works. */
  author_id?: string | null;
  /** Earliest publication year. */
  year_from?: number | null;
  /** Latest publication year. */
  year_to?: number | null;
  /** Filter to open-access papers only when true. */
  open_access?: boolean | null;
  /** Optional work type filter: article, preprint, book, dataset, review. */
  work_type?: string | null;
  /**
   * Sort order: relevance, cited_by_count, or publication_date.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'cited_by_count' | 'publication_date' | (string & {});
  /**
   * Result page (1-200).
   *
   * @default 1
   * @minimum 1
   * @maximum 200
   */
  page?: number;
  /**
   * Works per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
}

/** Look up a single packaged food product by EAN/UPC barcode. */
export interface OpenFoodFactsProductRequest {
  /** EAN-13, EAN-8, or UPC barcode digits (e.g. `3017620422003`). */
  barcode: string;
}

/** Search packaged food and beverage products on Open Food Facts. */
export interface OpenFoodFactsSearchRequest {
  /** Product keyword search (e.g. `nutella`, `oat milk`, `protein bar`). */
  query?: string | null;
  /** Optional category tag filter (e.g. `chocolates`, `beverages`, `cereals`). */
  category?: string | null;
  /** Optional brand name filter (e.g. `ferrero`, `nestle`, `danone`). */
  brand?: string | null;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Products per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** One OpenTable restaurant profile with menus and diner reviews. */
export interface OpenTableRestaurantRequest {
  /** Restaurant slug after /r/ in an OpenTable link (e.g. 'carbone-new-york'). */
  slug?: string | null;
  /** An opentable.com restaurant profile URL ending in /r/<slug>. */
  url?: string | null;
}

/** OpenTable restaurant search by keyword/location. */
export interface OpenTableSearchRequest {
  /** Search term such as 'sushi new york', 'italian chicago', or a restaurant name. */
  term: string;
  /** Optional OpenTable metroId (e.g. 8 for New York City). */
  metro_id?: number | null;
  /**
   * Party size (1-20).
   *
   * @default 2
   * @minimum 1
   * @maximum 20
   */
  covers?: number;
  /** Optional ISO local dining time: YYYY-MM-DDTHH:MM. */
  date_time?: string | null;
  /**
   * Result page (1-10).
   *
   * @default 1
   * @minimum 1
   * @maximum 10
   */
  page?: number;
}

/** Read full OpenVC investor fund profile and team. */
export interface OpenVcFundRequest {
  /** OpenVC fund slug (e.g. 'VentureSouth', '1517 Fund') or full openvc.app/fund/... URL. */
  slug: string;
}

/** Search OpenVC venture capital, angel, and family-office investors. */
export interface OpenVcSearchRequest {
  /** Keyword to search investors (e.g. 'ai', 'fintech', 'saas'). */
  query?: string | null;
  /**
   * Optional curated OpenVC list slug when query is omitted (e.g. 'venture-capital-firms',
   * 'angel-groups', 'family-offices').
   */
  investor_list?: string | null;
  /**
   * Maximum investors to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read a full ORCID researcher profile by ORCID iD or URL. */
export interface OrcidProfileRequest {
  /** 16-character ORCID iD (e.g. '0000-0002-1825-0097') or orcid.org URL. */
  orcid_id: string;
}

/** Search ORCID global researchers by name, topic, or institution. */
export interface OrcidSearchRequest {
  /** Researcher name, topic, keyword, or Solr expression. */
  query: string;
  /** Optional university or institution affiliation filter (e.g. 'MIT', 'Stanford'). */
  affiliation?: string | null;
  /**
   * Researchers per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * 0-based result offset (0-10000).
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  start?: number;
}

/** Search Polish real estate listings for sale or rent on Otodom.pl. */
export interface OtodomSearchRequest {
  /**
   * Polish city shortcut ('warszawa', 'krakow', 'wroclaw', 'gdansk', 'poznan', 'lodz', 'katowice')
   * or Otodom voivodeship/city path (e.g. 'mazowieckie/warszawa').
   *
   * @default "warszawa"
   */
  location?: string;
  /**
   * Listing type: 'buy' (or 'sprzedaz') or 'rent' (or 'wynajem').
   *
   * @default "buy"
   */
  transaction?: string;
  /**
   * Property type: 'apartment', 'house', 'land', 'commercial', or 'room'.
   *
   * @default "apartment"
   */
  property_type?: string;
  /**
   * Result page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Maximum listings to return per page (1-72).
   *
   * @default 36
   * @minimum 1
   * @maximum 72
   */
  limit?: number;
  /** Optional minimum price in PLN. */
  price_min?: number | null;
  /** Optional maximum price in PLN. */
  price_max?: number | null;
  /** Optional minimum area in square meters. */
  area_min?: number | null;
  /** Optional maximum area in square meters. */
  area_max?: number | null;
}

/** Read full Packagist PHP package metadata, download totals, and GitHub stats. */
export interface PackagistPackageRequest {
  /** Composer 'vendor/package' name (e.g. 'laravel/framework') or packagist.org URL. */
  package: string;
}

/** Search PHP / Composer packages on Packagist. */
export interface PackagistSearchRequest {
  /** Package keyword or vendor name (e.g. 'laravel', 'symfony', 'guzzle'). */
  query: string;
  /** Optional Packagist tag filter. */
  tag?: string | null;
  /** Optional Composer package type (e.g. 'library', 'symfony-bundle', 'wordpress-plugin'). */
  package_type?: string | null;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Packages per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/**
 * Search public professional profiles by person name without requiring a company domain.
 *
 * Supply either a full `name` (at least first and last name) or both
 * `first_name` and `last_name`, plus optional `location`, `title`, `company`,
 * `limit`, and `page` filters.
 */
export interface PeopleSearchRequest {
  /**
   * Person's first name (e.g. `Patrick`). Must be paired with `last_name` unless full `name` is
   * provided.
   */
  first_name?: string | null;
  /**
   * Person's last name (e.g. `Collison`). Must be paired with `first_name` unless full `name` is
   * provided.
   */
  last_name?: string | null;
  /**
   * Person's full name containing at least first and last name (e.g. `Patrick Collison`).
   * Alternative to `first_name` + `last_name`.
   */
  name?: string | null;
  /** Optional city, state, or country filter (e.g. `San Francisco`, `London`). */
  location?: string | null;
  /** Optional job title or role keyword (e.g. `CEO`, `Software Engineer`). */
  title?: string | null;
  /** Optional company name hint (e.g. `Stripe`, `Microsoft`). */
  company?: string | null;
  /**
   * Maximum number of candidate profiles to return per page (1-50, default 10).
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * 1-based results page (1-20, default 1).
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
}

/** Search Pexels free stock photos. */
export interface PexelsPhotosRequest {
  /** Photo search query. */
  query: string;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /** Optional photo orientation. */
  orientation?: 'landscape' | 'portrait' | 'square' | (string & {}) | null;
  /** Optional minimum resolution tier. */
  size?: 'large' | 'medium' | 'small' | (string & {}) | null;
  /** Optional color name or hex code (e.g. 'blue' or '0044ff'). */
  color?: string | null;
}

/** Search Pexels free stock videos. */
export interface PexelsVideosRequest {
  /** Video search query. */
  query: string;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /** Optional video orientation. */
  orientation?: 'landscape' | 'portrait' | 'square' | (string & {}) | null;
  /** Optional resolution tier. */
  size?: 'large' | 'medium' | 'small' | (string & {}) | null;
}

/** Fetch one Pinterest pin by numeric ID or URL. */
export interface PinterestPinRequest {
  /** Numeric Pinterest pin ID or full pin URL. */
  pin: string;
}

/** Fetch a public Pinterest user profile. */
export interface PinterestProfileRequest {
  /** Pinterest username or profile URL. */
  username: string;
}

/** Search Pinterest pins by keyword with bookmark cursor paging. */
export interface PinterestSearchRequest {
  /** Search keyword or phrase. */
  query: string;
  /** Cursor bookmark from the previous page. */
  bookmark?: string | null;
  /**
   * Pins per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
  /**
   * Include promoted/sponsored pins when true.
   *
   * @default false
   */
  include_promoted?: boolean;
}

/** List cursor-paginated pins published by a Pinterest user. */
export interface PinterestUserPinsRequest {
  /** Pinterest username or profile URL. */
  username: string;
  /** Cursor bookmark from the previous page. */
  bookmark?: string | null;
  /**
   * Pins per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
}

/** Look up an Apple Podcasts show and its recent episodes by numeric podcast ID. */
export interface PodcastsLookupRequest {
  /**
   * Numeric Apple Podcasts show ID (e.g. 1236907421).
   *
   * @minimum 1
   */
  podcast_id: number;
  /**
   * 2-letter ISO storefront country code.
   *
   * @default "US"
   */
  country?: string;
  /**
   * Maximum recent episodes to include (0-50).
   *
   * @default 10
   * @minimum 0
   * @maximum 50
   */
  episodes_limit?: number;
}

/** Search Apple Podcasts shows and retrieve RSS feed URLs and publisher metadata. */
export interface PodcastsSearchRequest {
  /** Podcast title, topic, or host keyword (e.g. 'startup', 'ai', 'finance'). */
  query: string;
  /**
   * 2-letter ISO storefront country code (e.g. 'US', 'GB', 'CA').
   *
   * @default "US"
   */
  country?: string;
  /**
   * Maximum podcasts to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read a Portuguese company profile by 9-digit NIPC, slug, or URL. */
export interface PortugalCompaniesCompanyRequest {
  /** 9-digit Portuguese NIPC/NIF (e.g. '500697256'), Racius slug, or racius.com URL. */
  company: string;
}

/** Search Portuguese companies by name or 9-digit NIPC/NIF. */
export interface PortugalCompaniesSearchRequest {
  /** Portuguese company name or 9-digit NIPC/NIF. */
  query: string;
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** Search PriceCharting for trading card, Pokemon, sports card, and retro game prices. */
export interface PriceChartingSearchRequest {
  /** Card or collectible search query. */
  query: string;
  /**
   * Maximum products to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Read full property details for one Properati listing URL. */
export interface ProperatiListingRequest {
  /** Full Properati listing URL (properati.com.{ar,co,ec,pe}/detalle/...). */
  url: string;
}

/** Search Properati LATAM real estate listings (AR, CO, EC, PE). */
export interface ProperatiSearchRequest {
  /**
   * LATAM country site: ar (Argentina), co (Colombia), ec (Ecuador), or pe (Peru).
   *
   * @default "ar"
   */
  country?: 'ar' | 'co' | 'ec' | 'pe' | (string & {});
  /**
   * Listing transaction type (venta/sale or alquiler/arriendo/rent).
   *
   * @default "venta"
   */
  operation?: 'venta' | 'alquiler' | 'arriendo' | 'sale' | 'rent' | (string & {});
  /** Optional city or region slug (e.g. 'capital-federal', 'quito', 'lima', 'antioquia-colombia'). */
  location?: string | null;
  /** Optional property type slug (e.g. 'departamento', 'apartamento', 'casa', 'oficina'). */
  property_type?: string | null;
  /**
   * Result page (1-based, up to 30 listings per page).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
}

/**
 * One PubMed record by PMID or article URL.
 *
 * Exactly one of `pmid` / `url`.
 */
export interface PubMedArticleRequest {
  /**
   * PubMed id, e.g. `39879231`: the number in a PubMed article URL or `pmid` from `POST
   * /v1/pubmed/search`.
   */
  pmid?: string | null;
  /** A PubMed article link instead of `pmid`: `pubmed.ncbi.nlm.nih.gov/<pmid>/`. */
  url?: string | null;
}

/**
 * PubMed search.
 *
 * `term` is PubMed's query language verbatim. One page returns full
 * records (abstract, authors, MeSH), not just summaries.
 */
export interface PubMedSearchRequest {
  /**
   * PubMed query, in PubMed's own syntax: words, phrases, field tags (`cancer[Title]`, `"cold
   * water"[MeSH]`), and AND/OR/NOT all pass through verbatim.
   */
  term: string;
  /**
   * Result page, from 1.
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  page?: number;
  /**
   * Records per page; each is a full PubMed record.
   *
   * @default 10
   * @minimum 1
   * @maximum 100
   */
  page_size?: number;
  /**
   * Result order.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'pub_date' | 'author' | 'journal' | (string & {});
  /** Earliest publication date: YYYY, YYYY/MM or YYYY/MM/DD. */
  date_from?: string | null;
  /** Latest publication date, same formats as `date_from`. */
  date_to?: string | null;
}

/** Upcoming RunSignup races by state or ZIP radius. */
export interface RacesSearchRequest {
  /** US state code (e.g., 'NY', 'CA') */
  state?: string | null;
  /** City name (with state) */
  city?: string | null;
  /** US ZIP code for a radius search */
  zipcode?: string | null;
  /** Miles around zipcode */
  radius?: number | null;
  /** Races on or after (YYYY-MM-DD); default today */
  start_date?: string | null;
  /** Races on or before (YYYY-MM-DD) */
  end_date?: string | null;
  /** RunSignup event type, e.g. running_race, triathlon */
  event_type?: string | null;
  /**
   * Page number
   *
   * @default 1
   * @minimum 1
   */
  page?: number;
  /**
   * Results per page
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  per_page?: number;
}

/**
 * Rakuten Travel (楽天トラベル): every room type and plan for one stay.
 *
 * Prices are JPY for one room and the whole stay, consumption tax included. Local accommodation
 * and bathing taxes are paid at the hotel and are never included.
 */
export interface RakutenRequest {
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 14
   */
  nights?: number;
  /**
   * Adults in the one room quoted. Totals are for all of them.
   *
   * @default 2
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /**
   * Rakuten Travel hotel number, or a hotel URL that carries it:
   * `travel.rakuten.co.jp/HOTEL/74637/` or `hotel.travel.rakuten.co.jp/hotelinfo/plan/74637`.
   */
  hotel_no: string;
}

/** One Realtor.com (US) property detail by property_id or listing URL. */
export interface RealtorPropertyRequest {
  /** Numeric Realtor.com property_id (e.g. '8102930727'). */
  property_id?: string | null;
  /** A realtor.com property detail URL. */
  url?: string | null;
}

/** Realtor.com (US) property search. */
export interface RealtorSearchRequest {
  /**
   * US city/state, ZIP code, or neighborhood (e.g. 'Austin, TX', '78701'). Required unless url is
   * given.
   */
  location?: string | null;
  /** A realtor.com search page URL; overrides location. */
  url?: string | null;
  /**
   * Listing status: 'for_sale', 'for_rent', or 'sold'.
   *
   * @default "for_sale"
   */
  status?: string;
  /** Minimum price in USD. */
  price_min?: number | null;
  /** Maximum price in USD. */
  price_max?: number | null;
  /** Minimum bedrooms. */
  beds_min?: number | null;
  /** Maximum bedrooms. */
  beds_max?: number | null;
  /** Minimum bathrooms. */
  baths_min?: number | null;
  /** Maximum bathrooms. */
  baths_max?: number | null;
  /** Minimum square footage. */
  sqft_min?: number | null;
  /** Maximum square footage. */
  sqft_max?: number | null;
  /** Optional property type filter. */
  property_type?: string | null;
  /**
   * Sort order: 'relevant', 'price_asc', 'price_desc', or 'newest'.
   *
   * @default "relevant"
   */
  sort?: string;
  /**
   * Maximum listings to return (1..200).
   *
   * @default 20
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /**
   * Pagination offset (0..10000).
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  offset?: number;
}

/** Search official US product recalls across CPSC, FDA, and NHTSA. */
export interface RecallsSearchRequest {
  /**
   * Recall authority (`cpsc`, `fda`, `nhtsa`, or `canada`).
   *
   * @default "cpsc"
   */
  source?: 'cpsc' | 'fda' | 'nhtsa' | 'canada' | (string & {});
  /** Product keyword (for `cpsc` or `fda`). */
  query?: string | null;
  /** Vehicle make (required for `nhtsa`). */
  make?: string | null;
  /** Vehicle model (required for `nhtsa`). */
  model?: string | null;
  /** Vehicle model year (required for `nhtsa`). */
  year?: number | null;
  /**
   * Maximum recalls to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

export interface RedfinPropertyRequest {
  /** A redfin.com property detail page URL. */
  url: string;
}

export interface RedfinSearchRequest {
  /** A redfin.com city, zipcode or neighborhood page URL. */
  url: string;
  /**
   * Maximum listings to return (Redfin caps one page at 350).
   *
   * @default 40
   * @minimum 1
   * @maximum 350
   */
  limit?: number;
}

/** Fetch complete details for one UK job posting on Reed.co.uk. */
export interface ReedJobRequest {
  /** Numeric Reed job ID (e.g. '57612163') or full reed.co.uk job URL. */
  job_id_or_url: string;
}

/** Search UK job listings with salaries on Reed.co.uk. */
export interface ReedJobsRequest {
  /** Job title, skill, or keyword to search on Reed.co.uk (e.g. 'python', 'accountant', 'nurse'). */
  query: string;
  /** Optional UK city, county, or postcode (e.g. 'london', 'manchester', 'edinburgh'). */
  location?: string | null;
  /**
   * Result page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Maximum jobs to return per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /** Optional minimum annual salary in GBP. */
  salary_from?: number | null;
  /** Optional maximum annual salary in GBP. */
  salary_to?: number | null;
  /**
   * When true, filter for work-from-home / remote UK roles.
   *
   * @default false
   */
  remote?: boolean;
}

/** Search 10,000+ global universities by name, country, or domain. */
export interface ReferenceUniversitiesRequest {
  /** University name substring (e.g. `Stanford`, `Oxford`). */
  name?: string | null;
  /** Country name or ISO alpha-2 code (e.g. `US`, `United Kingdom`). */
  country?: string | null;
  /** University email/web domain substring (e.g. `mit.edu`). */
  domain?: string | null;
  /**
   * Maximum results (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search remote tech & startup jobs with USD salaries and tags on RemoteOK. */
export interface RemoteOkJobsRequest {
  /** Optional job title, skill, or company keyword. */
  query?: string | null;
  /** Optional RemoteOK skill tag (e.g. 'python', 'devops', 'react', 'ai', 'design'). */
  tag?: string | null;
  /** Optional company name substring filter. */
  company?: string | null;
  /** Optional minimum USD annual salary filter. */
  min_salary?: number | null;
  /**
   * Maximum jobs to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search public remote jobs on Remotive by keyword, category, and company. */
export interface RemotiveJobsRequest {
  /** Optional job title or skill keyword (e.g. 'python', 'react', 'product manager'). */
  query?: string | null;
  /** Optional Remotive category slug (e.g. 'software-dev', 'product', 'marketing', 'data'). */
  category?: string | null;
  /** Optional company name filter. */
  company_name?: string | null;
  /**
   * Maximum jobs to return (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search Resident Advisor club nights and festivals. */
export interface ResidentAdvisorSearchRequest {
  /**
   * RA area ID (e.g., 8 New York, 13 London, 23 Los Angeles, 34 Berlin)
   *
   * @minimum 1
   */
  area_id: number;
  /** Start date (YYYY-MM-DD); defaults to today */
  date_from?: string | null;
  /** End date (YYYY-MM-DD) */
  date_to?: string | null;
  /**
   * Page number
   *
   * @default 1
   * @minimum 1
   */
  page?: number;
  /**
   * Results per page
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  page_size?: number;
}

/** Fetch real-time Resy reservation time slots for one venue on a date and party size. */
export interface ResyAvailabilityRequest {
  /**
   * Numeric Resy venue id (from /v1/resy/search or /v1/resy/venue).
   *
   * @minimum 1
   * @maximum 2147483647
   */
  venue_id: number;
  /** Reservation date (YYYY-MM-DD). */
  day: string;
  /**
   * Number of guests (1-20).
   *
   * @default 2
   * @minimum 1
   * @maximum 20
   */
  party_size?: number;
  /**
   * Optional latitude.
   *
   * @default 0.0
   * @minimum -90
   * @maximum 90
   */
  latitude?: number;
  /**
   * Optional longitude.
   *
   * @default 0.0
   * @minimum -180
   * @maximum 180
   */
  longitude?: number;
}

/** Search Resy venues near a geographic point with optional live slot previews. */
export interface ResySearchRequest {
  /** Search keyword or cuisine (e.g. 'pizza', 'sushi', 'italian'). */
  query?: string;
  /**
   * Center latitude for venue search.
   *
   * @default 40.7128
   * @minimum -90
   * @maximum 90
   */
  latitude?: number;
  /**
   * Center longitude for venue search.
   *
   * @default -74.006
   * @minimum -180
   * @maximum 180
   */
  longitude?: number;
  /**
   * Search radius in meters (default 16100 ~= 10 miles).
   *
   * @default 16100
   * @minimum 500
   * @maximum 100000
   */
  radius_meters?: number;
  /** Optional dining date (YYYY-MM-DD) to include live reservation slots. */
  day?: string | null;
  /**
   * Party size when 'day' is supplied.
   *
   * @default 2
   * @minimum 1
   * @maximum 20
   */
  party_size?: number;
  /**
   * 1-based results page (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Venues per page (max 50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  per_page?: number;
}

/** Fetch full details for one Resy restaurant by numeric venue_id or url_slug + location. */
export interface ResyVenueRequest {
  /** Numeric Resy venue id (e.g. 6194). Supply either venue_id or url_slug + location. */
  venue_id?: number | null;
  /** Resy venue slug (e.g. 'carbone') or full Resy venue URL. */
  url_slug?: string | null;
  /** Resy city code (e.g. 'ny', 'chi', 'sf', 'la') when passing url_slug. */
  location?: string | null;
}

/** Fetch complete details, description, shop info and photos for a Reverb listing. */
export interface ReverbListingRequest {
  /** Numeric Reverb listing ID (e.g. '66395528') or full https://reverb.com/item/... URL. */
  url_or_id: string;
}

/** Search musical instruments, guitars, synths, amps and pro audio gear on Reverb. */
export interface ReverbSearchRequest {
  /** Gear search keyword (e.g. 'fender stratocaster', 'moog sub 37', 'neumann u87'). */
  query: string;
  /** Optional manufacturer filter (e.g. 'Fender', 'Gibson', 'Roland'). */
  make?: string | null;
  /** Optional Reverb condition slug. */
  condition?: 'brand-new' | 'b-stock' | 'mint' | 'excellent' | 'very-good' | 'good' | 'fair' | 'poor' | 'non-functioning' | (string & {}) | null;
  /** Optional minimum price. */
  price_min?: number | null;
  /** Optional maximum price. */
  price_max?: number | null;
  /** Optional sort order. */
  sort?: 'price|asc' | 'price|desc' | 'published_at|desc' | 'published_at|asc' | (string & {}) | null;
  /**
   * 1-based results page (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Listings per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** One page (24) of Rightmove sale listings. */
export interface RightmoveSearchRequest {
  /**
   * Place name, resolved via Rightmove's own place search. Ignored when location_identifier is
   * supplied.
   */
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
   * Alternative to `nights`; wins if both are given. The stay cannot exceed 30 nights, the same
   * cap as `nights`.
   */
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
   * Number of rooms requested. Prices in the matrix are per room (`search_parameters.price_scope`
   * is `per_room`); the count is echoed and does not multiply the totals.
   *
   * @default 1
   * @minimum 1
   * @maximum 10
   */
  rooms?: number;
  /**
   * Market/country, e.g. `US`, `MX`, `AU`, `GB`. Sets `gl` and the default tax basis. Null when
   * omitted.
   */
  market?: Market52 | (string & {}) | null;
  /**
   * ISO currency for the returned prices. It is part of the request, so it does not depend on
   * where the request is served from.
   */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Occupancy. Any value 1-8 works. Children are not supported by the calendar.
   *
   * @default 2
   * @minimum 1
   * @maximum 8
   */
  adults?: number;
  /** Defaults to ['Official site', 'Booking.com', 'Hotels.com', 'Expedia'] */
  sources?: string[] | null;
  /**
   * Extra page fetches to try when a page carries no room detail. Google serves a room-less
   * variant of the same page about half the time (measured 2026-10-03), so one page alone returns
   * an empty matrix that often. 0 restores single-fetch behaviour.
   *
   * @default 3
   * @minimum 0
   * @maximum 5
   */
  room_attempts?: number;
}

/** Search lowest Ryanair one-way fares from an origin airport across a date window. */
export interface RyanairOnewayRequest {
  /** 3-letter origin airport IATA code (e.g. 'STN', 'DUB', 'MAD'). */
  origin: string;
  /** Earliest departure date (YYYY-MM-DD). */
  departure_from: string;
  /** Latest departure date (YYYY-MM-DD). */
  departure_to: string;
  /** Optional 3-letter destination airport IATA code. */
  destination?: string | null;
  /**
   * 3-letter currency code (e.g. 'EUR', 'GBP', 'USD').
   *
   * @default "EUR"
   */
  currency?: string;
  /** Optional maximum fare price cap. */
  max_price?: number | null;
  /**
   * Maximum fares to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search lowest Ryanair round-trip fares across outbound and return date windows. */
export interface RyanairRoundtripRequest {
  /** 3-letter origin airport IATA code (e.g. 'STN', 'DUB'). */
  origin: string;
  /** Earliest outbound date (YYYY-MM-DD). */
  departure_from: string;
  /** Latest outbound date (YYYY-MM-DD). */
  departure_to: string;
  /** Earliest return date (YYYY-MM-DD). */
  return_from: string;
  /** Latest return date (YYYY-MM-DD). */
  return_to: string;
  /** Optional 3-letter destination airport IATA code. */
  destination?: string | null;
  /**
   * 3-letter currency code (e.g. 'EUR', 'GBP').
   *
   * @default "EUR"
   */
  currency?: string;
  /** Optional maximum round-trip price cap. */
  max_price?: number | null;
  /**
   * Maximum fares to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/**
 * Fetch one public web page as HTML, markdown or text, optionally with JavaScript rendering, the
 * premium network or a chosen country.
 */
export interface ScrapeRequest {
  /**
   * The page to fetch: an absolute `http://` or `https://` URL on port 80, 443, 8080 or 8443.
   * Private, loopback and cloud-metadata addresses, and hosts on the scrape denylist, are refused
   * (422), as is any redirect to one; at most 5 redirects are followed.
   */
  url: string;
  /**
   * Run the page's JavaScript and return the DOM after `domcontentloaded` and any
   * `wait_for`/`wait_ms`. Needed for pages that build their content with JavaScript. 5 credits
   * instead of 1.
   *
   * @default false
   */
  render?: boolean;
  /**
   * Use the premium network from the first attempt, for sites that block standard requests. 10
   * credits (75 with `render`).
   *
   * @default false
   */
  premium?: boolean;
  /**
   * Two-letter country (ISO 3166-1) the request must come from, e.g. `DE`. Only routes verified in
   * that country are used; when none is available the answer is a 503.
   */
  country?: CountryMarket | (string & {}) | null;
  /**
   * CSS selector to wait for after `domcontentloaded` (attached to the DOM, visible or not), e.g.
   * `#prices .row`. Never appearing within `timeout_s` is a 503 with Retry-After: retry, or allow
   * more time. Needs `render`.
   */
  wait_for?: string | null;
  /**
   * A further fixed wait, in milliseconds (0-10000), after the page and any `wait_for`. Needs
   * `render`.
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  wait_ms?: number;
  /**
   * Abort image, media and font requests while rendering: faster, and the DOM is the same. Set
   * false, with `render`, to load them (for a screenshot that shows images).
   *
   * @default true
   */
  block_resources?: boolean;
  /**
   * `html` (the page as served, or the rendered DOM), `markdown` or `text`. Markdown and text drop scripts, styles, `noscript`, SVG, `nav`, `footer` and iframes, and make links absolute. A non-HTML text answer (JSON, XML, plain text) comes back as served, with `format: raw`.
   *
   * @default "html"
   */
  format?: 'html' | 'markdown' | 'text' | (string & {});
  /**
   * Add a PNG screenshot (base64, `screenshot`) of the viewport (1440x900). No extra credits.
   * Needs `render`.
   *
   * @default false
   */
  screenshot?: boolean;
  /**
   * Screenshot the whole page instead of the viewport. Needs `screenshot`.
   *
   * @default false
   */
  full_page?: boolean;
  /**
   * Headers to send to the target, e.g. `Accept-Language` or a `Cookie` you hold for the site.
   * Hop-by-hop headers, `Host`, `Content-Length`, `Proxy-*` and anything named like an API-key
   * header (`X-API-Key`) are dropped; `Authorization` and `Cookie` are not sent on to another host
   * after a redirect. With `render` they go with the page request only. At most 32.
   */
  headers?: Record<string, string>;
  /**
   * Seconds the whole request may take, every attempt and redirect included: at most 60, or 90
   * with `render`. Running out is a 503 with Retry-After: retry, or allow more time.
   *
   * @default 30
   * @minimum 1
   * @maximum 90
   */
  timeout_s?: number;
  /**
   * Keep the same IP address across requests that share this id (letters, digits, `_`, `-`; up to
   * 64); ids are scoped to your API key. The IP address changes if it stops working.
   */
  session_id?: string | null;
}

/**
 * Capture one public web page as a PNG, JPEG or WebP image (POST body: the GET parameters plus
 * `headers`).
 */
export interface ScreenshotRequest {
  /**
   * The page to capture: an absolute `http://` or `https://` URL on port 80, 443, 8080 or 8443.
   * Private, loopback and cloud-metadata addresses, and hosts on the scrape denylist, are refused
   * (422), as is any redirect to one.
   */
  url: string;
  /**
   * Image format: `png` (default, lossless), `jpeg` (`jpg` accepted) or `webp`.
   *
   * @default "png"
   */
  format?: 'png' | 'jpeg' | 'webp' | (string & {});
  /** JPEG or WebP quality, 1-100 (default 80). Not for `png`, which is lossless (422). */
  quality?: number | null;
  /**
   * Capture the whole scrollable page instead of the viewport. Not with `selector`.
   *
   * @default false
   */
  full_page?: boolean;
  /**
   * Viewport width in CSS pixels, 320-3840 (default 1440).
   *
   * @default 1440
   * @minimum 320
   * @maximum 3840
   */
  width?: number;
  /**
   * Viewport height in CSS pixels, 240-2160 (default 900). With `full_page` the image is as tall
   * as the page.
   *
   * @default 900
   * @minimum 240
   * @maximum 2160
   */
  height?: number;
  /**
   * Device pixel ratio, 1-3: `2` gives a retina image twice the viewport's size in pixels.
   *
   * @default 1
   * @minimum 1
   * @maximum 3
   */
  scale?: number;
  /**
   * When the page counts as loaded: `domcontentloaded` (HTML parsed), `load` (default: images and
   * styles in) or `networkidle` (no requests for 500 ms). `load` and `networkidle` are waited for
   * as long as `timeout_s` allows; a page that never settles is captured as it stands.
   *
   * @default "load"
   */
  wait_until?: 'domcontentloaded' | 'load' | 'networkidle' | (string & {});
  /**
   * CSS selector to wait for before the capture, e.g. `#prices .row`. Never appearing within
   * `timeout_s` is a free 503: retry, or allow more time.
   */
  wait_for?: string | null;
  /**
   * A further fixed wait, in milliseconds (0-10000), before the capture.
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  wait_ms?: number;
  /**
   * Capture only the first element matching this CSS selector (waited for until it is visible),
   * e.g. `#chart`.
   */
  selector?: string | null;
  /**
   * Use the premium network from the first attempt, for sites that block standard requests. 75
   * credits instead of 1-5.
   *
   * @default false
   */
  premium?: boolean;
  /**
   * Two-letter country (ISO 3166-1) the page must be loaded from, e.g. `DE`, for local prices,
   * language and consent banners. 5 credits.
   */
  country?: CountryMarket | (string & {}) | null;
  /**
   * Seconds the whole capture may take, every attempt included: at most 90 (default 45). Running
   * out is a free 503 with Retry-After.
   *
   * @default 45
   * @minimum 1
   * @maximum 90
   */
  timeout_s?: number;
  /**
   * Keep the same IP address across requests that share this id (letters, digits, `_`, `-`; up to
   * 64); ids are scoped to your API key.
   */
  session_id?: string | null;
  /**
   * `image` (default): the image itself, with the site's status in `X-Upstream-Status`. `json`: a JSON object with the image base64-encoded in `image`, plus the status and metadata.
   *
   * @default "image"
   */
  response_type?: 'image' | 'json' | (string & {});
  /**
   * Headers to send to the target, e.g. `Accept-Language` or a `Cookie` you hold for the site.
   * Hop-by-hop headers, `Host`, `Content-Length`, `Proxy-*` and anything named like an API-key
   * header (`X-API-Key`) are dropped; `Authorization` and `Cookie` are not sent on to another host
   * after a redirect. With `render` they go with the page request only. At most 32.
   */
  headers?: Record<string, string>;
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

export interface SeatGeekSearchRequest {
  /** Artist, team, event or venue keyword. */
  q: string;
  /** Venue city filter. */
  city?: string | null;
  /** Venue state filter. */
  state?: string | null;
  /** Venue country code, e.g. US. */
  country?: string | null;
  /**
   * One-based result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Maximum events to return.
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  per_page?: number;
  /**
   * relevance, date_asc or date_desc.
   *
   * @default "relevance"
   */
  sort?: string;
}

/** Find SEC filers (CIK numbers) by ticker, CIK or name. */
export interface SecCompaniesRequest {
  /**
   * Ticker, CIK or name as typed into EDGAR's company search: listed companies, funds, private
   * issuers and people who file.
   */
  query: string;
  /**
   * Most filers returned.
   *
   * @default 10
   * @minimum 1
   * @maximum 25
   */
  limit?: number;
}

/** A filer's profile and its recent filings. */
export interface SecFilingsRequest {
  /**
   * Ticker (`AAPL`, `BRK.B`) or SEC CIK number (`320193`). Find the CIK of a company without a
   * ticker, a fund or a person by name with `POST /v1/sec/companies`.
   */
  company: string;
  /**
   * Form types to keep (`10-K`, `10-Q`, `8-K`, `4`, `S-1`, `13F-HR`); each also keeps its
   * amendments (`10-K/A`). Empty keeps every form.
   */
  forms?: string[];
  /** Earliest filing date. */
  since?: string | null;
  /** Latest filing date. */
  until?: string | null;
  /**
   * Most filings returned, newest first.
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/** Headline financial figures from a company's XBRL filings. */
export interface SecFinancialsRequest {
  /**
   * Ticker (`AAPL`, `BRK.B`) or SEC CIK number (`320193`). Find the CIK of a company without a
   * ticker, a fund or a person by name with `POST /v1/sec/companies`.
   */
  company: string;
  /**
   * `annual` (fiscal years), `quarterly` (three-month periods; balance-sheet values at every quarter end) or `all`.
   *
   * @default "annual"
   */
  period?: 'annual' | 'quarterly' | 'all' | (string & {});
  /**
   * Most periods per metric, newest first.
   *
   * @default 8
   * @minimum 1
   * @maximum 40
   */
  limit?: number;
  /**
   * Extra XBRL concepts to return as filed, such as `AccountsPayableCurrent` or
   * `us-gaap:InventoryNet` (us-gaap when no taxonomy is named).
   */
  concepts?: string[];
}

/** An institutional manager's 13F holdings for one quarter. */
export interface SecHoldingsRequest {
  /**
   * The manager's ticker (`BRK-B`) or CIK (`1350694` is Bridgewater Associates). Find a fund's CIK
   * by name with `POST /v1/sec/companies`.
   */
  company: string;
  /** Quarter end to read (`2026-06-30`); the latest report when omitted. */
  period?: string | null;
  /**
   * Also read the previous quarter's report: each holding gets its share change, and positions
   * sold out are listed.
   *
   * @default false
   */
  compare?: boolean;
  /**
   * Most holdings returned, largest value first.
   *
   * @default 100
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
}

/** Insider buys, sales and grants from Form 4 filings. */
export interface SecInsiderTradesRequest {
  /**
   * Ticker (`AAPL`, `BRK.B`) or SEC CIK number (`320193`). Find the CIK of a company without a
   * ticker, a fund or a person by name with `POST /v1/sec/companies`. An insider's own CIK returns
   * that person's trades in every company.
   */
  company: string;
  /**
   * Form 4 filings read, newest first.
   *
   * @default 10
   * @minimum 1
   * @maximum 40
   */
  limit?: number;
  /** Earliest filing date. */
  since?: string | null;
  /**
   * Transaction codes to keep: `P` open-market purchase, `S` sale, `A` grant, `M` option exercise,
   * `F` shares withheld for tax, `G` gift. Empty keeps every code.
   */
  codes?: string[];
}

/** Private raises (Form D): amount, industry and the people named. */
export interface SecPrivatePlacementsRequest {
  /** Words the filing must contain: a company, city or person. */
  query?: string | null;
  /**
   * Form D industry group, exactly as filed: `Other Technology`, `Computers`,
   * `Telecommunications`, `Business Services`, `Biotechnology`, `Pooled Investment Fund`.
   */
  industry?: string | null;
  /** Earliest filing date. */
  since?: string | null;
  /** Latest filing date. */
  until?: string | null;
  /**
   * Also read Form D/A amendments.
   *
   * @default false
   */
  include_amendments?: boolean;
  /**
   * Most filings read, newest first.
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** EDGAR full-text search over filings since 2001. */
export interface SecSearchRequest {
  /** Words or a "quoted phrase" as in EDGAR full-text search; `OR` and `-word` work. */
  query?: string | null;
  /**
   * Form types to search (`10-K`, `8-K`, `S-1`, `D`). Without a query, lists the newest filings of
   * these forms.
   */
  forms?: string[];
  /** Earliest filing date. */
  since?: string | null;
  /** Latest filing date. */
  until?: string | null;
  /**
   * Page of 100 hits.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
}

/** One SEEK job posting with full description and company profile. */
export interface SeekJobRequest {
  /** Numeric SEEK job ID (e.g. '95908577') or full SEEK job URL. */
  job_id: string;
  /**
   * SEEK country site when passing a bare job ID (auto-detected from URLs).
   *
   * @default "au"
   */
  site?: 'au' | 'nz' | (string & {});
}

/** SEEK Australia and New Zealand job search. */
export interface SeekJobsRequest {
  /** Job title, skills, or keywords to search for. */
  keywords?: string | null;
  /** City, suburb, or region (e.g. 'Sydney', 'Melbourne', 'Auckland'). */
  where?: string | null;
  /**
   * SEEK country site: 'au' (seek.com.au) or 'nz' (seek.co.nz).
   *
   * @default "au"
   */
  site?: 'au' | 'nz' | (string & {});
  /** Optional SEEK classification ID (e.g. '6281' for Information & Communication Technology). */
  classification?: string | null;
  /** Employment type filter. */
  work_type?: 'full_time' | 'part_time' | 'contract' | 'casual' | (string & {}) | null;
  /** Minimum salary in AUD/NZD. */
  salary_min?: number | null;
  /** Maximum salary in AUD/NZD. */
  salary_max?: number | null;
  /**
   * Salary period when salary_min or salary_max is set.
   *
   * @default "annual"
   */
  salary_type?: 'annual' | 'hourly' | (string & {});
  /** Only jobs listed within the last N days (e.g. 1, 3, 7, 14, 31). */
  date_range?: number | null;
  /**
   * Result order: relevance or newest first.
   *
   * @default "KeywordRelevance"
   */
  sort_mode?: 'KeywordRelevance' | 'ListedDate' | (string & {});
  /**
   * Result page (1-based).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Jobs per page (1-100).
   *
   * @default 22
   * @minimum 1
   * @maximum 100
   */
  page_size?: number;
}

/** Lookup a domain's global Tranco Top-1M rank history and log-scale authority score. */
export interface SeoDomainRankRequest {
  /** Domain name or URL (e.g. `stripe.com`). */
  domain: string;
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
   * Any value 1-8 works.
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
  /** First night of the stay, `YYYY-MM-DD`. Also accepted as `check_in`. */
  check_in_date: string;
  /** Departure date, after `check_in_date`; at most 30 nights. Also accepted as `check_out`. */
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
   * Any value 1-8 works.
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
   * Language for the Google response (e.g. `en`, `fr`, `pt-BR`), the standard SERP API language
   * parameter.
   *
   * @default "en"
   */
  hl?: string;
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
   * `full` starts iPhone and desktop fetches in parallel for maximum breadth. `adaptive` starts with iPhone and fetches desktop only when a requested seller is absent.
   *
   * @default "full"
   */
  source_coverage?: 'adaptive' | 'full' | (string & {});
}

/** One article by handle. The byline is the store's, not a commenter. */
export interface ShopifyArticleRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Blog handle. */
  blog: string;
  /** Article handle. */
  handle: string;
}

/** Articles in one blog, from the blog's Atom feed. */
export interface ShopifyArticlesRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Blog handle. */
  blog: string;
}

/** Up to 50 products by handle. Each found product costs 2 credits. */
export interface ShopifyBatchRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Product handles, at most 50. */
  handles: string[];
}

/** Blogs named in the store's sitemap. */
export interface ShopifyBlogsRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
}

/** Counts and price span across a bounded number of catalog pages. */
export interface ShopifyCatalogStatsRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /**
   * Catalog pages to scan. Each page costs 9 credits.
   *
   * @default 1
   * @minimum 1
   * @maximum 5
   */
  max_pages?: number;
}

/** One page of products in a collection. */
export interface ShopifyCollectionProductsRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Collection handle. */
  collection: string;
  /**
   * Products on this page. 50 or fewer costs 3 credits; a larger page costs 9.
   *
   * @default 50
   * @minimum 1
   * @maximum 250
   */
  limit?: number;
  /**
   * 1-based page, when not using cursor.
   *
   * @default 1
   * @minimum 1
   * @maximum 10000
   */
  page?: number;
  /** Opaque cursor from a previous page. */
  cursor?: string | null;
}

/** One page of published collections. */
export interface ShopifyCollectionsRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /**
   * Collections on this page.
   *
   * @default 50
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * 1-based page.
   *
   * @default 1
   * @minimum 1
   * @maximum 10000
   */
  page?: number;
}

/** One published page by handle. */
export interface ShopifyPageRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Page handle. */
  handle: string;
}

/** Published pages (about, size guide, and the like). */
export interface ShopifyPagesRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /**
   * Pages to return.
   *
   * @default 50
   * @minimum 1
   * @maximum 250
   */
  limit?: number;
  /**
   * 1-based page.
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  page?: number;
}

/** One product by handle or by a /products/<handle> URL. */
export interface ShopifyProductRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Product handle, or a product URL on this store. */
  handle: string;
}

/** One page of the public product catalog. */
export interface ShopifyProductsRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /**
   * Products on this page. 50 or fewer costs 3 credits; a larger page costs 9.
   *
   * @default 50
   * @minimum 1
   * @maximum 250
   */
  limit?: number;
  /**
   * 1-based page, when not using cursor.
   *
   * @default 1
   * @minimum 1
   * @maximum 10000
   */
  page?: number;
  /** Opaque cursor from a previous page. */
  cursor?: string | null;
}

/** Theme, apps, policies, menus and the contacts the store publishes. */
export interface ShopifyProfileRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
}

/** Reviews from Judge.me, the store's own review markup, or schema.org. */
export interface ShopifyReviewsRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Product handle or a product URL on this store. */
  product: string;
  /**
   * How many reviews to return. The first page costs 9 credits and each further page of 20 costs
   * 2. Default 50 holds 13.
   *
   * @default 50
   * @minimum 1
   * @maximum 500
   */
  max_reviews?: number;
  /** Keep reviews at or above this rating. */
  min_rating?: number | null;
  /** Keep reviews at or below this rating. */
  max_rating?: number | null;
  /** Opaque cursor from a previous page. */
  cursor?: string | null;
}

/** Product search. Both modes read the suggest feed and cost 2 credits. */
export interface ShopifySearchRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Search words. */
  q: string;
  /**
   * full and suggest both read the suggest feed. An empty result is free.
   *
   * @default "full"
   */
  mode?: string;
}

/** The store's sitemap index. One document; there is no cursor. */
export interface ShopifySitemapRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
}

/** Whether an address is a public Shopify catalog. */
export interface ShopifyStoreCheckRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
}

/** A store's published identity: name, domain, currency and counts. */
export interface ShopifyStoreRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
}

/** Merchant records for handles, merchant URLs, or domains. */
export interface ShopifyStoresLookupRequest {
  /**
   * Handles, merchant-page URLs, or domains. At most 50. An unknown handle is a per-row 404 and is
   * not billed.
   */
  stores: string[];
  /**
   * off, missing_email, or all. Costs 14 credits only when the merchant's site adds an email or
   * phone.
   *
   * @default "off"
   */
  enrich_website?: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
}

/**
 * Find Shopify merchants by what they sell.
 *
 * A query with no category is required. An empty result is not billed.
 */
export interface ShopifyStoresSearchRequest {
  /** Words a shopper would type. Required unless category is set. */
  query?: string | null;
  /**
   * Top-level category name or id: women, men, accessories, beauty, home, electronics, luggage,
   * toys, pet, fitness, baby, food, sporting goods, arts and crafts.
   */
  category?: string | null;
  /** ISO country the product ships to. */
  ships_to?: string | null;
  /**
   * Prefer merchants that ship from ships_to.
   *
   * @default false
   */
  ships_from?: boolean;
  /**
   * Keep merchants whose published address is in this country. Merchants with no published country
   * are left out.
   */
  store_country?: string | null;
  /** Minimum sample-product price. */
  price_min?: number | null;
  /** Maximum sample-product price. */
  price_max?: number | null;
  /**
   * Only products the merchant marks on sale.
   *
   * @default false
   */
  on_sale?: boolean;
  /**
   * Only products the merchant marks in stock.
   *
   * @default false
   */
  in_stock?: boolean;
  /** Minimum average product rating. */
  min_rating?: number | null;
  /**
   * Keep merchants that publish an email.
   *
   * @default false
   */
  has_email?: boolean;
  /**
   * Keep merchants that publish a phone.
   *
   * @default false
   */
  has_phone?: boolean;
  /**
   * full reads each merchant's contacts. light returns the search card only and costs 1 credit per
   * store instead of 5.
   *
   * @default "full"
   */
  detail?: string;
  /**
   * off, missing_email, or all. Visits the merchant's own site for more contacts and costs 14
   * credits only when a new email or phone is found.
   *
   * @default "off"
   */
  enrich_website?: string;
  /**
   * Handles to skip on this call. At most 10000 handles, each at most 200 characters. A saved list
   * name is not available and is refused.
   */
  skip_seen_list?: string[] | string | null;
  /**
   * Merchants to return.
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** Opaque cursor from a previous page. */
  cursor?: string | null;
  /**
   * Discovery pages to scan. A one-store result is charged 5 credits, which covers 5 pages, or 3
   * when each store's contacts are read. The scan stops there and returns a cursor.
   *
   * @default 25
   * @minimum 1
   * @maximum 25
   */
  max_pages_scanned?: number;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
}

/** Search suggestions for a query. */
export interface ShopifySuggestionsRequest {
  /** Public store address, a domain or an https URL (allbirds.com). */
  store: string;
  /** Market code echoed on the answer. It does not change the currency the store publishes. */
  market?: string | null;
  /** Locale path prefix the store publishes, such as en or en-ca. */
  locale?: string | null;
  /** Search words. */
  q: string;
}

/**
 * A website's public Similarweb overview, by domain.
 *
 * `domain` is a bare domain (`github.com`), a subdomain
 * (`docs.github.com`, which Similarweb estimates on its own) or a URL,
 * whose host is used. A leading `www.` is dropped, as Similarweb does.
 */
export interface SimilarwebWebsiteRequest {
  /** Domain or URL, e.g. `github.com` or `https://www.github.com/features`. */
  domain: string;
}

/** Look up a Singapore ACRA company record by UEN. */
export interface SingaporeAcraCompanyRequest {
  /** Singapore Unique Entity Number (UEN), e.g. '200809332W'. */
  uen: string;
  /**
   * Optional starting letter of the company name for 1-call direct shard lookup (scans all shards
   * when omitted).
   */
  letter?: string | null;
}

/** Search Singapore ACRA registered corporate entities by name. */
export interface SingaporeAcraSearchRequest {
  /** Company name keyword or UEN to search. */
  query: string;
  /**
   * Optional A-Z or 'OTHERS' dataset shard override (auto-inferred from query's first character
   * when omitted).
   */
  letter?: string | null;
  /**
   * Companies to return per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Pagination offset (0-10000).
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  offset?: number;
}

/** Every Sixt offer at one branch for one rental window. */
export interface SixtRequest {
  /** Pick-up date and local time, `YYYY-MM-DDTHH:MM`. */
  pickup: string;
  /** Drop-off date and local time, `YYYY-MM-DDTHH:MM`; same place as pick-up. */
  dropoff: string;
  /**
   * Currency of every price.
   *
   * @default "USD"
   */
  currency?: string;
  /**
   * Offers to return, cheapest first.
   *
   * @default 100
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
  /** Airport code, city or address, looked up with Sixt's own search box. Ignored with branch_id. */
  location?: string | null;
  /**
   * Sixt branch id (`BRANCH:40352` is Los Angeles airport): `branch_id` of a result from `POST
   * /v1/cars/sixt/locations`.
   */
  branch_id?: string | null;
}

/**
 * Skyscanner's indicative fares for a route, with no itinerary detail.
 *
 * Give `departure_date` as a month for that month's cheapest fares, as a day
 * for that day's, or leave it out for the next twelve months. Each row's
 * `trip_type` says what its price covers; the monthly table is return fares.
 */
export interface SkyscannerPricesRequest {
  /** Origin airport or city IATA code. */
  departure: string;
  /** Destination airport or city IATA code. */
  arrival: string;
  /** `YYYY-MM` or `YYYY-MM-DD`. Leave out for monthly prices. */
  departure_date?: string | null;
  /** `YYYY-MM` or `YYYY-MM-DD`; asks for a return fare. */
  return_date?: string | null;
  /**
   * Only non-stop fares. Needs `departure_date`.
   *
   * @default false
   */
  direct_only?: boolean;
  /**
   * Skyscanner market/region code.
   *
   * @default "US"
   */
  market?: string;
  /**
   * ISO 4217 code for the returned prices. Major currencies include AED, AUD, BRL, CAD, CHF, CNY,
   * EUR, GBP, HKD, INR, JPY, KRW, MXN, NZD, SGD, USD; all 39 supported codes are listed in the
   * enum.
   *
   * @default "USD"
   */
  currency?: Currency39 | (string & {});
  /**
   * BCP-47 locale.
   *
   * @default "en-US"
   */
  locale?: string;
}

/** Fetch a public Snapchat creator or brand profile by username or URL. */
export interface SnapchatProfileRequest {
  /** Snapchat public username (e.g. 'mrbeast') or https://www.snapchat.com/add/... URL. */
  username: string;
}

/** Fetch public Snapchat Spotlight video highlights for a creator. */
export interface SnapchatSpotlightRequest {
  /** Snapchat public username or profile URL. */
  username: string;
  /**
   * Maximum Spotlight highlights to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/**
 * Upcoming Songkick concerts for one metro area or venue.
 *
 * metro_area must be Songkick's id-slug from the metro URL
 * (songkick.com/metro-areas/27396-canada-toronto). Plain city names go to
 * ``/v1/events/search`` with source songkick.
 */
export interface SongkickSearchRequest {
  /** Songkick metro id-slug, e.g. 27396-canada-toronto or 11104-us-nashville */
  metro_area?: string | null;
  /** Songkick venue id-slug from songkick.com/venues/<id-slug> */
  venue_id?: string | null;
}

/** Fetch SoundCloud track metadata and playback/like/repost/comment counts. */
export interface SoundCloudTrackRequest {
  /** Full https://soundcloud.com/<artist>/<track> URL or '<artist>/<track>' path. */
  track_url: string;
}

/** Fetch a SoundCloud artist or creator profile by handle or URL. */
export interface SoundCloudUserRequest {
  /** SoundCloud username (e.g. 'billieeilish') or https://soundcloud.com/... URL. */
  username_or_url: string;
}

/**
 * One league-day of games: teams, start time, venue and attendance.
 *
 * Facts only, from ESPN's public scoreboard: home and away team, start time (UTC), venue name,
 * city and country, indoor flag and status. Completed games carry the reported attendance. MLB
 * games add stadium capacity and coordinates from MLB statsapi. One day per call, 1 credit; a day
 * with no games is free.
 */
export interface SportsScheduleRequest {
  /** League code: nfl, nba, mlb, nhl, epl, mls, laliga, bundesliga, seriea, ligue1 */
  league: string;
  /** Optional team name filter (substring, e.g. 'Lions') */
  team?: string | null;
  /** Optional venue name filter (substring) */
  venue?: string | null;
  /** The day, YYYY-MM-DD (default: today) */
  date_start?: string | null;
}

/** Fetch Spotify album metadata, release date and complete tracklist. */
export interface SpotifyAlbumRequest {
  /** Spotify 22-char album ID, spotify:album:... URI or open.spotify.com/album/... URL. */
  album: string;
}

/** Fetch Spotify artist metadata and top 10 tracks by artist ID, URI or URL. */
export interface SpotifyArtistRequest {
  /**
   * Spotify 22-char artist ID (e.g. '06HL4z0CvFAxyc27GXpf02'), spotify:artist:... URI or
   * open.spotify.com/artist/... URL.
   */
  artist: string;
}

/** Fetch Spotify playlist metadata, curator and tracks. */
export interface SpotifyPlaylistRequest {
  /** Spotify 22-char playlist ID, spotify:playlist:... URI or open.spotify.com/playlist/... URL. */
  playlist: string;
  /**
   * Maximum tracks to return (1-100).
   *
   * @default 100
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch Spotify track metadata, artists, release date, duration and preview URL. */
export interface SpotifyTrackRequest {
  /** Spotify 22-char track ID, spotify:track:... URI or open.spotify.com/track/... URL. */
  track: string;
}

/** Read a Stack Overflow / Stack Exchange question and its top-voted answers. */
export interface StackExchangeQuestionRequest {
  /**
   * Numeric Stack Exchange question ID (e.g. 11227809).
   *
   * @minimum 1
   */
  question_id: number;
  /**
   * Stack Exchange site slug.
   *
   * @default "stackoverflow"
   */
  site?: string;
  /**
   * Maximum top-voted answers to include (0-30).
   *
   * @default 10
   * @minimum 0
   * @maximum 30
   */
  answers_limit?: number;
}

/** Search questions on Stack Overflow or any Stack Exchange site. */
export interface StackExchangeSearchRequest {
  /** Free-text search query (e.g. 'python asyncio'). */
  query?: string | null;
  /**
   * Stack Exchange site slug (e.g. 'stackoverflow', 'serverfault', 'superuser', 'stats').
   *
   * @default "stackoverflow"
   */
  site?: string;
  /** Optional semicolon-separated tags (e.g. 'python;asyncio'). */
  tagged?: string | null;
  /**
   * Sort order.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'votes' | 'activity' | 'creation' | (string & {});
  /** Optional filter for questions with an accepted answer. */
  accepted?: boolean | null;
  /**
   * 1-based page number (1-25).
   *
   * @default 1
   * @minimum 1
   * @maximum 25
   */
  page?: number;
  /**
   * Questions per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Read a public Stack Overflow / Stack Exchange user profile. */
export interface StackExchangeUserRequest {
  /**
   * Numeric Stack Exchange user ID (e.g. 22656).
   *
   * @minimum 1
   */
  user_id: number;
  /**
   * Stack Exchange site slug.
   *
   * @default "stackoverflow"
   */
  site?: string;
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
  /**
   * ISO currency for the returned prices. It is part of the request, so it does not depend on
   * where the request is served from.
   */
  currency?: Currency39 | (string & {}) | null;
  /**
   * Occupancy. Any value 1-8 works. Children are not supported by the calendar.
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

/** Read full Steam game metadata, pricing, Metacritic, and live player count. */
export interface SteamAppRequest {
  /** Numeric Steam App ID (e.g. '1145360') or store.steampowered.com/app URL. */
  app_id: string;
  /**
   * 2-letter ISO store country code for regional pricing.
   *
   * @default "US"
   */
  country?: string;
  /**
   * Steam store language.
   *
   * @default "english"
   */
  language?: string;
  /**
   * Include live concurrent Steam player count when true.
   *
   * @default true
   */
  include_players?: boolean;
}

/** Read Steam Community user reviews for a game. */
export interface SteamReviewsRequest {
  /** Numeric Steam App ID (e.g. '1145360') or store.steampowered.com/app URL. */
  app_id: string;
  /**
   * Review sort order ('helpful', 'recent', or 'funny').
   *
   * @default "helpful"
   */
  sort?: 'helpful' | 'recent' | 'funny' | (string & {});
  /**
   * Review language (e.g. 'english', 'all').
   *
   * @default "english"
   */
  language?: string;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Reviews per page (1-20).
   *
   * @default 10
   * @minimum 1
   * @maximum 20
   */
  per_page?: number;
}

/** Search Steam games and software with pricing, discounts, and review scores. */
export interface SteamSearchRequest {
  /** Game title, publisher, or keyword. */
  query: string;
  /**
   * Sort order.
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'reviews' | 'released' | 'price_asc' | 'price_desc' | 'name' | (string & {});
  /**
   * 2-letter ISO store country code for regional pricing (e.g. 'US', 'GB', 'DE').
   *
   * @default "US"
   */
  country?: string;
  /**
   * Steam store language (e.g. 'english', 'french', 'german').
   *
   * @default "english"
   */
  language?: string;
  /**
   * 1-based page number (1-200).
   *
   * @default 1
   * @minimum 1
   * @maximum 200
   */
  page?: number;
  /**
   * Results per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  per_page?: number;
}

/**
 * One StepStone job posting in full.
 *
 * Name it by `job_id` (from `POST /v1/stepstone/jobs`) with its
 * `country`, or paste the posting link; exactly one of the two.
 */
export interface StepStoneJobRequest {
  /** StepStone's numeric listing id: `job_id` of a row from `POST /v1/stepstone/jobs`. */
  job_id?: string | null;
  /**
   * A StepStone posting link instead of `job_id` (`…--<id>-inline.html` on
   * stepstone.de/.at/.be/.nl); its site sets the country.
   */
  url?: string | null;
  /**
   * StepStone site of `job_id` (default `de`). With `url` it must match the link's site, or be
   * left out.
   */
  country?: 'de' | 'at' | 'be' | 'nl' | (string & {}) | null;
}

/**
 * StepStone job search: one page of up to 25 jobs.
 *
 * Give `keywords`, `location` or both. `country` picks the StepStone site (Germany by default;
 * Austria, Belgium and the Netherlands run the same board).
 */
export interface StepStoneJobsRequest {
  /** Job title, skill or company, as typed into StepStone's search. */
  keywords?: string | null;
  /** City, region or postcode (StepStone's "where"). */
  location?: string | null;
  /**
   * StepStone site: `de` stepstone.de, `at` stepstone.at, `be` stepstone.be, `nl` stepstone.nl.
   *
   * @default "de"
   */
  country?: 'de' | 'at' | 'be' | 'nl' | (string & {});
  /**
   * Search radius around `location` in km (StepStone's default is 30; 100 is the largest it
   * accepts). Ignored without `location`.
   */
  radius?: number | null;
  /** Only jobs posted within the last 24 hours, 3 days or 7 days. */
  date_posted?: '24h' | '3d' | '7d' | (string & {}) | null;
  /** Home office: `full` = home office only, `partial` = partly home office. */
  remote?: 'full' | 'partial' | (string & {}) | null;
  /**
   * StepStone's relevance order, or newest first (`date`).
   *
   * @default "relevance"
   */
  sort?: 'relevance' | 'date' | (string & {});
  /**
   * Result page, 25 jobs each.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
}

/** One StreetEasy agent's published profile. */
export interface StreetEasyAgentRequest {
  /** A StreetEasy agent profile link (/profile/<id>) or the bare profile id. */
  url: string;
}

/** One StreetEasy building's full record. */
export interface StreetEasyBuildingRequest {
  /** A StreetEasy building link (/building/<building>), as in a listing's building. */
  url: string;
}

/** One StreetEasy listing's full record. */
export interface StreetEasyListingRequest {
  /** A StreetEasy listing link, as in a search result's url. */
  url: string;
}

/** One page of StreetEasy rentals or sales in one area. */
export interface StreetEasySearchRequest {
  /**
   * 'rent' for rentals, 'sale' for homes for sale.
   *
   * @default "rent"
   */
  mode?: 'rent' | 'sale' | (string & {});
  /**
   * An area slug (brooklyn, park-slope) or a StreetEasy search link. NYC only.
   *
   * @default "brooklyn"
   */
  area?: string;
  /**
   * Results page (StreetEasy caps at 100). Leave this at 1 when max_results is set: that
   * collection always starts at page 1.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * open (live) listings, or closed.
   *
   * @default "open"
   */
  status?: 'open' | 'closed' | (string & {});
  /** StreetEasy sort name, e.g. price_desc. */
  sort?: string | null;
  /**
   * Collect this many listings from page 1 onward (one upstream page per fetch: about 14 rentals
   * or 38 sales). Do not also set page.
   */
  max_results?: number | null;
}

export interface StubHubSearchRequest {
  /** Artist, team, event or venue keyword. Needed unless url is given. */
  q?: string | null;
  /** A stubhub.com search URL; overrides q. */
  url?: string | null;
  /**
   * Maximum events to return (one page).
   *
   * @default 20
   * @minimum 1
   * @maximum 20
   */
  limit?: number;
}

/** Search Italy's #1 classifieds, cars & real estate marketplace (Subito.it). */
export interface SubitoSearchRequest {
  /** Search keywords (e.g. `iphone`, `fiat 500`, `vespa`, `appartamento`). */
  query?: string | null;
  /**
   * Optional category (`cars`, `motorcycles`, `real_estate`, `phones`, `computers`, `electronics`,
   * `furniture`, `bikes`, `jobs`) or numeric Subito category ID.
   */
  category?: string | null;
  /**
   * Listing type: `s` (for sale), `u` (for rent), `k` (wanted), `h` (rent wanted).
   *
   * @default "s"
   */
  ad_type?: string;
  /** Optional minimum price in EUR. */
  min_price?: number | null;
  /** Optional maximum price in EUR. */
  max_price?: number | null;
  /**
   * Zero-based pagination offset.
   *
   * @default 0
   * @minimum 0
   * @maximum 20000
   */
  offset?: number;
  /**
   * Ads per page (1-35).
   *
   * @default 30
   * @minimum 1
   * @maximum 35
   */
  limit?: number;
}

/** Discussion comments on a Substack post. */
export interface SubstackCommentsRequest {
  /** Publication handle or custom domain. */
  publication: string;
  /**
   * Numeric Substack post ID (returned by /v1/substack/posts or /v1/substack/post).
   *
   * @minimum 1
   */
  post_id: number;
  /**
   * Comment sort order.
   *
   * @default "best_first"
   */
  sort?: 'best_first' | 'newest_first' | (string & {});
  /**
   * Include nested reply threads when true.
   *
   * @default false
   */
  all_comments?: boolean;
}

/** One Substack article in full (HTML and plain text). */
export interface SubstackPostRequest {
  /** Full Substack post URL (works on *.substack.com and custom domains). */
  url?: string | null;
  /** Publication handle or custom domain when passing a bare slug. */
  publication?: string | null;
  /** Post slug (the segment after /p/) when url is omitted. */
  slug?: string | null;
}

/** List archive posts from a Substack handle or custom domain. */
export interface SubstackPostsRequest {
  /** Substack handle (e.g. 'lenny'), subdomain, or custom domain (e.g. 'lennysnewsletter.com'). */
  publication: string;
  /**
   * Archive order: 'new' (newest first) or 'top' (most popular).
   *
   * @default "new"
   */
  sort?: 'new' | 'top' | (string & {});
  /** Optional keyword filter within this publication's archive. */
  search?: string | null;
  /** Pagination cursor returned as next_cursor from the previous page. */
  cursor?: string | null;
  /**
   * Posts per page (1-50).
   *
   * @default 12
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Search Substack publications by keyword. */
export interface SubstackSearchRequest {
  /** Keyword or topic to search Substack publications. */
  query: string;
  /**
   * Zero-based page index.
   *
   * @default 0
   * @minimum 0
   * @maximum 50
   */
  page?: number;
}

/** Read full Swiss ZEFIX company profile by numeric EHRAID or CHE UID. */
export interface SwitzerlandZefixCompanyRequest {
  /** ZEFIX numeric EHRAID (e.g. '372098') or Swiss UID (e.g. 'CHE-103.867.266'). */
  identifier: string;
}

/** Search Swiss companies in ZEFIX by name or UID. */
export interface SwitzerlandZefixSearchRequest {
  /** Swiss company name or UID to search. */
  query: string;
  /**
   * Only return currently active entities (set false to include dissolved/deleted companies).
   *
   * @default true
   */
  active_only?: boolean;
  /**
   * Companies per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Pagination offset (0-5000).
   *
   * @default 0
   * @minimum 0
   * @maximum 5000
   */
  offset?: number;
}

/** One TCGplayer product's market price per printing. */
export interface TCGplayerProductRequest {
  /**
   * TCGplayer's numeric product id: `product_id` of a result from `POST
   * /v1/retail/tcgplayer/search`, or the number in a tcgplayer.com product link.
   */
  product_id: string;
}

/** One page of TCGplayer marketplace results. */
export interface TCGplayerSearchRequest {
  /** Product name to search for (cards, sealed boxes, packs), across every game TCGplayer lists. */
  q: string;
  /**
   * Results on the page, 1-24.
   *
   * @default 24
   * @minimum 1
   * @maximum 24
   */
  size?: number;
}

/** One Target product priced at one store. */
export interface TargetProductRequest {
  /**
   * Target's numeric item id (TCIN): `tcin` of a result from `POST /v1/retail/target/search`, or
   * the number after `A-` in a target.com link.
   */
  tcin: string;
  /**
   * US ZIP code the price is quoted for (Target prices by store). Default 10001, New York.
   *
   * @default "10001"
   */
  zip_code?: string;
  /**
   * Target store id the price is quoted for; pair it with its ZIP (`store_id` and `zip_code` of a
   * store from `POST /v1/retail/target/stores`). Default 3991, a New York store.
   *
   * @default "3991"
   */
  store_id?: string;
}

/** One page of Target search results priced at one store. */
export interface TargetSearchRequest {
  /** Search terms, as typed into target.com. */
  q: string;
  /**
   * US ZIP code the price is quoted for (Target prices by store). Default 10001, New York.
   *
   * @default "10001"
   */
  zip_code?: string;
  /**
   * Target store id the price is quoted for; pair it with its ZIP (`store_id` and `zip_code` of a
   * store from `POST /v1/retail/target/stores`). Default 3991, a New York store.
   *
   * @default "3991"
   */
  store_id?: string;
}

/** Target stores near a US ZIP or a place: the store ids prices use. */
export interface TargetStoresRequest {
  /** US ZIP code to search around. */
  zip_code?: string | null;
  /** A place instead of a ZIP, e.g. `Chicago, IL`. */
  query?: string | null;
  /**
   * Most stores returned, nearest first.
   *
   * @default 10
   * @minimum 1
   * @maximum 20
   */
  limit?: number;
  /**
   * Search radius in miles.
   *
   * @default 50
   * @minimum 1
   * @maximum 500
   */
  within_miles?: number;
}

/** Standard and reduced VAT / GST tax rates across 53 major economies. */
export interface TaxVatRatesRequest {
  /** ISO alpha-2 country code (e.g. `DE`, `GB`, `FR`, `JP`, `AU`). Omit to return all 53 countries. */
  country_code?: string | null;
}

/** Live EU VAT number validation via the official European Commission VIES API. */
export interface TaxVatValidateRequest {
  /** EU VAT number with or without the 2-letter country prefix (e.g. `IE6388047V` or `6388047V`). */
  vat_number: string;
  /**
   * Optional 2-letter EU country code (e.g. `IE`, `DE`, `FR`, `EL`). Extracted automatically when
   * prefixed on `vat_number`.
   */
  country_code?: string | null;
}

/** Detect website technologies (60+ signatures), DNS verifications and optional RDAP registration. */
export interface TechStackAnalyzeRequest {
  /** Domain name (e.g. 'stripe.com') or full website URL (e.g. 'https://stripe.com'). */
  url_or_domain: string;
  /**
   * When true, also query authoritative WHOIS/RDAP domain registration data.
   *
   * @default true
   */
  include_rdap?: boolean;
}

/** Look up authoritative WHOIS/RDAP domain registration data via rdap.org. */
export interface TechStackRdapRequest {
  /** Domain name or URL to look up in RDAP (e.g. 'openai.com'). */
  domain: string;
}

/** ITU-T E.164 phone number validation, country detection, and line-type classification. */
export interface TelecomPhoneRequest {
  /** Phone number in international or local format (e.g. `+1 (415) 555-2671`). */
  phone: string;
  /** Optional default ITU country calling code (e.g. `1`, `44`) when `phone` has no `+` prefix. */
  default_country_dial?: string | null;
}

/** Public Telegram channel metadata and one page of up to 20 posts. */
export interface TelegramChannelRequest {
  /** Telegram channel handle (e.g. 'durov' or '@durov') or public URL (e.g. 'https://t.me/durov'). */
  channel: string;
  /** Return posts older than this message ID (pass next_before from the previous page). */
  before?: number | null;
  /** Return posts newer than this message ID. */
  after?: number | null;
  /** Optional keyword to filter messages inside this channel. */
  query?: string | null;
}

/** One public Telegram channel post by URL/ref or channel + post_id. */
export interface TelegramPostRequest {
  /** Public Telegram post URL (e.g. 'https://t.me/durov/575') or '<channel>/<id>' reference. */
  url?: string | null;
  /** Telegram channel handle when url is omitted. */
  channel?: string | null;
  /** Numeric message ID when url is omitted. */
  post_id?: number | null;
}

/**
 * One 10times event by URL or slug.
 *
 * Roster suffixes (/exhibitors, /visitors, /speakers, /reviews) are stripped down to the event
 * root. 15 credits; failed or empty calls are free.
 */
export interface TenTimesEventRequest {
  /** Full https://10times.com/{slug} URL or a slug such as spiel */
  url: string;
}

/**
 * Trade shows, conferences and expos from 10times, one listing page.
 *
 * Pass a city slug such as nashville-us (or a plain name we can resolve), a country slug such as
 * usa, or an industry slug such as technology. Optional event type and month filters. 15 credits;
 * an empty public list is free.
 */
export interface TenTimesSearchRequest {
  /** Native slug (nashville-us, lasvegas-us) or a plain city name when it is unambiguous */
  city?: string | null;
  /** Native slug (usa, unitedkingdom, germany) or a country name */
  country?: string | null;
  /** Industry slug, e.g. technology or medical-pharma */
  industry?: string | null;
  /** tradeshows or conferences */
  event_type?: string | null;
  /**
   * 10times month token: today, tomorrow, weekend, this week, next week, next months, or a month
   * name
   */
  month?: string | null;
  /** Filter returned rows on or after this date, YYYY-MM-DD */
  start_date?: string | null;
  /** Filter returned rows on or before this date, YYYY-MM-DD */
  end_date?: string | null;
  /**
   * Page number (reserved; the public list is one page)
   *
   * @default 1
   * @minimum 1
   */
  page?: number;
}

/** One ThomasNet supplier's full company profile. */
export interface ThomasNetProfileRequest {
  /**
   * A ThomasNet company profile link, as in a search result's profileUrl. Give this, slug, or
   * tgrams_id.
   */
  url?: string | null;
  /** The profile slug, e.g. siemens-corporation-10035100. */
  slug?: string | null;
  /** The supplier's ThomasNet id (tgramsId), as in a search result. */
  tgrams_id?: string | null;
  /**
   * Also visit the supplier's own website (home, contact and about pages) and return the emails
   * published there, each with the page it appears on, plus emailsStatus. Slower; nothing is
   * guessed.
   *
   * @default false
   */
  include_emails?: boolean;
  /**
   * Include families, the supplier's product family capability list.
   *
   * @default true
   */
  include_families?: boolean;
}

/** ThomasNet suppliers by product/service or by company name. */
export interface ThomasNetSearchRequest {
  /** Product, service or company-name search term. */
  query: string;
  /**
   * 'all' = products/services; 'name' = company names.
   *
   * @default "all"
   */
  mode?: 'all' | 'name' | (string & {});
  /**
   * Coverage-area code: NA = all of North America, or a region code (NT, GT, CN, CS, DN, UN, NO,
   * SO, EP, WP, IL, MI, ON, QC).
   *
   * @default "NA"
   */
  area?: string;
  /**
   * Results page, 32 per page (with max_results, ignored). ThomasNet walls page 2 and later behind
   * registration, so a page beyond 1 answers 503.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /**
   * Collect this many suppliers. Past the first 32 a collection renders each coverage area's first
   * page (one render per 32 asked), deduped. It stops at the time budget and sets truncated when
   * it could not finish.
   */
  max_results?: number | null;
  /** tgramsId values to skip (max_results only). */
  exclude_ids?: string[];
}

/** Fetch a public Meta Threads post and its visible replies. */
export interface ThreadsPostRequest {
  /** Full Meta Threads post URL (https://www.threads.com/@user/post/<code>). */
  post_url: string;
  /**
   * Maximum visible replies to return (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  replies_limit?: number;
}

/** Fetch a public Meta Threads profile and recent posts. */
export interface ThreadsProfileRequest {
  /** Meta Threads username (e.g. 'zuck', '@openai') or full https://www.threads.com/@... URL. */
  username: string;
  /**
   * Maximum recent posts to include (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  posts_limit?: number;
}

export interface TicketmasterSearchRequest {
  /** Artist, team, event or venue keyword. Needed unless url is given. */
  q?: string | null;
  /** A ticketmaster.com search URL; overrides q. */
  url?: string | null;
  /**
   * Zero-based result page.
   *
   * @default 0
   * @minimum 0
   * @maximum 100
   */
  page?: number;
  /**
   * Maximum events to return (one page).
   *
   * @default 20
   * @minimum 1
   * @maximum 20
   */
  limit?: number;
}

/** A video's comment list. */
export interface TikTokCommentsRequest {
  /** A TikTok video URL or its numeric id. */
  url: string;
  /**
   * Pagination offset from a previous response's `cursor`.
   *
   * @default 0
   * @minimum 0
   */
  cursor?: number;
  /**
   * Comments per page (1-50, default 20).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  count?: number;
}

/** One hashtag's header and recent videos. */
export interface TikTokHashtagRequest {
  /** Hashtag name, with or without `#`. */
  name: string;
  /** Optional cap on videos returned from this page (1-50). */
  limit?: number | null;
}

/** Posts filed under one place. */
export interface TikTokLocationRequest {
  /** A place tag (`newyork`) or a TikTok tag URL with `?location=true`. */
  place: string;
}

/** Posts using one TikTok sound. */
export interface TikTokMusicRequest {
  /** A TikTok music/sound URL or its numeric id. */
  url: string;
}

/** A TikTok profile and its recent video metadata. */
export interface TikTokProfileRequest {
  /** A TikTok handle, with or without `@`. */
  handle: string;
}

/** TikTok search: videos and users for a query. */
export interface TikTokSearchRequest {
  /** Search query, as typed in TikTok's box. */
  q: string;
}

/** One page of a profile's followers or following. */
export interface TikTokUsersRequest {
  /** A TikTok handle, with or without `@`. */
  handle: string;
  /**
   * Which list to read.
   *
   * @default "followers"
   */
  kind?: 'followers' | 'following' | (string & {});
}

/** One TikTok video's metadata, from its public video page. */
export interface TikTokVideoRequest {
  /** A TikTok video URL or its numeric id. */
  url: string;
}

/** Fetch full details, pricing, rating, and featured reviews for one Tiqets activity/venue URL. */
export interface TiqetsActivityRequest {
  /**
   * Full Tiqets activity or venue URL (e.g.
   * `https://www.tiqets.com/en/disneyland-paris-tickets-l133192/`).
   */
  url: string;
  /**
   * 3-letter ISO currency code (e.g. `USD`, `EUR`, `GBP`).
   *
   * @default "USD"
   */
  currency?: string;
}

/** Search Tiqets tours, museum tickets, and attractions by keyword/city or listing URL. */
export interface TiqetsSearchRequest {
  /** City, attraction, or keyword (e.g. `paris`, `rome`, `louvre`). */
  query?: string | null;
  /** Optional Tiqets city/search listing URL (overrides `query`). */
  url?: string | null;
  /**
   * 3-letter ISO currency code (e.g. `USD`, `EUR`, `GBP`).
   *
   * @default "USD"
   */
  currency?: string;
  /**
   * 2-letter language code (e.g. `en`, `fr`, `de`, `es`, `it`).
   *
   * @default "en"
   */
  language?: string;
  /**
   * Result page (1-20).
   *
   * @default 1
   * @minimum 1
   * @maximum 20
   */
  page?: number;
}

/** Upcoming trade fairs and expos in one country (EventsEye). */
export interface TradeShowsSearchRequest {
  /** Country as EventsEye spells it, e.g. germany, canada, united-kingdom */
  country: string;
  /** Only fairs in this city (as listed, e.g. Munich) */
  city?: string | null;
  /** Only fairs starting in this year */
  year?: number | null;
}

/** Fetch full football player profile, club, contract, and market value from Transfermarkt. */
export interface TransfermarktPlayerRequest {
  /** Numeric Transfermarkt player ID (e.g. '418560') or full transfermarkt.com player profile URL. */
  player_id_or_url: string;
}

/** Search football players and market valuations on Transfermarkt. */
export interface TransfermarktSearchRequest {
  /** Player name to search on Transfermarkt (e.g. 'Haaland', 'Messi', 'Mbappe'). */
  query: string;
  /**
   * Maximum player matches to return (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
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

/** Google Trends: the searches trending now in a country or region. */
export interface TrendsTrendingRequest {
  /**
   * A two-letter country (`US`) or a subdivision (`US-CA`).
   *
   * @default "US"
   */
  geo?: string;
  /** Language for the linked news (`en`, `fr`). */
  hl?: string | null;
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
   * Any value 1-8 works.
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
   * Strongly recommended. Sent with the name to Tripadvisor's search and used to rank same-name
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

/** Trip.com city hotel listings with live nightly/total prices and breakdowns. */
export interface TripcomHotelsRequest {
  /**
   * City name (e.g. `Chicago`, `Paris`, `Tokyo`). Resolved to Trip.com's numeric city id when
   * `city_id` is omitted.
   */
  city?: string | null;
  /** Trip.com numeric city id (e.g. `549` for Chicago, `192` for Paris). */
  city_id?: string | null;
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
   * Adults in the room.
   *
   * @default 2
   * @minimum 1
   * @maximum 10
   */
  adults?: number;
  /**
   * Children in the room.
   *
   * @default 0
   * @minimum 0
   * @maximum 6
   */
  children?: number;
  /**
   * Number of rooms.
   *
   * @default 1
   * @minimum 1
   * @maximum 10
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
   * Maximum hotels to return.
   *
   * @default 12
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/**
 * Live Trip.com stay rate and itemized tax/fee breakdown for one hotel.
 *
 * Supply `hotel_id` (from `POST /v1/ota/tripcom/search`) or a Trip.com hotel
 * `url`. Passing `city_id` avoids an extra city-lookup request.
 */
export interface TripcomRatesRequest {
  /** Trip.com numeric hotel id from `POST /v1/ota/tripcom/search` or a Trip.com hotel URL. */
  hotel_id?: string | null;
  /** A Trip.com hotel URL, e.g. `https://www.trip.com/hotels/detail/?hotelId=2138139`. */
  url?: string | null;
  /**
   * Optional Trip.com numeric city id (from `POST /v1/ota/tripcom/search`); resolved automatically
   * when omitted.
   */
  city_id?: string | null;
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
   * Adults in the room.
   *
   * @default 2
   * @minimum 1
   * @maximum 10
   */
  adults?: number;
  /**
   * Children in the room.
   *
   * @default 0
   * @minimum 0
   * @maximum 6
   */
  children?: number;
  /**
   * Number of rooms.
   *
   * @default 1
   * @minimum 1
   * @maximum 10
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
}

/**
 * Trip.com guest reviews with the hotel's replies. Ratings 0-10; rows written on Ctrip (Trip.com's
 * sister site) carry `provider: "ctrip"`.
 */
export interface TripcomReviewsRequest {
  /**
   * Trip.com hotel id from `POST /v1/ota/tripcom/search` or the digits after `hotel-detail-` in a
   * Trip.com URL.
   */
  property_id: string;
  /**
   * Page, from 1.
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /**
   * Reviews per page.
   *
   * @default 10
   * @minimum 1
   * @maximum 50
   */
  page_size?: number;
  /**
   * Trip.com's own sort options.
   *
   * @default "recent"
   */
  sort?: 'recent' | 'relevant' | 'rating_high' | 'rating_low' | (string & {});
}

/**
 * Trivago metasearch: every partner's deal for one hotel and stay.
 *
 * Name the hotel with exactly one of `hotel_id`, `url` (a Trivago hotel page) or `name` (+
 * `city`). `total` on each offer is the stay for every room with taxes and fees as the partner
 * reported them; `price` is the stay as Trivago shows it in the `market`.
 */
export interface TrivagoRequest {
  /**
   * Trivago hotel id: the number after `100-` in a Trivago URL's `search=` (`12715` is The Savoy,
   * London).
   */
  hotel_id?: string | null;
  /** A Trivago hotel page on any Trivago domain, carrying `search=100-<id>`. */
  url?: string | null;
  /**
   * Hotel name, looked up in Trivago's own search suggestions; the first hotel is used and
   * `resolved` lists it with the other candidates. Add `city`.
   */
  name?: string | null;
  /** With `name`: the city, sent with it. */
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
   * Adults in all rooms, spread over them (1 to 4 per room). Totals cover all.
   *
   * @default 2
   * @minimum 1
   * @maximum 32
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
   * Trivago market (ISO country; `GB` is trivago.co.uk): language, partners and price display (US
   * before taxes, Europe all-in).
   *
   * @default "US"
   */
  market?: Market52V2 | (string & {});
  /** Currency of every price; omit for the market's own. */
  currency?: Currency36 | (string & {}) | null;
}

/** One page (20) of Trustpilot reviews for a company domain. */
export interface TrustpilotReviewsRequest {
  /**
   * Company domain, website URL, or Trustpilot review URL (e.g. 'www.spotify.com' or
   * 'https://www.trustpilot.com/review/www.spotify.com').
   */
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

/** Fetch a single public Truth Social post by numeric ID or URL. */
export interface TruthSocialPostRequest {
  /** Numeric Truth Social post ID or https://truthsocial.com/@user/posts/<id> URL. */
  post_id_or_url: string;
}

/** Fetch public posts (Truths) from a Truth Social user timeline with cursor pagination. */
export interface TruthSocialPostsRequest {
  /** Truth Social username or profile URL. */
  username: string;
  /**
   * Posts per page (1-40).
   *
   * @default 20
   * @minimum 1
   * @maximum 40
   */
  limit?: number;
  /** Optional pagination cursor (next_max_id from previous page). */
  max_id?: string | null;
  /**
   * When true, omit reply posts.
   *
   * @default false
   */
  exclude_replies?: boolean;
}

/** Fetch a public Truth Social user profile by handle or URL. */
export interface TruthSocialProfileRequest {
  /** Truth Social username (e.g. 'realDonaldTrump') or profile URL. */
  username: string;
}

/** Fetch a Twitch channel profile and live status. */
export interface TwitchChannelRequest {
  /** Twitch channel login (e.g. 'shroud') or twitch.tv URL. */
  channel: string;
}

/** List top clips for a Twitch channel. */
export interface TwitchClipsRequest {
  /** Twitch channel login or URL. */
  channel: string;
  /**
   * Clip time range.
   *
   * @default "LAST_WEEK"
   */
  period?: 'LAST_DAY' | 'LAST_WEEK' | 'LAST_MONTH' | 'ALL_TIME' | (string & {});
  /**
   * Clips to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** List top live games and categories on Twitch. */
export interface TwitchGamesRequest {
  /**
   * Games per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** Pagination cursor from the previous page. */
  cursor?: string | null;
}

/** List live Twitch streams globally or for one game/category. */
export interface TwitchStreamsRequest {
  /** Optional exact Twitch game or category name (e.g. 'Just Chatting'). */
  game?: string | null;
  /** Optional ISO language code (e.g. 'EN', 'ES', 'JP'). */
  language?: string | null;
  /**
   * Streams per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** Pagination cursor from the previous page. */
  cursor?: string | null;
}

/** Fetch Uber Eats restaurant and store listings for a city slug and optional category. */
export interface UberEatsSearchRequest {
  /** Uber Eats city slug (e.g. 'chicago-il', 'toronto-on', 'london'). */
  city_slug: string;
  /** Optional cuisine/category slug (e.g. 'pizza', 'sushi', 'burgers'). */
  category?: string | null;
  /** Optional 2-letter country path prefix for non-US cities (e.g. 'ca', 'gb', 'au'). */
  country?: string | null;
  /**
   * Maximum stores to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read full UK Charity Commission overview, financials, trustees, and contact info. */
export interface UkCharitiesCharityRequest {
  /**
   * UK Charity Commission organisation number (e.g. '5024327'), charity number (e.g. '1147420'),
   * or detail URL.
   */
  identifier: string;
}

/** Search registered charities in England & Wales via the UK Charity Commission. */
export interface UkCharitiesSearchRequest {
  /** Charity name, keyword, or charity number. */
  query: string;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Charities per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Read a full UK Contracts Finder OCDS notice by UUID or URL. */
export interface UkContractsNoticeRequest {
  /**
   * Notice UUID (e.g. '63fe71d2-7766-4567-9e62-058c7379cf54') or contractsfinder.service.gov.uk
   * URL.
   */
  notice_id: string;
}

/** Search published UK Contracts Finder OCDS procurement notices. */
export interface UkContractsSearchRequest {
  /** Optional keyword filter applied to title, description, buyer, and CPV description. */
  query?: string | null;
  /** Optional OCDS procurement stage ('planning', 'tender', or 'award'). */
  stage?: 'planning' | 'tender' | 'award' | (string & {}) | null;
  /** Optional earliest publication date (YYYY-MM-DD or ISO timestamp). */
  published_from?: string | null;
  /** Optional latest publication date (YYYY-MM-DD or ISO timestamp). */
  published_to?: string | null;
  /** Pagination cursor returned as next_cursor from a previous call. */
  cursor?: string | null;
  /**
   * Notices per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/**
 * Key dates of one school's academic year from its registrar.
 *
 * Move-in, first day of classes, breaks, finals, commencement and public holidays with ISO
 * start/end dates. Registry: ut-austin (2020-2030), ohio-state (2023-2030). 2 credits.
 */
export interface UniversityCalendarRequest {
  /** Institution id: ut-austin, ohio-state */
  institution_id: string;
  /**
   * Academic year start (2026 = 2026-27)
   *
   * @minimum 2020
   * @maximum 2030
   */
  academic_year: number;
}

/**
 * One Upwork job's detail.
 *
 * Name the job by `ciphertext` (from `POST /v1/upwork/jobs`) or paste its Upwork link; exactly one
 * of the two.
 */
export interface UpworkJobRequest {
  /** Upwork's job ciphertext: `ciphertext` of a row from `POST /v1/upwork/jobs`. */
  ciphertext?: string | null;
  /**
   * An Upwork job link instead of `ciphertext`: the signed-out `/freelance-jobs/apply/…~02…` page,
   * or `/jobs/~02…`.
   */
  url?: string | null;
}

/**
 * Upwork job search (the signed-out search page).
 *
 * One page of 10 jobs for a keyword query, or the jobs behind one
 * Upwork search URL. Give `query` or `url`, not both. One-value
 * `job_types`/`experience_levels` ride Upwork's own URL filters;
 * several values, `min_fixed_budget` and `max_age_days` filter the
 * fetched page instead, so a filtered page can return fewer rows.
 */
export interface UpworkJobsRequest {
  /** Job keywords, as typed into Upwork search. */
  query?: string | null;
  /**
   * An Upwork jobs search URL instead of `query` (`upwork.com/nx/search/jobs/?…`); its own filters
   * take priority.
   */
  url?: string | null;
  /**
   * Upwork's sort: newest first (`recency`) or Upwork's relevance order.
   *
   * @default "recency"
   */
  sort?: 'recency' | 'relevance' | (string & {});
  /**
   * Result page, 10 jobs each (Upwork's `page`).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /** Payment type. One value rides Upwork's `t` filter; both values filter the fetched page. */
  job_types?: Array<'fixed' | 'hourly' | (string & {})>;
  /**
   * Contractor tier. One value rides Upwork's `contractor_tier` filter; several filter the fetched
   * page.
   */
  experience_levels?: Array<'entry' | 'intermediate' | 'expert' | (string & {})>;
  /** Only fixed-price jobs with a budget of at least this many USD. Filters the fetched page. */
  min_fixed_budget?: number | null;
  /** Only jobs published within the last N days. Filters the fetched page. */
  max_age_days?: number | null;
}

/** Search US licensed attorneys across official state bar registries (CA, FL, NY, TX, PA). */
export interface UsAttorneysSearchRequest {
  /** Two-letter US state code: CA, FL, NY, TX, PA, OH, NC, or CO. */
  state: 'CA' | 'FL' | 'NY' | 'TX' | 'PA' | 'OH' | 'NC' | 'CO' | (string & {});
  /** Attorney last name. */
  last_name?: string | null;
  /** Attorney first name. */
  first_name?: string | null;
  /** Practice city. */
  city?: string | null;
  /** Law firm or employer name (NY). */
  firm?: string | null;
  /** State bar / registration number. */
  bar_number?: string | null;
  /**
   * Maximum attorneys to return (1-200).
   *
   * @default 25
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /**
   * Pagination offset (NY, FL, PA).
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  offset?: number;
}

/** Search official US House financial disclosure filings and stock trade (PTR) reports. */
export interface UsCongressDisclosuresRequest {
  /** Filing year (2014-present). Defaults to the current calendar year. */
  year?: number | null;
  /** Optional member name substring filter (first or last name, case-insensitive). */
  query?: string | null;
  /** Optional 2-letter US state code (e.g. 'CA', 'TX') or full district code (e.g. 'CA11', 'MO04'). */
  state?: string | null;
  /**
   * Optional filing type code: 'P' (Periodic Transaction Report / stock trades), 'O' (Annual), 'A'
   * (Amendment), 'C' (Candidate), 'W'/'X' (Extension), 'T' (Termination).
   */
  filing_type?: string | null;
  /**
   * Maximum filings to return (1-250).
   *
   * @default 50
   * @minimum 1
   * @maximum 250
   */
  limit?: number;
}

/** Search US Secretary of State business entity registries (CO SOS, NY DOS). */
export interface UsEntitiesSearchRequest {
  /**
   * US state registry (`CO` or `NY`).
   *
   * @default "CO"
   */
  state?: 'CO' | 'NY' | (string & {});
  /** Company name or keyword. */
  query?: string | null;
  /** Exact state entity/DOS ID. */
  entity_id?: string | null;
  /**
   * Maximum entities to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search US state & city contractor & professional license registries (TX, WA, CO, CT, NYC, CHI). */
export interface UsLicensesSearchRequest {
  /**
   * US registry (`TX`, `WA`, `CO`, `CT`, `NYC`, or `CHI`).
   *
   * @default "TX"
   */
  state?: 'TX' | 'WA' | 'CO' | 'CT' | 'NYC' | 'CHI' | (string & {});
  /** Business name, license type, or keyword. */
  query?: string | null;
  /** Exact license number. */
  license_number?: string | null;
  /** Optional city filter. */
  city?: string | null;
  /**
   * Maximum licenses to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read full US nonprofit profile and multi-year IRS Form 990 financial filings by EIN. */
export interface UsNonprofitsOrgRequest {
  /** 9-digit US EIN (e.g. '53-0196605' or '530196605') or ProPublica organization URL. */
  ein: string;
}

/** Search US IRS 501(c) tax-exempt nonprofits by name, state, NTEE category, or subsection code. */
export interface UsNonprofitsSearchRequest {
  /** Nonprofit name, keyword, or EIN. */
  query?: string | null;
  /** Optional 2-letter US state code (e.g. 'CA', 'NY', 'DC'). */
  state?: string | null;
  /** Optional NTEE major group code (1-10). */
  ntee_id?: number | null;
  /** Optional IRS 501(c) subsection code (e.g. 3 for 501(c)(3)). */
  subsection_code?: number | null;
  /**
   * 0-based page number (0-100).
   *
   * @default 0
   * @minimum 0
   * @maximum 100
   */
  page?: number;
}

/**
 * Search official US municipal building permits across NYC, Chicago, Austin, Seattle, and San
 * Francisco.
 */
export interface UsPermitsSearchRequest {
  /**
   * US city (`NYC`, `CHI`, `AUS`, `SEA`, or `SF`).
   *
   * @default "AUS"
   */
  city?: 'NYC' | 'CHI' | 'AUS' | 'SEA' | 'SF' | (string & {});
  /** Work description, street, or contractor keyword. */
  query?: string | null;
  /**
   * Maximum permits to return (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/**
 * Search US licensed real estate agents and brokers across official state registries (NY, CO, CA,
 * CT).
 */
export interface UsRealEstateAgentsSearchRequest {
  /** Two-letter US state code: NY, CO, CA, CT, TX, DE, or PA. */
  state: 'NY' | 'CO' | 'CA' | 'CT' | 'TX' | 'DE' | 'PA' | (string & {});
  /** Licensee name or last name. */
  name?: string | null;
  /** Business or mailing city. */
  city?: string | null;
  /** Brokerage or company name (NY, CO, CT). */
  brokerage?: string | null;
  /** State real estate license number. */
  license_number?: string | null;
  /**
   * Maximum licensees to return (1-200).
   *
   * @default 25
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
  /**
   * Pagination offset (NY, CO, CT).
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  offset?: number;
}

/** Fetch US Treasury securities auction results (Bills, Notes, Bonds, TIPS, FRNs). */
export interface UsTreasuryAuctionsRequest {
  /** Optional Treasury security type. */
  security_type?: 'Bill' | 'Note' | 'Bond' | 'CMB' | 'FRN' | 'TIPS' | (string & {}) | null;
  /** Optional maturity term (e.g. '10-Year', '2-Year', '13-Week', '30-Year'). */
  security_term?: string | null;
  /** Optional 9-character Treasury CUSIP (e.g. '91282CRQ6'). */
  cusip?: string | null;
  /** Optional start issue_date (YYYY-MM-DD). */
  start_date?: string | null;
  /** Optional end issue_date (YYYY-MM-DD). */
  end_date?: string | null;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Auctions per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch daily US National Debt to the Penny from the US Treasury. */
export interface UsTreasuryDebtRequest {
  /** Optional start record_date (YYYY-MM-DD). */
  start_date?: string | null;
  /** Optional end record_date (YYYY-MM-DD). */
  end_date?: string | null;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Records per page (1-100).
   *
   * @default 30
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch US Treasury Reporting Rates of Exchange (units of foreign currency per 1 USD). */
export interface UsTreasuryExchangeRatesRequest {
  /**
   * Optional exact country name as listed by US Treasury (e.g. 'Canada', 'Japan', 'United
   * Kingdom', 'Euro Zone').
   */
  country?: string | null;
  /** Optional exact currency name (e.g. 'Dollar', 'Euro', 'Yen', 'Pound'). */
  currency?: string | null;
  /** Optional start record_date (YYYY-MM-DD). */
  start_date?: string | null;
  /** Optional end record_date (YYYY-MM-DD). */
  end_date?: string | null;
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Rates per page (1-100).
   *
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Search US Federal contract and grant awards via USASpending API v2. */
export interface UsaSpendingAwardsRequest {
  /** Search keyword for federal contract/grant awards. */
  keyword: string;
  /** Award type codes (default `['A','B','C','D']` for contracts). */
  award_types?: string[] | null;
  /**
   * Maximum awards per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
}

/** Viator tours and activities by query or destination, 24 a page. */
export interface ViatorActivitiesRequest {
  /** Free-text search query: 'Colosseum', 'Paris food tour', 'Grand Canyon'. */
  query?: string | null;
  /**
   * A Viator destination link (https://www.viator.com/Paris/d479-ttd) or destination id ('479' or
   * 'd479').
   */
  location?: string | null;
  /**
   * Result page, 24 activities each.
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * ISO currency for prices: USD, EUR, GBP, CAD, AUD ...
   *
   * @default "USD"
   */
  currency?: string;
}

/** One Viator tour or activity in full, by product_code or link. */
export interface ViatorActivityRequest {
  /** Viator product code (product_code from /v1/viator/activities or after - in /d<dest>-<code>). */
  product_code?: string | null;
  /** A Viator tour link ending in /d<dest>-<code>. */
  url?: string | null;
  /**
   * ISO currency for the price.
   *
   * @default "USD"
   */
  currency?: string;
}

/** Featured reviews and AI summary of one Viator tour. */
export interface ViatorReviewsRequest {
  /** Viator product code (e.g. 15932P15). */
  product_code?: string | null;
  /** A Viator tour link ending in /d<dest>-<code>. */
  url?: string | null;
  /**
   * Reviews to return (1-30).
   *
   * @default 30
   * @minimum 1
   * @maximum 30
   */
  limit?: number;
}

/** Fetch complete details for a Vinted fashion item by URL or numeric item ID. */
export interface VintedItemRequest {
  /** Full Vinted item URL (https://www.vinted.com/items/...) or numeric item ID. */
  url_or_id: string;
  /**
   * Storefront country code when passing a bare numeric ID.
   *
   * @default "us"
   */
  country?: 'us' | 'uk' | 'fr' | 'de' | 'es' | 'it' | 'nl' | 'pl' | (string & {});
}

/** Search secondhand fashion listings on Vinted across US and Europe. */
export interface VintedSearchRequest {
  /** Fashion keyword or brand (e.g. 'nike', 'patagonia fleece', 'carhartt jacket'). */
  query: string;
  /**
   * Vinted storefront country code.
   *
   * @default "us"
   */
  country?: 'us' | 'uk' | 'fr' | 'de' | 'es' | 'it' | 'nl' | 'pl' | (string & {});
  /** Optional minimum listing price. */
  price_from?: number | null;
  /** Optional maximum listing price. */
  price_to?: number | null;
  /** Optional sort order. */
  order?: 'relevance' | 'newest_first' | 'price_low_to_high' | 'price_high_to_low' | (string & {}) | null;
  /**
   * 1-based results page (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Listings per page (1-60).
   *
   * @default 25
   * @minimum 1
   * @maximum 60
   */
  limit?: number;
}

/**
 * Per-date availability and stay rules for one Vrbo or regional brand rental.
 *
 * Supply exactly one of `property_id` (from `POST /v1/ota/vrbo/search`),
 * `listing_id` (the path segment of a Vrbo / regional URL) or `url`
 * (`vrbo.com`, `stayz.com.au`, `abritel.fr`, `fewo-direkt.de`,
 * `bookabach.co.nz`). A listing id or URL costs one listing-page load to
 * resolve the first time, so store the `property_id` the answer returns.
 */
export interface VrboCalendarRequest {
  /**
   * Numeric id returned by `POST /v1/ota/vrbo/search` (`property_id` on each listing). Not the id
   * in the Vrbo URL.
   */
  property_id?: string | null;
  /**
   * The listing id in a Vrbo / regional brand URL, e.g. `20218736ha` or `9210340`. Resolved to
   * `property_id` with one page load.
   */
  listing_id?: string | null;
  /**
   * A Vrbo, Stayz, Abritel, FeWo-direkt or Bookabach listing URL, e.g.
   * `https://www.vrbo.com/20218736ha` or `https://www.stayz.com.au/holiday-rental/p9210340`. Its
   * listing id and market are resolved automatically.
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
   * Vrbo / regional point-of-sale (`US`, `AU`, `FR`, `DE`, `NZ`). Inferred from `url` when
   * omitted.
   *
   * @default "US"
   */
  market?: 'AU' | 'DE' | 'FR' | 'NZ' | 'US' | (string & {});
}

/**
 * A Vrbo / Stayz / Abritel / FeWo-direkt / Bookabach stay quote.
 *
 * Supply `property_id` (from `POST /v1/ota/vrbo/search`), `listing_id`, or
 * `url` (any `vrbo.com`, `stayz.com.au`, `abritel.fr`, `fewo-direkt.de`, or
 * `bookabach.co.nz` listing URL; `market` is inferred automatically from a
 * regional URL unless explicitly set). A listing id or URL costs one extra
 * page load to resolve, so store the `property_id` the answer returns.
 */
export interface VrboRequest {
  /**
   * Numeric id returned by `POST /v1/ota/vrbo/search` (`property_id` on each listing). Not the id
   * in the Vrbo URL.
   */
  property_id?: string | null;
  /**
   * The listing id in a Vrbo / regional brand URL, e.g. `20218736ha`, `9210340`, `11952963a`.
   * Resolved to `property_id` with one page load.
   */
  listing_id?: string | null;
  /**
   * A Vrbo, Stayz (`stayz.com.au`), Abritel (`abritel.fr`), FeWo-direkt (`fewo-direkt.de`) or
   * Bookabach (`bookabach.co.nz`) listing URL. Infers `market` when not explicitly set.
   */
  url?: string | null;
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
  /** One age (0-17) per child. */
  children_ages?: number[];
  /**
   * Vrbo / regional point-of-sale (`US`, `AU`, `FR`, `DE`, `NZ`). Inferred from `url` when
   * omitted.
   *
   * @default "US"
   */
  market?: 'AU' | 'DE' | 'FR' | 'NZ' | 'US' | (string & {});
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
 * Vrbo / Stayz / Abritel / FeWo-direkt / Bookabach guest reviews with the owner's replies (dated).
 * Ratings 0-10.
 *
 * Give `property_id` (from `POST /v1/ota/vrbo/search`), `listing_id`, or
 * `url` (any supported Vrbo / regional listing URL).
 */
export interface VrboReviewsRequest {
  /** Numeric id from `POST /v1/ota/vrbo/search`. */
  property_id?: string | null;
  /** The listing id in a Vrbo / regional URL, e.g. `20218736ha` or `9210340`. */
  listing_id?: string | null;
  /** A Vrbo, Stayz, Abritel, FeWo-direkt or Bookabach listing URL. */
  url?: string | null;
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
   * Point-of-sale (`US`, `AU`, `FR`, `DE`, `NZ`). Inferred from `url` when omitted.
   *
   * @default "US"
   */
  market?: 'AU' | 'DE' | 'FR' | 'NZ' | 'US' | (string & {});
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
  /** First night of the stay, `YYYY-MM-DD`. Also accepted as `check_in_date`. */
  check_in: string;
  /**
   * Departure date. An alternative to `nights` — if both are given, this wins. Also accepted as
   * `check_out_date`.
   */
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
  /** One age (0-17) per child. */
  children_ages?: number[];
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
   * Vrbo / Expedia Group vacation-rental point-of-sale: `US` (vrbo.com, USD), `AU` (stayz.com.au,
   * AUD), `FR` (abritel.fr, EUR), `DE` (fewo-direkt.de, EUR), `NZ` (bookabach.co.nz, NZD).
   *
   * @default "US"
   */
  market?: 'AU' | 'DE' | 'FR' | 'NZ' | 'US' | (string & {});
}

/** Read full VS Code Marketplace extension metadata by publisher.name ID. */
export interface VsCodeMarketplaceExtRequest {
  /** Extension ID 'publisher.name' (e.g. 'ms-python.python') or Marketplace URL. */
  extension_id: string;
}

/** Search Visual Studio Code Marketplace extensions by keyword, category, and sort order. */
export interface VsCodeMarketplaceSearchRequest {
  /** Search keyword (e.g. 'python', 'copilot', 'linter'). */
  query?: string | null;
  /** Optional category (e.g. 'Programming Languages', 'AI', 'Themes', 'Debuggers'). */
  category?: string | null;
  /**
   * Sort order.
   *
   * @default "installs"
   */
  sort_by?: 'relevance' | 'installs' | 'rating' | 'updated' | 'published' | 'trending' | (string & {});
  /**
   * 1-based page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Extensions per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** One Walmart product, by item id or link. */
export interface WalmartProductRequest {
  /**
   * Walmart's item id: the number at the end of a walmart.com/ip/ link, or `item_id` from `POST
   * /v1/walmart/search`.
   */
  item_id?: string | null;
  /** A walmart.com/ip/ product link instead of `item_id`. */
  url?: string | null;
}

/**
 * One page (10) of Walmart reviews for an item.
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
 * Walmart product search.
 *
 * One page (~40) of items from Walmart's own store. Sponsored items come labelled in `sponsored`
 * rather than dropped.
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

/** Every seller's offer for one Walmart product. */
export interface WalmartSellersRequest {
  /**
   * Walmart's item id: the number at the end of a walmart.com/ip/ link, or `item_id` from `POST
   * /v1/walmart/search`.
   */
  item_id?: string | null;
  /** A walmart.com/ip/ product link instead of `item_id`. */
  url?: string | null;
}

/** Find the emails, phone numbers and social profile links a business publishes on its website. */
export interface WebsiteContactsRequest {
  /** Public website URL or domain (e.g. 'https://www.python.org' or 'stripe.com'). */
  url: string;
  /**
   * Check that each email's domain accepts mail (a DNS MX lookup).
   *
   * @default true
   */
  verify_emails?: boolean;
  /**
   * Maximum emails to return (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  max_emails?: number;
  /**
   * Maximum phone numbers to return (1-30).
   *
   * @default 10
   * @minimum 1
   * @maximum 30
   */
  max_phones?: number;
}

/** Search startup jobs, salaries, equity, and company metadata on Wellfound. */
export interface WellfoundJobsRequest {
  /**
   * Wellfound role name or slug (e.g. 'software-engineer', 'product-manager', 'data-scientist').
   *
   * @default "software-engineer"
   */
  role?: string;
  /**
   * Optional city or region name/slug (e.g. 'san-francisco', 'new-york', 'london'). Omit for
   * remote/global listings.
   */
  location?: string | null;
  /**
   * Result page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Maximum jobs to return per page (1-100).
   *
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Read a Wikipedia article summary, Wikidata QID, coordinates, and canonical URL. */
export interface WikipediaArticleRequest {
  /** Wikipedia page title (e.g. 'Python (programming language)') or full wikipedia.org URL. */
  page: string;
  /**
   * Wikipedia language subdomain (ignored when a full URL is provided).
   *
   * @default "en"
   */
  language?: string;
}

/** Search Wikipedia articles in any language edition. */
export interface WikipediaSearchRequest {
  /** Search keyword or topic (e.g. 'artificial intelligence', 'Marie Curie'). */
  query: string;
  /**
   * Wikipedia language subdomain (e.g. 'en', 'de', 'fr', 'es', 'ja').
   *
   * @default "en"
   */
  language?: string;
  /**
   * Zero-based offset for pagination (0-5000).
   *
   * @default 0
   * @minimum 0
   * @maximum 5000
   */
  offset?: number;
  /**
   * Articles per page (1-50).
   *
   * @default 20
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Search or browse the official WordPress.org Plugin Directory. */
export interface WordPressPluginsRequest {
  /** Plugin search keyword (e.g. `woocommerce`, `seo`, `analytics`). */
  query?: string | null;
  /** Browse feed when `query`/`tag` omitted: `popular`, `featured`, `new`, `updated`, `top-rated`. */
  browse?: string | null;
  /** WordPress.org plugin tag slug (e.g. `ecommerce`, `ai`, `security`). */
  tag?: string | null;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Plugins per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** List World Bank countries and regions with income classifications. */
export interface WorldBankCountriesRequest {
  /** Optional World Bank region code (e.g. 'ECS', 'NAC', 'EAS', 'LCN', 'SSF'). */
  region?: string | null;
  /** Optional income group code ('HIC', 'UMC', 'LMC', 'LIC'). */
  income_level?: string | null;
  /**
   * 1-based page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Countries per page (1-300).
   *
   * @default 100
   * @minimum 1
   * @maximum 300
   */
  limit?: number;
}

/** Fetch World Bank macroeconomic time-series observations for countries and an indicator. */
export interface WorldBankDataRequest {
  /** ISO2/ISO3 country code, semicolon list (e.g. 'US;GB;DE'), or 'all'. */
  country: string;
  /** World Bank indicator code (e.g. 'NY.GDP.MKTP.CD' GDP, 'SP.POP.TOTL' population). */
  indicator: string;
  /** Optional single year ('2024') or range ('2015:2025'). */
  date_range?: string | null;
  /**
   * 1-based page number (1-500).
   *
   * @default 1
   * @minimum 1
   * @maximum 500
   */
  page?: number;
  /**
   * Observations per page (1-500).
   *
   * @default 50
   * @minimum 1
   * @maximum 500
   */
  limit?: number;
}

/** List or search World Bank Open Data indicators. */
export interface WorldBankIndicatorsRequest {
  /** Optional keyword filter matching indicator ID, name, or source note. */
  query?: string | null;
  /** Optional World Bank topic ID (e.g. 3 Economy & Growth, 8 Health, 19 Climate Change). */
  topic_id?: number | null;
  /**
   * 1-based page number (1-1000).
   *
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  page?: number;
  /**
   * Indicators per page (1-200).
   *
   * @default 50
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/** Search startup & tech job listings on Welcome to the Jungle. */
export interface WttjJobsRequest {
  /** Job title, skill, or company keyword (e.g. `python`, `product manager`, `data engineer`). */
  query?: string | null;
  /** Optional 2-letter ISO country code (e.g. `FR`, `US`, `GB`, `DE`, `ES`). */
  country_code?: string | null;
  /**
   * Optional contract filter: `full_time`, `part_time`, `internship`, `apprenticeship`,
   * `freelance`, `temporary`.
   */
  contract_type?: string | null;
  /** Optional remote policy filter: `fulltime`, `partial`, `punctual`, `no`. */
  remote?: string | null;
  /**
   * Index locale: `en`, `fr`, `es`, `cs`, or `sk`.
   *
   * @default "en"
   */
  language?: string;
  /**
   * 1-based page number.
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Jobs per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** One page of a public account's tweets, newest first. */
export interface XTweetsRequest {
  /** An X handle (`@NASA`), handle or profile URL. */
  handle: string;
  /**
   * Tweets per page (1-100).
   *
   * @default 20
   * @minimum 1
   * @maximum 100
   */
  count?: number;
  /** `next_cursor` from a previous answer of this route. */
  cursor?: string | null;
}

/** One public X profile by handle or profile URL. */
export interface XUserRequest {
  /** An X handle (`@NASA`), handle or profile URL. */
  handle: string;
}

/** Search German, Austrian, and Swiss job listings with salary estimates on Xing. */
export interface XingJobsRequest {
  /** Job title, skill, or keyword to search on Xing (e.g. 'python', 'devops', 'product manager'). */
  keywords: string;
  /** Optional DACH city or region (e.g. 'Berlin', 'München', 'Zürich', 'Wien'). */
  location?: string | null;
  /**
   * Result page number (1-50).
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
  /**
   * Maximum jobs to return per page (1-50).
   *
   * @default 25
   * @minimum 1
   * @maximum 50
   */
  limit?: number;
}

/** Search Y Combinator startups by keyword, batch, industry, hiring status, and stage. */
export interface YCombinatorCompaniesRequest {
  /** Optional search keyword (e.g. 'ai', 'fintech', 'developer tools'). */
  query?: string | null;
  /** Optional YC batch filter (e.g. 'Fall 2026', 'Summer 2025', 'W24', 'S23'). */
  batch?: string | null;
  /** Optional YC industry facet (e.g. 'B2B', 'Fintech', 'Healthcare', 'Consumer'). */
  industry?: string | null;
  /** Filter to YC startups currently hiring (true/false). */
  is_hiring?: boolean | null;
  /** Filter to YC Top Companies (true/false). */
  top_company?: boolean | null;
  /** Optional company status ('Active', 'Public', 'Acquired', 'Inactive'). */
  status?: string | null;
  /**
   * Result page number (1-100).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
  /**
   * Maximum YC companies to return per page (1-100).
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

/** Fetch live stock quote and OHLCV chart history from Yahoo Finance. */
export interface YahooFinanceQuoteRequest {
  /** Stock/ETF/index ticker symbol (e.g. `AAPL`, `^GSPC`). */
  symbol: string;
  /**
   * Bar interval.
   *
   * @default "1d"
   */
  interval?: '1m' | '5m' | '15m' | '1h' | '1d' | '1wk' | '1mo' | (string & {});
  /**
   * Lookback range.
   *
   * @default "5d"
   */
  range?: '1d' | '5d' | '1mo' | '3mo' | '6mo' | '1y' | '5y' | 'max' | (string & {});
}

/** Yahoo organic web results, 7 a page. */
export interface YahooSearchRequest {
  /** Search query. */
  q: string;
  /**
   * Yahoo country site (two-letter code, default 'us'): results in that country's language and
   * index.
   */
  region?: Region | (string & {}) | null;
  /** Only pages from the past day (d), week (w) or month (m). */
  time?: 'd' | 'w' | 'm' | (string & {}) | null;
  /**
   * Result page (7 results a page).
   *
   * @default 1
   * @minimum 1
   * @maximum 100
   */
  page?: number;
}

/**
 * Yahoo! Travel (Yahoo!トラベル): every room and plan for one stay.
 *
 * Yahoo! Travel runs on the Ikyu platform: the same hotel numbers, and prices on the same basis
 * (JPY, consumption tax included, the booking's own points used at once; local taxes never
 * included).
 */
export interface YahooTravelRequest {
  /** First night of the stay, `YYYY-MM-DD`. */
  check_in: string;
  /** Departure date. An alternative to `nights` — if both are given, this wins. */
  check_out?: string | null;
  /**
   * Length of stay. Ignored when `check_out` is supplied.
   *
   * @default 1
   * @minimum 1
   * @maximum 14
   */
  nights?: number;
  /**
   * Adults in the one room quoted. Totals are for all of them.
   *
   * @default 2
   * @minimum 1
   * @maximum 9
   */
  adults?: number;
  /**
   * Hotel number (eight digits, `00000065`), or a hotel URL such as
   * `travel.yahoo.co.jp/00000065/`.
   */
  hotel_no: string;
}

/**
 * NOL (Yanolja): every room type and rate plan at one Korean stay.
 *
 * Prices are KRW for one room and the whole stay, as they go into the cart before coupons and
 * points. Domestic (Korean) stays only.
 */
export interface YanoljaRequest {
  /** NOL stay id, or its page URL (`nol.yanolja.com/stay/domestic/3000998`). */
  stay: string;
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
   * Adults in the one room quoted.
   *
   * @default 2
   * @minimum 1
   * @maximum 20
   */
  adults?: number;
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

/** Channels matching a keyword (search with the channel type). */
export interface YouTubeChannelsRequest {
  /** Search query, as typed in YouTube's box. */
  q: string;
  /** `next_page_token` from the previous answer of this route. It carries the query and the filters/sort, so send it alone (with `q` for search). */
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

/** One playlist's header and videos, one page at a time. */
export interface YouTubePlaylistRequest {
  /** A playlist id or any playlist URL (`playlist?list=…`). Required unless `page_token` is given. */
  playlist?: string | null;
  /** `next_page_token` from the previous answer of this route. It carries the query and the filters/sort, so send it alone (with `q` for search). */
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

/** Trending videos for one country, in YouTube's order. */
export interface YouTubeTrendingRequest {
  /**
   * Content country (`gl`), two letters.
   *
   * @default "US"
   */
  gl?: string;
  /**
   * Interface language YouTube localizes texts in (`hl`): relative dates, view-count wording,
   * caption track names. Counts parse to integers only for English-style numbers.
   *
   * @default "en"
   */
  hl?: string;
  /** `next_page_token` from the previous answer of this route. It carries the query and the filters/sort, so send it alone (with `q` for search). */
  page_token?: string | null;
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

/** One page (24) of Zalando search results. */
export interface ZalandoSearchRequest {
  /** Search terms, as typed into Zalando. */
  q: string;
  /**
   * Which Zalando site: GB (zalando.co.uk), DE, FR, IT, NL, ES, PL or SE. Prices are in that
   * site's currency.
   *
   * @default "GB"
   */
  market?: string;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 50
   */
  page?: number;
}

/** One public Zalo Official Account by URL, OA id or slug. */
export interface ZaloOaRequest {
  /**
   * A zalo.me OA URL (https://zalo.me/<slug-or-id>), a numeric Official Account id (10-24 digits)
   * or an OA slug. Personal numbers and group invite links are not public and answer
   * login_required.
   */
  target: string;
}

/**
 * ZenHotels: every room and rate at one hotel for one stay.
 *
 * Name the hotel with exactly one of `url` (a ZenHotels hotel page),
 * `hotel` (its slug) or `name` (+ `city`). `total` on each rate is the stay
 * for every room with the taxes the rate shows; taxes paid at the hotel are
 * listed in `taxes_at_hotel`.
 */
export interface ZenHotelsRequest {
  /** A ZenHotels hotel page (`.../mid7801627/<slug>/`). */
  url?: string | null;
  /** The hotel's slug, the last part of its URL. */
  hotel?: string | null;
  /**
   * Hotel name, looked up in ZenHotels' own search box; the first hotel is used and `resolved`
   * lists it with the others. Add `city`.
   */
  name?: string | null;
  /** With `name`: the city, sent with it. */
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
   * Adults in all rooms, spread over them (1 to 6 per room). Totals cover all.
   *
   * @default 2
   * @minimum 1
   * @maximum 36
   */
  adults?: number;
  /**
   * Rooms requested.
   *
   * @default 1
   * @minimum 1
   * @maximum 6
   */
  rooms?: number;
  /**
   * Currency of the totals (a code ZenHotels does not sell in is a 422).
   *
   * @default "USD"
   */
  currency?: string;
}

export interface ZillowPropertyRequest {
  /** A zillow.com property detail page URL. */
  url: string;
}

export interface ZillowSearchRequest {
  /** US location name, e.g. 'Chicago, IL'. Needed unless url is given. */
  location?: string | null;
  /** A zillow.com search page URL; overrides location. */
  url?: string | null;
  /**
   * Maximum listings to return.
   *
   * @default 40
   * @minimum 1
   * @maximum 200
   */
  limit?: number;
}

/** One page (25) of Zoopla listings, for sale or to rent. */
export interface ZooplaSearchRequest {
  /**
   * sale or rent.
   *
   * @default "sale"
   */
  mode?: string;
  /** Minimum price (GBP; per month for rent). */
  min_price?: number | null;
  /** Maximum price (GBP; per month for rent). */
  max_price?: number | null;
  /** Minimum bedrooms. */
  min_bedrooms?: number | null;
  /** Place name or postcode, resolved via Zoopla's own search box. Ignored when area is supplied. */
  location?: string | null;
  /** Zoopla area slug from its URLs, e.g. bristol or london/islington. */
  area?: string | null;
  /**
   * Result page.
   *
   * @default 1
   * @minimum 1
   * @maximum 40
   */
  page?: number;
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
  egress_geo_locked_ok?: boolean;
  price_insights_market_verified?: boolean;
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
  /** `price_mode: after_promotions` (the default): the calendar's price before promotions, whole currency units. */
  standard_price?: number | null;
  /** `after_promotions`: the crossed-out price Booking.com shows, when there is one. Null for a discount shown without a crossed-out price (see `on_promotion`). */
  original_price?: number | null;
  /** `after_promotions`: the night is discounted (a crossed-out price, or `price` more than 1% below `standard_price`). */
  on_promotion?: boolean;
  /** `after_promotions`: the discount in percent of the pre-promotion price; null when none. */
  discount_percent?: number | null;
  /** `after_promotions`: Booking.com's deal labels for the night, for example `Late Escape Deal`. */
  deal_badges?: string[];
  /** `after_promotions`: where `price` came from: `search` (the hotel's listing, after promotions), `rooms` (the room grid, for a single room that seats the party with `single_room`) or `calendar` (the listing could not price the night, so `price` is the pre-promotion calendar price). */
  price_source?: 'search' | 'rooms' | 'calendar' | null | null;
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
  /** Present with `price_mode: after_promotions` (the default). */
  after_promotions?: BookingCalendarResponseMetaAfterPromotions;
}

/** Present with `price_mode: after_promotions` (the default). */
export interface BookingCalendarResponseMetaAfterPromotions {
  nights_checked: number;
  priced_from_search: number;
  on_promotion: number;
  calendar_fallback: number;
  failed_calls: number;
}

/** One structured discount applied to a Booking.com rate plan. */
export interface BookingRoomDiscount {
  /** Booking.com discount category (for example `Targeted Rates`, `Genius` or `Deal`), when stated. */
  type?: string | null;
  /** Booking.com discount subtype (for example `mobile-discount`), when stated. */
  subtype?: string | null;
  /**
   * Human-readable discount label shown on the page (for example `Mobile-only price`), when
   * stated.
   */
  name?: string | null;
  /** Discount amount in the plan's `currency`, when stated. */
  amount?: number | null;
  /** Discount as a percentage of `original_price`, rounded to 1 decimal place, when derivable. */
  percent?: number | null;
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
   * payable total. `device: "mobile"` returns this total without an itemized
   * `taxes_and_fees_breakdown`.
   */
  taxes_and_fees?: number | null;
  /** ISO 4217 currency of `taxes_and_fees`, when stated. */
  taxes_and_fees_currency?: string;
  /**
   * Itemized excluded taxes and fees when Booking.com lists them on `device: "desktop"`. Omitted
   * on `device: "mobile"`, which returns only the `taxes_and_fees` total.
   */
  taxes_and_fees_breakdown?: BookingRoomRatePlanTaxesAndFeesBreakdownItem[];
  /** Crossed-out pre-discount price, when shown. */
  original_price?: number | null;
  /** `POST /v1/ota/booking/rooms/calendar`: the plan is discounted. */
  on_promotion?: boolean;
  /** `POST /v1/ota/booking/rooms/calendar`: the discount in percent of the pre-promotion price; null when none. */
  discount_percent?: number | null;
  /**
   * Where `price` was read: `page_json` (the desktop page's price data), `grid` (desktop room
   * table, hotel currency equals requested), `mobile_html` (mobile room cards when `device:
   * "mobile"`), `partner_display` (Partner Offer row), `grid_unverified`, or null when unpriced.
   */
  price_source?: 'page_json' | 'grid' | 'mobile_html' | 'partner_display' | 'grid_unverified' | null | null;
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
   * True only when Booking.com explicitly labels the plan with a mobile-only discount (for example
   * `Mobile-only price`); never inferred from a price difference alone.
   */
  mobile_rate: boolean;
  /**
   * Structured discounts applied to this rate plan, normalized from Booking.com's discount data
   * (empty array when none).
   */
  discounts: BookingRoomDiscount[];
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

export interface BookingRoomRatePlanTaxesAndFeesBreakdownItem {
  /** Charge label from Booking.com. */
  name: string;
  /** Charge amount in `currency`. */
  amount: number;
  /** ISO 4217 code, per plan. */
  currency: string;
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
  /** Browser profile used for the Booking.com page (`desktop` or `mobile`). */
  device: 'desktop' | 'mobile';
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
  /** False when the page came back without a populated room grid or mobile room cards. */
  rendered?: boolean;
  /** Whether room size / occupancy enrichment was available. */
  catalogue_from_graphql?: boolean;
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

export interface BookingRoomsCalendarDate {
  check_in: string;
  check_out?: string;
  nights?: number;
  available: boolean;
  /** `available`, `sold_out`, `no_single_room` (`single_room` is true and no room seats the party) or `error`. */
  availability: string;
  currency: string;
  /** Lowest payable price after promotions among plans that seat the party. */
  cheapest_rate?: number | null;
  /** The crossed-out price of that plan, when shown. */
  cheapest_original_price?: number | null;
  /**
   * The calendar's price before promotions for that night, when the pre-check ran (`nights` 1,
   * `days` over 3).
   */
  standard_price?: number | null;
  on_promotion?: boolean;
  discount_percent?: number | null;
  /** How `cheapest_rate` was chosen. */
  cheapest_rate_basis?: string;
  room_count?: number;
  rooms: BookingRoomsCalendarDateRoomsItem[];
}

export interface BookingRoomsCalendarDateRoomsItem {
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

/** Response of `POST /v1/ota/booking/rooms/calendar`. */
export interface BookingRoomsCalendarResponse {
  search_parameters: BookingRoomsCalendarResponseSearchParameters;
  property: BookingRoomsCalendarResponseProperty;
  dates: BookingRoomsCalendarDate[];
  unavailable_dates: string[];
  meta: BookingRoomsCalendarResponseMeta;
}

export interface BookingRoomsCalendarResponseSearchParameters {
  pagename: string;
  country: string;
  start_date: string;
  days: number;
  nights: number;
  currency: string;
  adults: number;
  rooms: number;
  country_market?: string | null;
  single_room: boolean;
}

export interface BookingRoomsCalendarResponseProperty {
  pagename: string;
  hotel_id?: string | null;
  name?: string | null;
}

export interface BookingRoomsCalendarResponseMeta {
  source: 'booking';
  collection_id: string;
  observed_at: string;
  calls: number;
  elapsed_s: number;
  /** Dates in the range. */
  dates: number;
  /** Dates whose rooms were read: the ones billed. */
  fetched_dates: number;
  priced_dates: number;
  on_promotion_dates: number;
  failed_dates: number;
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

export interface TrivagoOffer {
  /** The partner selling the deal (Booking.com, Expedia, the hotel ...). */
  provider: string;
  /** Trivago's id for the partner. */
  provider_id?: number | null;
  /** The partner's room and rate name. */
  room_name?: string | null;
  /** Trivago's room category, e.g. `standard`, `deluxe`, `suite`. */
  room_category?: string | null;
  /**
   * The stay for every room as Trivago shows it in the market: before taxes in the US, all-in in
   * Europe. Whole units.
   */
  price?: number | null;
  /** The stay for every room with taxes and fees, as the partner reported them to Trivago. */
  total?: number | null;
  price_per_night?: number | null;
  total_per_night?: number | null;
  /** The crossed-out price, when Trivago shows one. */
  strikethrough_price?: number | null;
  currency: string;
  /** ISO timestamp, when the deal states one. */
  free_cancellation_until?: string | null;
  pay_at_property: boolean;
  /** Trivago's deal terms in the market's language, e.g. `Breakfast included`, `Free cancellation`. */
  attributes: string[];
  /** Trivago's own deal flags, e.g. `GLOBAL_OTA`, `CHAMPION_DEAL`. */
  flags: string[];
  /** Trivago's forwarding link to the partner's page. */
  link?: string | null;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

/** Response of `POST /v1/ota/trivago`. */
export interface TrivagoResponse {
  search_parameters: TrivagoResponseSearchParameters;
  property: TrivagoResponseProperty;
  offers: TrivagoOffer[];
  /** Present when the hotel was named: the Trivago hotel used. */
  resolved?: TrivagoResponseResolved;
  meta: TrivagoResponseMeta;
}

export interface TrivagoResponseSearchParameters {
  engine: 'trivago_property';
  hotel_id: number;
  check_in_date: string;
  check_out_date: string;
  nights: number;
  adults: number;
  rooms: number;
  market: string;
  currency: string;
}

export interface TrivagoResponseProperty {
  hotel_id: number;
  name: string;
  location?: string | null;
  stars?: number | null;
  /** The hotel's Trivago page. */
  url?: string | null;
  /** Cheapest offer's `total_per_night`. */
  price_per_night?: number | null;
  /** Cheapest offer's all-in `total`. */
  total?: number | null;
  /** That offer's `price`, as the market shows it. */
  lead_price?: number | null;
  /** That offer's partner. */
  provider?: string | null;
  currency: string;
  /** False when Trivago was still searching after the wait. */
  complete: boolean;
  availability: 'available' | 'sold_out' | 'error';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
}

/** Present when the hotel was named: the Trivago hotel used. */
export interface TrivagoResponseResolved {
  matched_from: 'name';
  hotel_id: number;
  name?: string | null;
  location?: string | null;
  candidates: TrivagoResponseResolvedCandidatesItem[];
}

export interface TrivagoResponseResolvedCandidatesItem {
  hotel_id: number;
  name?: string | null;
  location?: string | null;
}

export interface TrivagoResponseMeta {
  source: 'trivago';
  collection_id: string;
  observed_at: string;
  nights: number;
  elapsed_s: number;
  offers: number;
  /** Distinct partners among the offers. */
  providers: number;
  polls: number;
  notes: string;
}

export interface ZenHotelsRatePlan {
  /** ZenHotels' rate hash; it changes on every search. */
  rate_id: string;
  room_code: string;
  /** Room and bedding, as the site names it. */
  name: string;
  /** Nightly average of `total`. */
  price?: number | null;
  /** The stay for every room, with the taxes in `taxes_included`. */
  total?: number | null;
  /** `total` plus `taxes_at_hotel`, when all are in the stay's currency; else null. */
  total_with_hotel_taxes?: number | null;
  currency: string;
  /** Taxes inside `total`. */
  taxes_included: ZenHotelsRatePlanTaxesIncludedItem[];
  /** Taxes paid at the hotel, not in `total`; sometimes in the hotel's own currency. */
  taxes_at_hotel: ZenHotelsRatePlanTaxesAtHotelItem[];
  /** ZenHotels' meal codes, e.g. `nomeal`, `breakfast`. */
  meal: string[];
  /** ISO timestamp, when free cancellation is offered. */
  free_cancellation_before?: string | null;
  pay_at_hotel: boolean;
  /** Rooms left, when the site says. */
  remaining?: number | null;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

export interface ZenHotelsRatePlanTaxesIncludedItem {
  /** e.g. `vat`, `city_tax`, `resort_fee`. */
  name: string;
  amount?: number | null;
  currency: string;
}

export interface ZenHotelsRatePlanTaxesAtHotelItem {
  /** e.g. `vat`, `city_tax`, `resort_fee`. */
  name: string;
  amount?: number | null;
  currency: string;
}

export interface ZenHotelsRoom {
  name: string;
  room_code: string;
  available: boolean;
  cheapest_price?: number | null;
  rate_plans: ZenHotelsRatePlan[];
}

/** Response of `POST /v1/ota/zenhotels`. */
export interface ZenHotelsResponse {
  search_parameters: ZenHotelsResponseSearchParameters;
  property: ZenHotelsResponseProperty;
  /** Present when the hotel was named: the ZenHotels hotel used. */
  resolved: ZenHotelsResponseResolved;
  meta: ZenHotelsResponseMeta;
}

export interface ZenHotelsResponseSearchParameters {
  engine: 'zenhotels_property';
  /** The hotel slug. */
  hotel: string;
  check_in_date: string;
  check_out_date: string;
  nights: number;
  adults: number;
  rooms: number;
  currency: string;
}

export interface ZenHotelsResponseProperty {
  /** The hotel slug. */
  property_id: string;
  master_id?: number | null;
  /** Set when the hotel was named. */
  name?: string | null;
  /** The hotel's ZenHotels page. */
  url?: string | null;
  /** Cheapest rate's nightly average. */
  price_per_night?: number | null;
  /** Cheapest rate's `total`. */
  total?: number | null;
  total_with_hotel_taxes?: number | null;
  taxes_at_hotel: ZenHotelsResponsePropertyTaxesAtHotelItem[];
  currency: string;
  sold_out: boolean;
  availability: 'available' | 'sold_out';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: ZenHotelsRoom[];
}

export interface ZenHotelsResponsePropertyTaxesAtHotelItem {
  /** e.g. `vat`, `city_tax`, `resort_fee`. */
  name: string;
  amount?: number | null;
  currency: string;
}

/** Present when the hotel was named: the ZenHotels hotel used. */
export interface ZenHotelsResponseResolved {
  matched_from: 'name';
  slug: string;
  master_id?: number | null;
  name?: string | null;
  city?: string | null;
  country_code?: string | null;
  address?: string | null;
  place?: string | null;
  candidates: ZenHotelsResponseResolvedCandidatesItem[];
}

export interface ZenHotelsResponseResolvedCandidatesItem {
  slug: string;
  master_id?: number | null;
  name?: string | null;
  city?: string | null;
  country_code?: string | null;
  address?: string | null;
  place?: string | null;
}

export interface ZenHotelsResponseMeta {
  source: 'zenhotels';
  collection_id: string;
  observed_at: string;
  nights: number;
  adults: number;
  elapsed_s: number;
  total_rate_plans: number;
  notes: string;
}

export interface YanoljaRatePlan {
  plan_id: string;
  room_code: string;
  /** Room type and plan name, in Korean. */
  name: string;
  use_type: 'overnight' | 'day_use';
  /** Nightly average of `total`. */
  price?: number | null;
  /** KRW for one room and the whole stay, before coupons and points; null when not bookable. */
  total?: number | null;
  /** Before NOL's own discount. */
  list_total?: number | null;
  currency: 'KRW';
  bookable: boolean;
  /**
   * NOL's reason when not bookable, e.g. `NOT_SERVICED_INVENTORY` (sold out),
   * `MAX_CAPACITY_EXCEEDED`.
   */
  unavailable_reason?: string | null;
  /** NOL's cancellation wording, in Korean. */
  cancel_policy?: string | null;
  member_only: boolean;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

export interface YanoljaRoom {
  name: string;
  room_code: string;
  standard_capacity?: number | null;
  max_capacity?: number | null;
  available: boolean;
  cheapest_price?: number | null;
  rate_plans: YanoljaRatePlan[];
}

/** Response of `POST /v1/ota/yanolja`. */
export interface YanoljaResponse {
  search_parameters: YanoljaResponseSearchParameters;
  property: YanoljaResponseProperty;
  meta: YanoljaResponseMeta;
}

export interface YanoljaResponseSearchParameters {
  engine: 'yanolja_property';
  stay_id: string;
  check_in_date: string;
  check_out_date: string;
  nights: number;
  adults: number;
}

export interface YanoljaResponseProperty {
  /** The NOL stay id. */
  property_id: string;
  name?: string | null;
  /** e.g. `HOTEL`, `PENSION`. */
  category?: string | null;
  url: string;
  /** Cheapest bookable overnight plan's nightly average. */
  price_per_night?: number | null;
  /** That plan's `total`. */
  total?: number | null;
  currency: 'KRW';
  sold_out: boolean;
  availability: 'available' | 'sold_out';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: YanoljaRoom[];
}

export interface YanoljaResponseMeta {
  source: 'yanolja';
  collection_id: string;
  observed_at: string;
  nights: number;
  adults: number;
  elapsed_s: number;
  total_rate_plans: number;
  notes: string;
}

/** Response of `POST /v1/ota/lastminute`. */
export interface LastminuteResponse {
  search_parameters: LastminuteResponseSearchParameters;
  property: LastminuteResponseProperty;
  meta: LastminuteResponseMeta;
}

export interface LastminuteResponseSearchParameters {
  engine: 'lastminute_property';
  hotel_id: string;
  /** The hotel's city code, e.g. `TOR-5370`. */
  destination: string;
  check_in_date: string;
  check_out_date: string;
  nights: number;
  adults: number;
}

export interface LastminuteResponseProperty {
  /** The lastminute.com hotel id. */
  property_id: string;
  name?: string | null;
  city?: string | null;
  country_code?: string | null;
  stars?: number | null;
  url?: string | null;
  destination: string;
  /** `total` divided by the nights. */
  price_per_night?: number | null;
  /** The stay for one room as the deal card shows it; null when sold out. */
  total?: number | null;
  /** The crossed-out price. */
  strikethrough_total?: number | null;
  currency: 'GBP';
  free_cancellation: boolean;
  pay_later: boolean;
  sold_out: boolean;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  availability: 'available' | 'sold_out';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
}

export interface LastminuteResponseMeta {
  source: 'lastminute';
  collection_id: string;
  observed_at: string;
  nights: number;
  adults: number;
  polls: number;
  elapsed_s: number;
  notes: string;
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

export interface RakutenRatePlan {
  plan_id: string;
  room_code: string;
  /** The stay before consumption tax, when shown. */
  total_before_tax?: number | null;
  /** Member nightly price, when the plan has one. */
  member_price?: number | null;
  /** Payment terms, in Japanese. */
  payment?: string | null;
  /** Rooms left, when the site says. */
  remaining?: number | null;
  /** Cancellation terms, in Japanese. */
  cancellation?: string | null;
  /** Plan name, in Japanese. */
  name: string;
  /** Nightly average of `total_tax_included`. */
  price?: number | null;
  /** The whole stay for one room, JPY, consumption tax included. */
  total_tax_included?: number | null;
  currency: 'JPY';
  /** The site's own meal wording. */
  meal?: string | null;
  /** Points the plan earns. */
  points?: number | null;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

export interface RakutenRoom {
  /** Room category, in Japanese. */
  category?: string | null;
  /** Size and occupancy as the site states them. */
  size_capacity?: string | null;
  name: string;
  room_code: string;
  available: boolean;
  cheapest_price?: number | null;
  rate_plans: RakutenRatePlan[];
}

/** Response of `POST /v1/ota/rakuten`. */
export interface RakutenResponse {
  search_parameters: RakutenResponseSearchParameters;
  property: RakutenResponseProperty;
  meta: RakutenResponseMeta;
}

export interface RakutenResponseSearchParameters {
  engine: 'rakuten_property';
  hotel_no: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
}

export interface RakutenResponseProperty {
  /** The hotel number. */
  property_id: string;
  name?: string | null;
  /** Cheapest plan's nightly average. */
  price_per_night?: number | null;
  /** Cheapest plan's whole stay. */
  total_tax_included?: number | null;
  currency: 'JPY';
  sold_out: boolean;
  availability: 'available' | 'sold_out';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: RakutenRoom[];
}

export interface RakutenResponseMeta {
  source: 'rakuten';
  collection_id: string;
  observed_at: string;
  nights: number;
  adults: number;
  elapsed_s: number;
  total_rate_plans: number;
  /** Always false. */
  comparable_across_markets: boolean;
  notes: string;
}

export interface JalanRatePlan {
  plan_code: string;
  room_code: string;
  /** The struck-through total during a sale. */
  regular_total?: number | null;
  /** The cheapest night per adult. */
  price_per_adult?: number | null;
  /** Rooms left, when the site says. */
  remaining?: number | null;
  /** The site's plan badges, in Japanese. */
  labels: string[];
  /** Plan name, in Japanese. */
  name: string;
  /** Nightly average of `total_tax_included`. */
  price?: number | null;
  /** The whole stay for one room, JPY, consumption tax and service charge included. */
  total_tax_included?: number | null;
  currency: 'JPY';
  /** The site's own meal wording. */
  meal?: string | null;
  /** Points the plan earns. */
  points?: number | null;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

export interface JalanRoom {
  /** Room type, in Japanese. */
  room_type?: string | null;
  name: string;
  room_code: string;
  available: boolean;
  cheapest_price?: number | null;
  rate_plans: JalanRatePlan[];
}

/** Response of `POST /v1/ota/jalan`. */
export interface JalanResponse {
  search_parameters: JalanResponseSearchParameters;
  property: JalanResponseProperty;
  meta: JalanResponseMeta;
}

export interface JalanResponseSearchParameters {
  engine: 'jalan_property';
  hotel_no: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
}

export interface JalanResponseProperty {
  /** The hotel number. */
  property_id: string;
  name?: string | null;
  /** Cheapest plan's nightly average. */
  price_per_night?: number | null;
  /** Cheapest plan's whole stay. */
  total_tax_included?: number | null;
  currency: 'JPY';
  sold_out: boolean;
  availability: 'available' | 'sold_out';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: JalanRoom[];
}

export interface JalanResponseMeta {
  source: 'jalan';
  collection_id: string;
  observed_at: string;
  nights: number;
  adults: number;
  elapsed_s: number;
  total_rate_plans: number;
  /** Always false. */
  comparable_across_markets: boolean;
  notes: string;
}

export interface IkyuRatePlan {
  plan_id: string;
  room_code: string;
  /** The same stay without the booking's points. */
  total_without_points?: number | null;
  /** The stay before the site's own discount. */
  list_total?: number | null;
  /** Rooms left, when the site says. */
  remaining?: number | null;
  /** Points as a percentage of the stay. */
  point_rate?: number | null;
  /** Set on plans limited to a member rank. */
  member_rank?: string | null;
  /** Plan name, in Japanese. */
  name: string;
  /** Nightly average of `total_tax_included`. */
  price?: number | null;
  /** The whole stay for one room, JPY, consumption tax included, the booking's points used at once. */
  total_tax_included?: number | null;
  currency: 'JPY';
  /** The site's own meal wording. */
  meal?: string | null;
  /** Points the plan earns. */
  points?: number | null;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

export interface IkyuRoom {
  /** Room type, in Japanese. */
  room_type?: string | null;
  /** Guests the room takes, e.g. `1-2`. */
  capacity?: string | null;
  /** Room size in square metres. */
  size_m2?: number | null;
  name: string;
  room_code: string;
  available: boolean;
  cheapest_price?: number | null;
  rate_plans: IkyuRatePlan[];
}

/** Response of `POST /v1/ota/ikyu`. */
export interface IkyuResponse {
  search_parameters: IkyuResponseSearchParameters;
  property: IkyuResponseProperty;
  meta: IkyuResponseMeta;
}

export interface IkyuResponseSearchParameters {
  engine: 'ikyu_property';
  hotel_no: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
}

export interface IkyuResponseProperty {
  /** The hotel number. */
  property_id: string;
  name?: string | null;
  /** Cheapest plan's nightly average. */
  price_per_night?: number | null;
  /** Cheapest plan's whole stay. */
  total_tax_included?: number | null;
  currency: 'JPY';
  sold_out: boolean;
  availability: 'available' | 'sold_out';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: IkyuRoom[];
}

export interface IkyuResponseMeta {
  source: 'ikyu';
  collection_id: string;
  observed_at: string;
  nights: number;
  adults: number;
  elapsed_s: number;
  total_rate_plans: number;
  /** Always false. */
  comparable_across_markets: boolean;
  notes: string;
}

export interface YahooTravelRatePlan {
  plan_id: string;
  room_code: string;
  /** The same stay without the booking's points. */
  total_without_points?: number | null;
  /** The stay before the site's own discount. */
  list_total?: number | null;
  /** Rooms left, when the site says. */
  remaining?: number | null;
  /** Points as a percentage of the stay. */
  point_rate?: number | null;
  /** Set on plans limited to a member rank. */
  member_rank?: string | null;
  /** Plan name, in Japanese. */
  name: string;
  /** Nightly average of `total_tax_included`. */
  price?: number | null;
  /** The whole stay for one room, JPY, consumption tax included, the booking's points used at once. */
  total_tax_included?: number | null;
  currency: 'JPY';
  /** The site's own meal wording. */
  meal?: string | null;
  /** Points the plan earns. */
  points?: number | null;
  rate_code?: string | null;
  rate_category: string;
  rate_category_source?: string | null;
  refundable?: boolean | null;
  meal_plan?: string | null;
  rate_code_scope?: string | null;
  provenance: RateProvenance;
}

export interface YahooTravelRoom {
  /** Room type, in Japanese. */
  room_type?: string | null;
  /** Guests the room takes, e.g. `1-2`. */
  capacity?: string | null;
  /** Room size in square metres. */
  size_m2?: number | null;
  name: string;
  room_code: string;
  available: boolean;
  cheapest_price?: number | null;
  rate_plans: YahooTravelRatePlan[];
}

/** Response of `POST /v1/ota/yahoo_travel`. */
export interface YahooTravelResponse {
  search_parameters: YahooTravelResponseSearchParameters;
  property: YahooTravelResponseProperty;
  meta: YahooTravelResponseMeta;
}

export interface YahooTravelResponseSearchParameters {
  engine: 'yahoo_travel_property';
  hotel_no: string;
  check_in_date: string;
  check_out_date: string;
  adults: number;
}

export interface YahooTravelResponseProperty {
  /** The hotel number. */
  property_id: string;
  name?: string | null;
  /** Cheapest plan's nightly average. */
  price_per_night?: number | null;
  /** Cheapest plan's whole stay. */
  total_tax_included?: number | null;
  currency: 'JPY';
  sold_out: boolean;
  availability: 'available' | 'sold_out';
  is_soldout?: boolean | null;
  availability_reason?: string | null;
  min_length_of_stay?: number | null;
  /** Provenance of the cheapest priced row; null when nothing priced. */
  provenance?: RateProvenance | null;
  rooms: YahooTravelRoom[];
}

export interface YahooTravelResponseMeta {
  source: 'yahoo_travel';
  collection_id: string;
  observed_at: string;
  nights: number;
  adults: number;
  elapsed_s: number;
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
  rakuten: OtaSourceCapability;
  jalan: OtaSourceCapability;
  ikyu: OtaSourceCapability;
  yahoo_travel: OtaSourceCapability;
  trivago: OtaSourceCapability;
  zenhotels: OtaSourceCapability;
  yanolja: OtaSourceCapability;
  lastminute: OtaSourceCapability;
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
  source_url: string;
  booking_url: string;
  collection_id: string;
  observed_at: string;
  /** The booking page's own property id (may be empty). */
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
  /** The route that answered: `/v1/official`. */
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

/** One alternative candidate domain returned alongside the primary match. */
export interface CompanyDomainAlternative {
  /** Candidate apex domain (e.g. `stripes.co`). */
  domain: string;
  /** Canonical HTTPS website URL for the candidate domain. */
  website: string;
  /** Matched company name for this candidate. */
  company_name: string;
  /** Match confidence score between 0.0 and 1.0. */
  confidence: number;
  /** Optional company logo URL. */
  logo?: string | null;
}

/** Response of `POST /v1/company/domain`. */
export interface CompanyDomainResponse {
  search_parameters: CompanyDomainResponseSearchParameters;
  /** Resolved canonical apex domain (e.g. `stripe.com`). */
  domain: string;
  /** Canonical HTTPS website URL (e.g. `https://stripe.com`). */
  website: string;
  /** Matched canonical company name. */
  company_name: string;
  /** Match confidence score between 0.0 and 1.0. */
  confidence: number;
  /** Optional company logo URL. */
  logo?: string | null;
  /** Ranked alternative candidate domains, up to `limit`. */
  alternatives: CompanyDomainAlternative[];
}

export interface CompanyDomainResponseSearchParameters {
  /** Public route path (`/v1/company/domain`). */
  engine: string;
  /** Requested company name. */
  company_name: string;
  /** Optional two-letter ISO country hint. */
  country?: string | null;
  /** Maximum number of alternative candidates requested. */
  limit: number;
}

/** Author metadata extracted from a public LinkedIn post. */
export interface LinkedInPostAuthor {
  /** Author display name (person or organization). */
  name?: string | null;
  /** Author headline or follower count line. */
  headline?: string | null;
  /** Canonical LinkedIn profile or company URL. */
  url?: string | null;
  /** Author avatar or company logo URL. */
  profile_picture?: string | null;
  /** Author entity type (`person` or `company`). */
  type?: 'person' | 'company' | null | null;
}

/** One media attachment on a LinkedIn post. */
export interface LinkedInPostMedia {
  /** Attachment kind. */
  type: 'image' | 'video' | 'article' | 'document';
  /** Media, article, or document URL. */
  url?: string | null;
  /** Media title, alt text, or article headline. */
  title?: string | null;
  /** Preview thumbnail image URL when present. */
  thumbnail?: string | null;
}

/** One visible sample comment on a public LinkedIn post. */
export interface LinkedInPostComment {
  /** Commenter display name. */
  author_name?: string | null;
  /** Commenter LinkedIn profile URL. */
  author_url?: string | null;
  /** Comment body text. */
  text?: string | null;
  /** ISO-8601 timestamp or relative publication date. */
  published_at?: string | null;
}

/** Normalized public LinkedIn post. */
export interface LinkedInPost {
  /** Canonical LinkedIn post URN (e.g. `urn:li:activity:...`). */
  urn?: string | null;
  /** Canonical LinkedIn post URL. */
  url: string;
  /** Full post commentary text. */
  text?: string | null;
  /** ISO-8601 publication timestamp when available. */
  published_at?: string | null;
  author: LinkedInPostAuthor;
  /** Total reaction count shown on the post. */
  reactions_count?: number | null;
  /** Total comment count shown on the post. */
  comments_count?: number | null;
  /** Total repost count shown on the post. */
  reposts_count?: number | null;
  /** Attached images, videos, shared articles or documents. */
  media: LinkedInPostMedia[];
  /** Hashtags referenced in the post. */
  hashtags: string[];
  /** Visible sample comments returned with the public post. */
  comments: LinkedInPostComment[];
}

/** Response of `POST /v1/linkedin/post`. */
export interface LinkedInPostResponse {
  search_parameters: LinkedInPostResponseSearchParameters;
  post: LinkedInPost;
}

export interface LinkedInPostResponseSearchParameters {
  /** Public route path (`/v1/linkedin/post`). */
  engine: string;
  /** Requested LinkedIn post URL. */
  url: string;
}

/** One public LinkedIn employee profile record. */
export interface LinkedInEmployee {
  /** Employee display name. */
  name: string;
  /** Parsed job title or role. */
  title?: string | null;
  /** Matched company name. */
  company?: string | null;
  /** Reported city, region, or country. */
  location?: string | null;
  /** Canonical LinkedIn member profile URL (`https://www.linkedin.com/in/<handle>`). */
  linkedin_url: string;
  /** Profile headline text. */
  headline?: string | null;
  /** Indexed profile snippet text. */
  snippet?: string | null;
}

/** Response of `POST /v1/linkedin/employees`. */
export interface LinkedInEmployeesResponse {
  search_parameters: LinkedInEmployeesResponseSearchParameters;
  /** Deduplicated public employee profiles matching the company. */
  employees: LinkedInEmployee[];
  /** Number of employee records returned on this page. */
  count: number;
  /** 1-based page number returned. */
  page: number;
  /** True when more matching employee profiles are likely available on later pages. */
  has_more: boolean;
  meta: LinkedInEmployeesResponseMeta;
}

export interface LinkedInEmployeesResponseSearchParameters {
  /** Public route path (`/v1/linkedin/employees`). */
  engine: string;
  /** Company name filter. */
  company_name?: string | null;
  /** Company domain filter. */
  domain?: string | null;
  /** LinkedIn company page URL filter. */
  linkedin_url?: string | null;
  /** Optional job title filter. */
  title?: string | null;
  /** Optional location filter. */
  location?: string | null;
  /** Requested maximum employees per page (1-50). */
  limit: number;
  /** Requested 1-based results page (1-20). */
  page: number;
}

export interface LinkedInEmployeesResponseMeta {
  source: string;
  /** Result pages fetched to assemble this page. */
  pages_fetched: number;
  /** Elapsed time in seconds. */
  elapsed_s: number;
}

/** One candidate public professional profile returned by people search. */
export interface PeopleSearchCandidate {
  /** Candidate display name. */
  full_name: string;
  /** Parsed given name. */
  first_name?: string | null;
  /** Parsed family name. */
  last_name?: string | null;
  /** Public profile handle from the canonical profile URL. */
  public_identifier: string;
  /** Canonical public professional profile URL (`https://www.linkedin.com/in/<handle>`). */
  profile_url: string;
  /** Canonical LinkedIn profile URL (`https://www.linkedin.com/in/<handle>`). */
  linkedin_url: string;
  /** Profile headline text. */
  headline?: string | null;
  /** Parsed job title or role. */
  title?: string | null;
  /** Parsed company name. */
  company?: string | null;
  /** Parsed company name (alias of `company`). */
  company_name?: string | null;
  /** Reported city, region, or country. */
  location?: string | null;
  /** Short bio or about excerpt when derivable from the snippet. */
  about?: string | null;
  /** Indexed profile snippet text. */
  snippet?: string | null;
}

/** Response of `POST /v1/people/search`. */
export interface PeopleSearchResponse {
  search_parameters: PeopleSearchResponseSearchParameters;
  /** Deduplicated public professional profile candidates matching the requested name. */
  people: PeopleSearchCandidate[];
  /** Number of candidate profiles returned on this page. */
  count: number;
  /** 1-based page number returned. */
  page: number;
  /** True when more matching candidate profiles are likely available on later pages. */
  has_more: boolean;
  meta: PeopleSearchResponseMeta;
}

export interface PeopleSearchResponseSearchParameters {
  /** Public route path (`/v1/people/search`). */
  engine: string;
  /** Requested full name. */
  name?: string | null;
  /** Requested first name. */
  first_name?: string | null;
  /** Requested last name. */
  last_name?: string | null;
  /** Optional location filter. */
  location?: string | null;
  /** Optional job title or role filter. */
  title?: string | null;
  /** Optional company name hint. */
  company?: string | null;
  /** Requested maximum candidate profiles per page (1-50). */
  limit: number;
  /** Requested 1-based results page (1-20). */
  page: number;
}

export interface PeopleSearchResponseMeta {
  source: string;
  /** Result pages fetched to assemble this page. */
  pages_fetched: number;
  /** Elapsed time in seconds. */
  elapsed_s: number;
}

/** Airport metadata returned by FlightStats. */
export interface FlightStatsAirportInfo {
  /** FlightStats airport code. */
  code?: string | null;
  /** 3-letter IATA airport code. */
  iata?: string | null;
  /** 4-letter ICAO airport code. */
  icao?: string | null;
  /** Full airport name. */
  name?: string | null;
  /** City served by the airport. */
  city?: string | null;
  /** State or province code when applicable. */
  state?: string | null;
  /** 2-letter ISO country code. */
  country?: string | null;
  /** IANA timezone name. */
  timezone?: string | null;
  /** Whether the airport is active. */
  active?: boolean | null;
}

/** One flight entry on a FlightStats airport board or route schedule. */
export interface FlightStatsBoardFlight {
  /** FlightStats numeric flight id. */
  flight_id?: number | null;
  /** Airline IATA/ICAO/FS code. */
  carrier_code?: string | null;
  /** Airline display name. */
  carrier_name?: string | null;
  /** Flight number. */
  flight_number?: string | null;
  /** Combined carrier code and flight number. */
  flight_code?: string | null;
  /** True when marketed as a codeshare flight. */
  is_codeshare: boolean;
  /** Operating carrier note for codeshare flights. */
  operated_by?: string | null;
  /** UTC sort timestamp in ISO-8601 format. */
  sort_time_utc?: string | null;
  /** Scheduled local departure time in 24-hour format. */
  departure_time_24?: string | null;
  /** Scheduled local departure time in 12-hour AM/PM format. */
  departure_time_ampm?: string | null;
  /** Scheduled local arrival time in 24-hour format. */
  arrival_time_24?: string | null;
  /** Scheduled local arrival time in 12-hour AM/PM format. */
  arrival_time_ampm?: string | null;
  /** Origin (on arrivals) or destination (on departures) airport code. */
  other_airport_code?: string | null;
  /** Origin or destination city name. */
  other_airport_city?: string | null;
  /** Origin airport code (present on arrivals boards). */
  origin_airport_code?: string | null;
  /** Origin city (present on arrivals boards). */
  origin_city?: string | null;
  /** Destination airport code (present on departures boards). */
  destination_airport_code?: string | null;
  /** Destination city (present on departures boards). */
  destination_city?: string | null;
  /** FlightStats flight tracker detail URL. */
  url?: string | null;
}

/** Response of `POST /v1/flightstats/airport`. */
export interface FlightStatsAirportResponse {
  search_parameters: FlightStatsAirportResponseSearchParameters;
  /** FlightStats board URL queried. */
  source_url: string;
  /** Board heading title. */
  title?: string | null;
  /** Display date label for the board. */
  date_label?: string | null;
  airport?: FlightStatsAirportInfo | null;
  /** Total matching flights in the window before applying `limit`. */
  total_flights: number;
  /** Number of flights returned. */
  count: number;
  /** Flights on the airport board. */
  flights: FlightStatsBoardFlight[];
}

export interface FlightStatsAirportResponseSearchParameters {
  engine: string;
  /** Board direction (`arrivals` or `departures`). */
  board: string;
  /** Normalized airport code. */
  airport: string;
  date?: string | null;
  hour?: number | null;
  include_codeshares: boolean;
  carrier?: string | null;
  limit: number;
}

/** Response of `POST /v1/flightstats/route`. */
export interface FlightStatsRouteResponse {
  search_parameters: FlightStatsRouteResponseSearchParameters;
  /** FlightStats route URL queried. */
  source_url: string;
  /** Route heading title. */
  title?: string | null;
  /** Display date label. */
  date_label?: string | null;
  departure_airport?: FlightStatsAirportInfo | null;
  arrival_airport?: FlightStatsAirportInfo | null;
  /** Total matching flights on the route before applying `limit`. */
  total_flights: number;
  /** Number of flights returned. */
  count: number;
  /** Flights operating on the route. */
  flights: FlightStatsBoardFlight[];
}

export interface FlightStatsRouteResponseSearchParameters {
  engine: string;
  origin: string;
  destination: string;
  date?: string | null;
  hour?: number | null;
  include_codeshares: boolean;
  carrier?: string | null;
  limit: number;
}

/** Departure or arrival leg details for a single flight. */
export interface FlightStatsLeg {
  airport_code?: string | null;
  iata?: string | null;
  name?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
  timezone?: string | null;
  terminal?: string | null;
  gate?: string | null;
  /** Baggage carousel when published (arrival leg). */
  baggage?: string | null;
  scheduled_local?: string | null;
  scheduled_utc?: string | null;
  estimated_actual_local?: string | null;
  estimated_actual_utc?: string | null;
  /** `Estimated` or `Actual`. */
  estimated_actual_label?: string | null;
  scheduled_time_24?: string | null;
  estimated_actual_time_24?: string | null;
  timezone_abbr?: string | null;
}

/** Marketing codeshare flight entry. */
export interface FlightStatsCodeshare {
  carrier_code?: string | null;
  carrier_name?: string | null;
  flight_number?: string | null;
  flight_code?: string | null;
}

/** Live flight status record returned by FlightStats. */
export interface FlightStatsFlightDetail {
  flight_id?: number | null;
  carrier_code?: string | null;
  carrier_name?: string | null;
  flight_number?: string | null;
  flight_code?: string | null;
  operated_by?: string | null;
  /** Flight status label (e.g. `Scheduled`, `En Route`, `Arrived`). */
  status?: string | null;
  /** Single-letter FlightStats status code (`S`, `A`, `L`, `C`, `D`). */
  status_code?: string | null;
  /** Human-readable status or delay summary (e.g. `On time`, `Delayed by 3h 3m`). */
  status_description?: string | null;
  phase?: string | null;
  flight_state?: string | null;
  note_message?: string | null;
  is_scheduled?: boolean;
  is_tracking?: boolean;
  is_landed?: boolean;
  is_canceled?: boolean;
  is_diverted?: boolean;
  departure_delay_minutes?: number | null;
  arrival_delay_minutes?: number | null;
  delay_wording?: string | null;
  last_updated_text?: string | null;
  flight_duration?: string | null;
  equipment_iata?: string | null;
  equipment_name?: string | null;
  tail_number?: string | null;
  sort_time_utc?: string | null;
  departure?: FlightStatsLeg | null;
  arrival?: FlightStatsLeg | null;
  diverted_airport?: FlightStatsAirportInfo | null;
  codeshares?: FlightStatsCodeshare[];
  positions_count?: number;
  latest_position?: Record<string, unknown> | null;
  url: string;
}

/** Response of `POST /v1/flightstats/flight`. */
export interface FlightStatsFlightResponse {
  search_parameters: FlightStatsFlightResponseSearchParameters;
  flight: FlightStatsFlightDetail;
}

export interface FlightStatsFlightResponseSearchParameters {
  engine: string;
  carrier: string;
  flight_number: string;
  date?: string | null;
  flight_id?: string | null;
}

export interface NaverSitelink {
  title: string;
  url: string;
}

export interface NaverWebResult {
  position: number;
  title: string;
  url: string;
  domain?: string | null;
  site_name?: string | null;
  display_url?: string | null;
  snippet?: string | null;
  sitelinks?: NaverSitelink[];
}

/** Response of `POST /v1/naver/search`. */
export interface NaverSearchResponse {
  search_parameters: NaverSearchResponseSearchParameters;
  count: number;
  results: NaverWebResult[];
}

export interface NaverSearchResponseSearchParameters {
  engine: string;
  query: string;
  page: number;
  start: number;
  limit: number;
}

export interface NaverNewsArticle {
  position: number;
  title: string;
  url: string;
  domain?: string | null;
  naver_news_url?: string | null;
  publisher?: string | null;
  snippet?: string | null;
  thumbnail?: string | null;
}

/** Response of `POST /v1/naver/news`. */
export interface NaverNewsResponse {
  search_parameters: NaverNewsResponseSearchParameters;
  count: number;
  articles: NaverNewsArticle[];
}

export interface NaverNewsResponseSearchParameters {
  engine: string;
  query: string;
  sort: string;
  page: number;
  start: number;
  limit: number;
}

export interface NaverBlogPost {
  position: number;
  title: string;
  url: string;
  domain?: string | null;
  author?: string | null;
  snippet?: string | null;
  thumbnail?: string | null;
}

/** Response of `POST /v1/clinicaltrials/search`. */
export interface ClinicalTrialsSearchResponse {
  search_parameters: ClinicalTrialsSearchResponseSearchParameters;
  total_count?: number | null;
  next_page_token?: string | null;
  has_more?: boolean | null;
  count?: number | null;
  studies: ClinicalTrialsSearchResponseStudiesItem[];
}

export interface ClinicalTrialsSearchResponseSearchParameters {
  engine?: string | null;
  condition?: string | null;
  status?: string | null;
  limit?: number | null;
}

export interface ClinicalTrialsSearchResponseStudiesItem {
  nct_id?: string | null;
  brief_title?: string | null;
  official_title?: string | null;
  status?: string | null;
  start_date?: string | null;
  primary_completion_date?: string | null;
  completion_date?: string | null;
  last_update_date?: string | null;
  sponsor?: string | null;
  sponsor_class?: string | null;
  study_type?: string | null;
  phases: Array<string | null>;
  enrollment_count?: number | null;
  enrollment_type?: string | null;
  conditions: Array<string | null>;
  interventions: ClinicalTrialsSearchResponseStudiesItemInterventionsItem[];
  location_count?: number | null;
  countries: Array<string | null>;
  url?: string | null;
}

export interface ClinicalTrialsSearchResponseStudiesItemInterventionsItem {
  type?: string | null;
  name?: string | null;
}

/** Response of `POST /v1/clinicaltrials/study`. */
export interface ClinicalTrialsStudyResponse {
  search_parameters: ClinicalTrialsStudyResponseSearchParameters;
  study: ClinicalTrialsStudyResponseStudy;
}

export interface ClinicalTrialsStudyResponseSearchParameters {
  engine?: string | null;
  nct_id?: string | null;
}

export interface ClinicalTrialsStudyResponseStudy {
  nct_id?: string | null;
  brief_title?: string | null;
  official_title?: string | null;
  status?: string | null;
  start_date?: string | null;
  primary_completion_date?: string | null;
  completion_date?: string | null;
  last_update_date?: string | null;
  sponsor?: string | null;
  sponsor_class?: string | null;
  study_type?: string | null;
  phases: Array<string | null>;
  enrollment_count?: number | null;
  enrollment_type?: string | null;
  conditions: Array<string | null>;
  interventions: ClinicalTrialsStudyResponseStudyInterventionsItem[];
  location_count?: number | null;
  countries: Array<string | null>;
  url?: string | null;
  brief_summary?: string | null;
  eligibility_sex?: string | null;
  minimum_age?: string | null;
  maximum_age?: string | null;
}

export interface ClinicalTrialsStudyResponseStudyInterventionsItem {
  type?: string | null;
  name?: string | null;
}

/** Response of `POST /v1/cms_hospitals/search`. */
export interface CmsHospitalsSearchResponse {
  search_parameters: CmsHospitalsSearchResponseSearchParameters;
  total_hospitals?: number | null;
  offset?: number | null;
  next_offset?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  hospitals: CmsHospitalsSearchResponseHospitalsItem[];
}

export interface CmsHospitalsSearchResponseSearchParameters {
  engine?: string | null;
  state?: string | null;
  offset?: number | null;
  limit?: number | null;
}

export interface CmsHospitalsSearchResponseHospitalsItem {
  facility_id?: string | null;
  name?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  zip_code?: string | null;
  county?: string | null;
  phone?: string | null;
  hospital_type?: string | null;
  ownership?: string | null;
  emergency_services?: boolean | null;
  birthing_friendly?: boolean | null;
  overall_rating?: number | null;
  mortality_better?: number | null;
  mortality_worse?: number | null;
  safety_better?: number | null;
  safety_worse?: number | null;
  readmission_better?: number | null;
  readmission_worse?: number | null;
  medicare_url?: string | null;
}

/** Response of `POST /v1/coinpaprika/tickers`. */
export interface CoinPaprikaTickersResponse {
  search_parameters: CoinPaprikaTickersResponseSearchParameters;
  count?: number | null;
  tickers: CoinPaprikaTickersResponseTickersItem[];
}

export interface CoinPaprikaTickersResponseSearchParameters {
  engine?: string | null;
  quotes?: string | null;
  limit?: number | null;
}

export interface CoinPaprikaTickersResponseTickersItem {
  id?: string | null;
  name?: string | null;
  symbol?: string | null;
  rank?: number | null;
  total_supply?: number | null;
  max_supply?: number | null;
  beta_value?: number | null;
  first_data_at?: string | null;
  last_updated?: string | null;
  quote_currency?: string | null;
  price?: number | null;
  volume_24h?: number | null;
  market_cap?: number | null;
  percent_change_1h?: number | null;
  percent_change_24h?: number | null;
  percent_change_7d?: number | null;
  percent_change_30d?: number | null;
  ath_price?: number | null;
  ath_date?: string | null;
  percent_from_price_ath?: number | null;
}

/** Response of `POST /v1/coinpaprika/search`. */
export interface CoinPaprikaSearchResponse {
  search_parameters: CoinPaprikaSearchResponseSearchParameters;
  count?: number | null;
  coins: CoinPaprikaSearchResponseCoinsItem[];
  exchanges: CoinPaprikaSearchResponseExchangesItem[];
}

export interface CoinPaprikaSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  limit?: number | null;
}

export interface CoinPaprikaSearchResponseCoinsItem {
  id?: string | null;
  name?: string | null;
  symbol?: string | null;
  rank?: number | null;
  is_active?: boolean | null;
  type?: string | null;
}

export interface CoinPaprikaSearchResponseExchangesItem {
  id?: string | null;
  name?: string | null;
  rank?: number | null;
}

/** Response of `POST /v1/crossref/search`. */
export interface CrossRefSearchResponse {
  search_parameters: CrossRefSearchResponseSearchParameters;
  total_results?: number | null;
  offset?: number | null;
  next_offset?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  works: CrossRefSearchResponseWorksItem[];
}

export interface CrossRefSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  work_type?: string | null;
  from_year?: number | null;
  sort?: string | null;
  offset?: number | null;
  limit?: number | null;
}

export interface CrossRefSearchResponseWorksItem {
  doi?: string | null;
  title?: string | null;
  authors: Array<string | null>;
  publisher?: string | null;
  journal?: string | null;
  work_type?: string | null;
  published_year?: number | null;
  cited_by_count?: number | null;
  references_count?: number | null;
  issn: Array<string | null>;
  isbn: string[];
  funders: Array<string | null>;
  license_urls: Array<string | null>;
  url?: string | null;
}

/** Response of `POST /v1/crossref/doi`. */
export interface CrossRefDoiResponse {
  search_parameters: CrossRefDoiResponseSearchParameters;
  work: CrossRefDoiResponseWork;
}

export interface CrossRefDoiResponseSearchParameters {
  engine?: string | null;
  doi?: string | null;
}

export interface CrossRefDoiResponseWork {
  doi?: string | null;
  title?: string | null;
  authors: Array<string | null>;
  publisher?: string | null;
  journal?: string | null;
  work_type?: string | null;
  published_year?: number | null;
  cited_by_count?: number | null;
  references_count?: number | null;
  issn: Array<string | null>;
  isbn: string[];
  funders: Array<string | null>;
  license_urls: Array<string | null>;
  url?: string | null;
}

/** Response of `POST /v1/espn/scoreboard`. */
export interface EspnScoreboardResponse {
  search_parameters: EspnScoreboardResponseSearchParameters;
  league_name?: string | null;
  season?: number | null;
  count?: number | null;
  events: EspnScoreboardResponseEventsItem[];
}

export interface EspnScoreboardResponseSearchParameters {
  engine?: string | null;
  sport?: string | null;
  league?: string | null;
  limit?: number | null;
}

export interface EspnScoreboardResponseEventsItem {
  event_id?: string | null;
  name?: string | null;
  short_name?: string | null;
  date?: string | null;
  status?: string | null;
  state?: string | null;
  completed?: boolean | null;
  venue?: string | null;
  attendance?: number | null;
  competitors: EspnScoreboardResponseEventsItemCompetitorsItem[];
  odds: EspnScoreboardResponseEventsItemOdds;
}

export interface EspnScoreboardResponseEventsItemCompetitorsItem {
  id?: string | null;
  name?: string | null;
  abbreviation?: string | null;
  home_away?: string | null;
  score?: string | null;
  winner?: boolean | null;
  records: Array<string | null>;
  linescores: string[];
}

export interface EspnScoreboardResponseEventsItemOdds {
  details?: string | null;
  over_under?: number | null;
  provider?: string | null;
}

/** Response of `POST /v1/espn/standings`. */
export interface EspnStandingsResponse {
  search_parameters: EspnStandingsResponseSearchParameters;
  league_name?: string | null;
  count?: number | null;
  groups: EspnStandingsResponseGroupsItem[];
}

export interface EspnStandingsResponseSearchParameters {
  engine?: string | null;
  sport?: string | null;
  league?: string | null;
}

export interface EspnStandingsResponseGroupsItem {
  group?: string | null;
  entries: EspnStandingsResponseGroupsItemEntriesItem[];
}

export interface EspnStandingsResponseGroupsItemEntriesItem {
  team_id?: string | null;
  team_name?: string | null;
  abbreviation?: string | null;
  rank?: string | null;
  wins?: string | null;
  losses?: string | null;
  ties?: string | null;
  points?: string | null;
  games_played?: string | null;
  point_differential?: string | null;
  record?: string | null;
}

/** Response of `POST /v1/espn/news`. */
export interface EspnNewsResponse {
  search_parameters: EspnNewsResponseSearchParameters;
  count?: number | null;
  articles: EspnNewsResponseArticlesItem[];
}

export interface EspnNewsResponseSearchParameters {
  engine?: string | null;
  sport?: string | null;
  league?: string | null;
  limit?: number | null;
}

export interface EspnNewsResponseArticlesItem {
  id?: string | null;
  headline?: string | null;
  description?: string | null;
  published?: string | null;
  last_modified?: string | null;
  byline?: string | null;
  image_url?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/fdic/institutions`. */
export interface FdicInstitutionsResponse {
  search_parameters: FdicInstitutionsResponseSearchParameters;
  total_institutions?: number | null;
  offset?: number | null;
  next_offset?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  institutions: FdicInstitutionsResponseInstitutionsItem[];
}

export interface FdicInstitutionsResponseSearchParameters {
  engine?: string | null;
  state?: string | null;
  active_only?: boolean | null;
  offset?: number | null;
  limit?: number | null;
}

export interface FdicInstitutionsResponseInstitutionsItem {
  cert?: number | null;
  name?: string | null;
  city?: string | null;
  state?: string | null;
  state_name?: string | null;
  zip?: string | null;
  active?: boolean | null;
  assets_thousands_usd?: number | null;
  deposits_thousands_usd?: number | null;
  net_income_thousands_usd?: number | null;
  roa?: number | null;
  roe?: number | null;
  domestic_offices?: number | null;
  charter_class?: string | null;
  regulator?: string | null;
  website?: string | null;
  established_date?: string | null;
  updated_date?: string | null;
  fdic_url?: string | null;
}

/** Response of `POST /v1/firefox_addons/search`. */
export interface FirefoxAddonsSearchResponse {
  search_parameters: FirefoxAddonsSearchResponseSearchParameters;
  total_results?: number | null;
  total_pages?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  addons: FirefoxAddonsSearchResponseAddonsItem[];
}

export interface FirefoxAddonsSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  addon_type?: string | null;
  sort?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface FirefoxAddonsSearchResponseAddonsItem {
  addon_id?: number | null;
  slug?: string | null;
  name?: string | null;
  summary?: string | null;
  addon_type?: string | null;
  version?: string | null;
  average_daily_users?: number | null;
  weekly_downloads?: number | null;
  rating_average?: number | null;
  rating_count?: number | null;
  authors: FirefoxAddonsSearchResponseAddonsItemAuthorsItem[];
  categories: Array<string | null>;
  homepage_url?: string | null;
  support_url?: string | null;
  is_recommended?: boolean | null;
  created_at?: string | null;
  last_updated?: string | null;
  url?: string | null;
}

export interface FirefoxAddonsSearchResponseAddonsItemAuthorsItem {
  name?: string | null;
  username?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/fotocasa/search`. */
export interface FotocasaSearchResponse {
  search_parameters: FotocasaSearchResponseSearchParameters;
  total_results?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  properties: FotocasaSearchResponsePropertiesItem[];
}

export interface FotocasaSearchResponseSearchParameters {
  engine?: string | null;
  location?: string | null;
  operation?: string | null;
  property_type?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface FotocasaSearchResponsePropertiesItem {
  property_id?: number | null;
  price_eur?: number | null;
  surface_sqm?: number | null;
  rooms?: number | null;
  bathrooms?: number | null;
  floor?: number | null;
  has_elevator?: boolean | null;
  has_air_conditioner?: boolean | null;
  province?: string | null;
  city?: string | null;
  district?: string | null;
  neighborhood?: string | null;
  zip_code?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  agency_name?: string | null;
  agency_phone?: string | null;
  is_new_construction?: boolean | null;
  published_at?: string | null;
  description?: string | null;
  photos: Array<string | null>;
  url?: string | null;
}

/** Response of `POST /v1/geckoterminal/trending`. */
export interface GeckoTerminalTrendingResponse {
  search_parameters: GeckoTerminalTrendingResponseSearchParameters;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  pools: GeckoTerminalTrendingResponsePoolsItem[];
}

export interface GeckoTerminalTrendingResponseSearchParameters {
  engine?: string | null;
  network?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface GeckoTerminalTrendingResponsePoolsItem {
  pool_id?: string | null;
  network?: string | null;
  dex?: string | null;
  address?: string | null;
  name?: string | null;
  base_token_id?: string | null;
  quote_token_id?: string | null;
  base_token_price_usd?: number | null;
  quote_token_price_usd?: number | null;
  fdv_usd?: number | null;
  market_cap_usd?: number | null;
  reserve_usd?: number | null;
  volume_24h_usd?: number | null;
  volume_1h_usd?: number | null;
  price_change_1h_pct?: number | null;
  price_change_6h_pct?: number | null;
  price_change_24h_pct?: number | null;
  txns_24h_buys?: number | null;
  txns_24h_sells?: number | null;
  pool_created_at?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/geckoterminal/search`. */
export interface GeckoTerminalSearchResponse {
  search_parameters: GeckoTerminalSearchResponseSearchParameters;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  pools: GeckoTerminalSearchResponsePoolsItem[];
}

export interface GeckoTerminalSearchResponseSearchParameters {
  engine?: string | null;
  network?: string | null;
  query?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface GeckoTerminalSearchResponsePoolsItem {
  pool_id?: string | null;
  network?: string | null;
  dex?: string | null;
  address?: string | null;
  name?: string | null;
  base_token_id?: string | null;
  quote_token_id?: string | null;
  base_token_price_usd?: number | null;
  quote_token_price_usd?: number | null;
  fdv_usd?: number | null;
  market_cap_usd?: number | null;
  reserve_usd?: number | null;
  volume_24h_usd?: number | null;
  volume_1h_usd?: number | null;
  price_change_1h_pct?: number | null;
  price_change_6h_pct?: number | null;
  price_change_24h_pct?: number | null;
  txns_24h_buys?: number | null;
  txns_24h_sells?: number | null;
  pool_created_at?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/himalayas/jobs`. */
export interface HimalayasJobsResponse {
  search_parameters: HimalayasJobsResponseSearchParameters;
  total_jobs?: number | null;
  offset?: number | null;
  next_offset?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  jobs: HimalayasJobsResponseJobsItem[];
}

export interface HimalayasJobsResponseSearchParameters {
  engine?: string | null;
  offset?: number | null;
  limit?: number | null;
}

export interface HimalayasJobsResponseJobsItem {
  guid?: string | null;
  title?: string | null;
  company_name?: string | null;
  company_slug?: string | null;
  company_logo?: string | null;
  employment_type?: string | null;
  seniority: Array<string | null>;
  categories: Array<string | null>;
  parent_categories: Array<string | null>;
  location_restrictions: Array<string | null>;
  timezone_restrictions: Array<number | null>;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_currency?: string | null;
  salary_period?: string | null;
  published_at?: string | null;
  expires_at?: string | null;
  excerpt?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/hiring_cafe/jobs`. */
export interface HiringCafeJobsResponse {
  search_parameters: HiringCafeJobsResponseSearchParameters;
  source_url?: string | null;
  total_jobs?: number | null;
  total_companies?: number | null;
  count?: number | null;
  jobs: HiringCafeJobsResponseJobsItem[];
}

export interface HiringCafeJobsResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  limit?: number | null;
}

export interface HiringCafeJobsResponseJobsItem {
  job_id?: string | null;
  title?: string | null;
  ats_source?: string | null;
  apply_host?: string | null;
  apply_url?: string | null;
  location?: string | null;
  workplace_type?: string | null;
  seniority_level?: string | null;
  commitment: Array<string | null>;
  salary_min_yearly?: number | null;
  salary_max_yearly?: number | null;
  salary_currency?: string | null;
  published_at?: string | null;
  company_name?: string | null;
  company_website?: string | null;
  company_tagline?: string | null;
  company_hq_country?: string | null;
  company_employees?: number | null;
  company_year_founded?: number | null;
  company_industries: Array<string | null>;
  company_latest_funding?: string | null;
  company_latest_funding_type?: string | null;
  company_investors: Array<string | null>;
}

/** Response of `POST /v1/huggingface/models`. */
export interface HuggingFaceModelsResponse {
  search_parameters: HuggingFaceModelsResponseSearchParameters;
  count?: number | null;
  models: HuggingFaceModelsResponseModelsItem[];
}

export interface HuggingFaceModelsResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  pipeline_tag?: string | null;
  sort?: string | null;
  limit?: number | null;
}

export interface HuggingFaceModelsResponseModelsItem {
  model_id?: string | null;
  author?: string | null;
  pipeline_tag?: string | null;
  library_name?: string | null;
  downloads?: number | null;
  likes?: number | null;
  trending_score?: number | null;
  private?: boolean | null;
  gated?: string | null;
  tags: Array<string | null>;
  created_at?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/huggingface/datasets`. */
export interface HuggingFaceDatasetsResponse {
  search_parameters: HuggingFaceDatasetsResponseSearchParameters;
  count?: number | null;
  datasets: HuggingFaceDatasetsResponseDatasetsItem[];
}

export interface HuggingFaceDatasetsResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  sort?: string | null;
  limit?: number | null;
}

export interface HuggingFaceDatasetsResponseDatasetsItem {
  dataset_id?: string | null;
  author?: string | null;
  downloads?: number | null;
  likes?: number | null;
  trending_score?: number | null;
  private?: boolean | null;
  gated?: boolean | null;
  tags: Array<string | null>;
  created_at?: string | null;
  last_modified?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/jobicy/jobs`. */
export interface JobicyJobsResponse {
  search_parameters: JobicyJobsResponseSearchParameters;
  total_jobs?: number | null;
  count?: number | null;
  jobs: JobicyJobsResponseJobsItem[];
}

export interface JobicyJobsResponseSearchParameters {
  engine?: string | null;
  tag?: string | null;
  geo?: string | null;
  limit?: number | null;
}

export interface JobicyJobsResponseJobsItem {
  job_id?: number | null;
  title?: string | null;
  company_name?: string | null;
  company_logo?: string | null;
  geo?: string | null;
  industry: Array<string | null>;
  job_type: Array<string | null>;
  level?: string | null;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_currency?: string | null;
  salary_period?: string | null;
  published_at?: string | null;
  expires_at?: string | null;
  excerpt?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/kickstarter/search`. */
export interface KickstarterSearchResponse {
  search_parameters: KickstarterSearchResponseSearchParameters;
  total_hits?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  projects: KickstarterSearchResponseProjectsItem[];
}

export interface KickstarterSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  sort?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface KickstarterSearchResponseProjectsItem {
  project_id?: number | null;
  name?: string | null;
  blurb?: string | null;
  state?: string | null;
  goal?: number | null;
  pledged?: number | null;
  currency?: string | null;
  usd_pledged?: number | null;
  percent_funded?: number | null;
  backers_count?: number | null;
  staff_pick?: boolean | null;
  spotlight?: boolean | null;
  category?: string | null;
  parent_category?: string | null;
  creator_name?: string | null;
  location?: string | null;
  country?: string | null;
  launched_at?: string | null;
  deadline?: string | null;
  image_url?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/kleinanzeigen/search`. */
export interface KleinanzeigenSearchResponse {
  search_parameters: KleinanzeigenSearchResponseSearchParameters;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  ads: KleinanzeigenSearchResponseAdsItem[];
}

export interface KleinanzeigenSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  min_price?: number | null;
  max_price?: number | null;
  page?: number | null;
  limit?: number | null;
}

export interface KleinanzeigenSearchResponseAdsItem {
  ad_id?: string | null;
  title?: string | null;
  price_eur?: number | null;
  price_text?: string | null;
  negotiable?: boolean | null;
  shipping_available?: boolean | null;
  postal_code?: string | null;
  city?: string | null;
  location?: string | null;
  posted_at?: string | null;
  description?: string | null;
  image_url?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/naukrigulf/jobs`. */
export interface NaukriGulfJobsResponse {
  search_parameters: NaukriGulfJobsResponseSearchParameters;
  total_jobs?: number | null;
  offset?: number | null;
  next_offset?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  jobs: NaukriGulfJobsResponseJobsItem[];
}

export interface NaukriGulfJobsResponseSearchParameters {
  engine?: string | null;
  keywords?: string | null;
  location?: string | null;
  offset?: number | null;
  limit?: number | null;
}

export interface NaukriGulfJobsResponseJobsItem {
  job_id?: string | null;
  title?: string | null;
  company_name?: string | null;
  company_id?: string | null;
  company_logo?: string | null;
  location?: string | null;
  experience_min_years?: number | null;
  experience_max_years?: number | null;
  vacancies?: number | null;
  is_top_employer?: boolean | null;
  is_featured_employer?: boolean | null;
  is_premium?: boolean | null;
  description_snippet?: string | null;
  keywords?: string | null;
  posted_at?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/northdata/search`. */
export interface NorthDataSearchResponse {
  search_parameters: NorthDataSearchResponseSearchParameters;
  count?: number | null;
  companies: NorthDataSearchResponseCompaniesItem[];
}

export interface NorthDataSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  limit?: number | null;
}

export interface NorthDataSearchResponseCompaniesItem {
  name?: string | null;
  display_title?: string | null;
  location?: string | null;
  register_id?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/openfoodfacts/search`. */
export interface OpenFoodFactsSearchResponse {
  search_parameters: OpenFoodFactsSearchResponseSearchParameters;
  total_results?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  products: OpenFoodFactsSearchResponseProductsItem[];
}

export interface OpenFoodFactsSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface OpenFoodFactsSearchResponseProductsItem {
  barcode?: string | null;
  name?: string | null;
  brands?: string | null;
  quantity?: string | null;
  countries?: string | null;
  stores?: string | null;
  packaging?: string | null;
  nutriscore_grade?: string | null;
  nova_group?: number | null;
  ecoscore_grade?: string | null;
  categories: Array<string | null>;
  allergens: Array<string | null>;
  ingredients_text?: string | null;
  nutrition_per_100g: OpenFoodFactsSearchResponseProductsItemNutritionPer100g;
  image_url?: string | null;
  url?: string | null;
}

export interface OpenFoodFactsSearchResponseProductsItemNutritionPer100g {
  energy_kcal?: number | null;
  fat_g?: number | null;
  saturated_fat_g?: number | null;
  carbohydrates_g?: number | null;
  sugars_g?: number | null;
  fiber_g?: number | null;
  proteins_g?: number | null;
  salt_g?: number | null;
}

/** Response of `POST /v1/openfoodfacts/product`. */
export interface OpenFoodFactsProductResponse {
  search_parameters: OpenFoodFactsProductResponseSearchParameters;
  product: OpenFoodFactsProductResponseProduct;
}

export interface OpenFoodFactsProductResponseSearchParameters {
  engine?: string | null;
  barcode?: string | null;
}

export interface OpenFoodFactsProductResponseProduct {
  barcode?: string | null;
  name?: string | null;
  brands?: string | null;
  quantity?: string | null;
  countries?: string | null;
  stores?: string | null;
  packaging?: string | null;
  nutriscore_grade?: string | null;
  nova_group?: number | null;
  ecoscore_grade?: string | null;
  categories: Array<string | null>;
  allergens: Array<string | null>;
  ingredients_text?: string | null;
  nutrition_per_100g: OpenFoodFactsProductResponseProductNutritionPer100g;
  image_url?: string | null;
  url?: string | null;
}

export interface OpenFoodFactsProductResponseProductNutritionPer100g {
  energy_kcal?: number | null;
  fat_g?: number | null;
  saturated_fat_g?: number | null;
  carbohydrates_g?: number | null;
  sugars_g?: number | null;
  fiber_g?: number | null;
  proteins_g?: number | null;
  salt_g?: number | null;
}

/** Response of `POST /v1/otodom/search`. */
export interface OtodomSearchResponse {
  search_parameters: OtodomSearchResponseSearchParameters;
  source_url?: string | null;
  total_items?: number | null;
  total_pages?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  listings: OtodomSearchResponseListingsItem[];
}

export interface OtodomSearchResponseSearchParameters {
  engine?: string | null;
  transaction?: string | null;
  property_type?: string | null;
  location?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface OtodomSearchResponseListingsItem {
  listing_id?: number | null;
  title?: string | null;
  estate?: string | null;
  transaction?: string | null;
  price?: number | null;
  currency?: string | null;
  price_per_sqm?: number | null;
  area_sqm?: number | null;
  rooms?: string | null;
  floor?: string | null;
  street?: string | null;
  district?: string | null;
  city?: string | null;
  voivodeship?: string | null;
  agency_name?: string | null;
  is_private_owner?: boolean | null;
  is_promoted?: boolean | null;
  date_created?: string | null;
  images: Array<string | null>;
  url?: string | null;
}

/** Response of `POST /v1/reed/jobs`. */
export interface ReedJobsResponse {
  search_parameters: ReedJobsResponseSearchParameters;
  source_url?: string | null;
  total_jobs?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  jobs: ReedJobsResponseJobsItem[];
}

export interface ReedJobsResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  location?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface ReedJobsResponseJobsItem {
  job_id?: number | null;
  title?: string | null;
  employer_name?: string | null;
  employer_id?: number | null;
  location?: string | null;
  county?: string | null;
  salary_description?: string | null;
  salary_from?: number | null;
  salary_to?: number | null;
  full_time?: boolean | null;
  part_time?: boolean | null;
  working_option?: string | null;
  easy_apply?: boolean | null;
  uk_only?: boolean | null;
  date_created?: string | null;
  date_updated?: string | null;
  expiry_date?: string | null;
  snippet?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/reed/job`. */
export interface ReedJobResponse {
  search_parameters: ReedJobResponseSearchParameters;
  job: ReedJobResponseJob;
}

export interface ReedJobResponseSearchParameters {
  engine?: string | null;
  job_id?: string | null;
}

export interface ReedJobResponseJob {
  job_id?: number | null;
  title?: string | null;
  employer_name?: string | null;
  employer_id?: number | null;
  location?: string | null;
  region?: string | null;
  county?: string | null;
  postcode?: string | null;
  country?: string | null;
  remote?: boolean | null;
  working_option?: string | null;
  salary_display?: string | null;
  salary_from?: number | null;
  salary_to?: number | null;
  salary_from_per_annum?: number | null;
  salary_to_per_annum?: number | null;
  contract_type?: string | null;
  full_time?: boolean | null;
  part_time?: boolean | null;
  permanent?: boolean | null;
  contract?: boolean | null;
  temp?: boolean | null;
  easy_apply?: boolean | null;
  sponsorship_requirement?: string | null;
  sector?: string | null;
  parent_sector?: string | null;
  breadcrumbs: Array<string | null>;
  created_date?: string | null;
  updated_date?: string | null;
  expiry_date?: string | null;
  is_live?: boolean | null;
  description?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/remoteok/jobs`. */
export interface RemoteOkJobsResponse {
  search_parameters: RemoteOkJobsResponseSearchParameters;
  total_matched?: number | null;
  count?: number | null;
  jobs: RemoteOkJobsResponseJobsItem[];
}

export interface RemoteOkJobsResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  limit?: number | null;
}

export interface RemoteOkJobsResponseJobsItem {
  job_id?: string | null;
  title?: string | null;
  company_name?: string | null;
  company_logo?: string | null;
  location?: string | null;
  salary_min?: number | null;
  salary_max?: number | null;
  tags: Array<string | null>;
  verified?: boolean | null;
  posted_at?: string | null;
  url?: string | null;
  apply_url?: string | null;
  description_snippet?: string | null;
}

/** Response of `POST /v1/subito/search`. */
export interface SubitoSearchResponse {
  search_parameters: SubitoSearchResponseSearchParameters;
  total_results?: number | null;
  offset?: number | null;
  next_offset?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  ads: SubitoSearchResponseAdsItem[];
}

export interface SubitoSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  category?: string | null;
  ad_type?: string | null;
  offset?: number | null;
  limit?: number | null;
}

export interface SubitoSearchResponseAdsItem {
  ad_id?: string | null;
  title?: string | null;
  price_eur?: number | null;
  category?: string | null;
  category_id?: string | null;
  condition?: string | null;
  shippable?: boolean | null;
  region?: string | null;
  province?: string | null;
  town?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  seller_name?: string | null;
  is_company?: boolean | null;
  published_at?: string | null;
  description?: string | null;
  images: Array<string | null>;
  url?: string | null;
}

/** Response of `POST /v1/transfermarkt/search`. */
export interface TransfermarktSearchResponse {
  search_parameters: TransfermarktSearchResponseSearchParameters;
  total_hits?: number | null;
  count?: number | null;
  players: TransfermarktSearchResponsePlayersItem[];
}

export interface TransfermarktSearchResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  limit?: number | null;
}

export interface TransfermarktSearchResponsePlayersItem {
  player_id?: string | null;
  name?: string | null;
  position?: string | null;
  club?: string | null;
  club_id?: string | null;
  age?: number | null;
  nationalities: Array<string | null>;
  market_value?: string | null;
  agent?: string | null;
  portrait_url?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/transfermarkt/player`. */
export interface TransfermarktPlayerResponse {
  search_parameters: TransfermarktPlayerResponseSearchParameters;
  player: TransfermarktPlayerResponsePlayer;
}

export interface TransfermarktPlayerResponseSearchParameters {
  engine?: string | null;
  player_id?: string | null;
}

export interface TransfermarktPlayerResponsePlayer {
  player_id?: string | null;
  name?: string | null;
  full_name?: string | null;
  shirt_number?: string | null;
  market_value?: string | null;
  date_of_birth_age?: string | null;
  age?: number | null;
  place_of_birth?: string | null;
  height?: string | null;
  citizenship: Array<string | null>;
  position?: string | null;
  foot?: string | null;
  agent?: string | null;
  current_club?: string | null;
  joined?: string | null;
  contract_expires?: string | null;
  outfitter?: string | null;
  portrait_url?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/us_congress/disclosures`. */
export interface UsCongressDisclosuresResponse {
  search_parameters: UsCongressDisclosuresResponseSearchParameters;
  total_matched?: number | null;
  count?: number | null;
  disclosures: UsCongressDisclosuresResponseDisclosuresItem[];
}

export interface UsCongressDisclosuresResponseSearchParameters {
  engine?: string | null;
  year?: number | null;
  state?: string | null;
  filing_type?: string | null;
  limit?: number | null;
}

export interface UsCongressDisclosuresResponseDisclosuresItem {
  doc_id?: string | null;
  member_name?: string | null;
  prefix?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  filing_type?: string | null;
  filing_type_label?: string | null;
  state?: string | null;
  district?: string | null;
  state_district?: string | null;
  year?: number | null;
  filing_date?: string | null;
  pdf_url?: string | null;
}

/** Response of `POST /v1/wellfound/jobs`. */
export interface WellfoundJobsResponse {
  search_parameters: WellfoundJobsResponseSearchParameters;
  source_url?: string | null;
  total_jobs?: number | null;
  total_startups?: number | null;
  page?: number | null;
  page_count?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  jobs: WellfoundJobsResponseJobsItem[];
}

export interface WellfoundJobsResponseSearchParameters {
  engine?: string | null;
  role?: string | null;
  location?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface WellfoundJobsResponseJobsItem {
  job_id?: string | null;
  title?: string | null;
  primary_role?: string | null;
  compensation?: string | null;
  job_type?: string | null;
  remote?: boolean | null;
  remote_kind?: string | null;
  locations: Array<string | null>;
  accepted_remote_locations: string[];
  years_experience_min?: number | null;
  years_experience_max?: number | null;
  ats_source?: string | null;
  posted_at?: string | null;
  url?: string | null;
  company_id?: string | null;
  company_name?: string | null;
  company_slug?: string | null;
  company_url?: string | null;
  company_size?: string | null;
  company_high_concept?: string | null;
  company_logo_url?: string | null;
  company_badges: Array<string | null>;
}

/** Response of `POST /v1/wordpress/plugins`. */
export interface WordPressPluginsResponse {
  search_parameters: WordPressPluginsResponseSearchParameters;
  total_results?: number | null;
  total_pages?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  plugins: WordPressPluginsResponsePluginsItem[];
}

export interface WordPressPluginsResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface WordPressPluginsResponsePluginsItem {
  slug?: string | null;
  name?: string | null;
  version?: string | null;
  author?: string | null;
  author_profile?: string | null;
  homepage?: string | null;
  active_installs?: number | null;
  downloaded?: number | null;
  rating_percent?: number | null;
  rating_stars?: number | null;
  num_ratings?: number | null;
  support_threads?: number | null;
  support_threads_resolved?: number | null;
  requires_wp?: string | null;
  tested_wp?: string | null;
  requires_php?: string | null;
  added?: string | null;
  last_updated?: string | null;
  short_description?: string | null;
  tags: Array<string | null>;
  download_link?: string | null;
  url?: string | null;
}

/** Response of `POST /v1/wttj/jobs`. */
export interface WttjJobsResponse {
  search_parameters: WttjJobsResponseSearchParameters;
  total_jobs?: number | null;
  total_pages?: number | null;
  page?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  jobs: WttjJobsResponseJobsItem[];
}

export interface WttjJobsResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  country_code?: string | null;
  language?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface WttjJobsResponseJobsItem {
  job_id?: string | null;
  title?: string | null;
  slug?: string | null;
  company_name?: string | null;
  company_slug?: string | null;
  company_employees?: number | null;
  company_creation_year?: number | null;
  company_summary?: string | null;
  company_logo?: string | null;
  contract_type?: string | null;
  remote?: string | null;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_currency?: string | null;
  salary_period?: string | null;
  experience_min_years?: number | null;
  education_level?: string | null;
  language?: string | null;
  offices: WttjJobsResponseJobsItemOfficesItem[];
  sectors: Array<string | null>;
  summary?: string | null;
  published_at?: string | null;
  url?: string | null;
}

export interface WttjJobsResponseJobsItemOfficesItem {
  city?: string | null;
  state?: string | null;
  country?: string | null;
  country_code?: string | null;
}

/** Response of `POST /v1/xing/jobs`. */
export interface XingJobsResponse {
  search_parameters: XingJobsResponseSearchParameters;
  source_url?: string | null;
  page?: number | null;
  count?: number | null;
  jobs: XingJobsResponseJobsItem[];
}

export interface XingJobsResponseSearchParameters {
  engine?: string | null;
  keywords?: string | null;
  location?: string | null;
  page?: number | null;
  limit?: number | null;
}

export interface XingJobsResponseJobsItem {
  job_id?: string | null;
  slug?: string | null;
  title?: string | null;
  company_name?: string | null;
  company_logo?: string | null;
  city?: string | null;
  locations: Array<string | null>;
  employment_type?: string | null;
  salary_currency?: string | null;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_median?: number | null;
  refreshed_at?: string | null;
  active_until?: string | null;
  top_job?: boolean | null;
  url?: string | null;
}

/** Response of `POST /v1/ycombinator/companies`. */
export interface YCombinatorCompaniesResponse {
  search_parameters: YCombinatorCompaniesResponseSearchParameters;
  total_companies?: number | null;
  page?: number | null;
  total_pages?: number | null;
  has_more?: boolean | null;
  count?: number | null;
  companies: YCombinatorCompaniesResponseCompaniesItem[];
}

export interface YCombinatorCompaniesResponseSearchParameters {
  engine?: string | null;
  query?: string | null;
  is_hiring?: boolean | null;
  page?: number | null;
  limit?: number | null;
}

export interface YCombinatorCompaniesResponseCompaniesItem {
  id?: number | null;
  name?: string | null;
  slug?: string | null;
  url?: string | null;
  website?: string | null;
  one_liner?: string | null;
  long_description?: string | null;
  batch?: string | null;
  status?: string | null;
  stage?: string | null;
  industry?: string | null;
  subindustry?: string | null;
  industries: Array<string | null>;
  tags: Array<string | null>;
  team_size?: number | null;
  locations?: string | null;
  regions: Array<string | null>;
  is_hiring?: boolean | null;
  top_company?: boolean | null;
  nonprofit?: boolean | null;
  logo_url?: string | null;
}

/** Response of `POST /v1/us_attorneys/search`. */
export interface UsAttorneysSearchResponse {
  search_parameters: UsAttorneysSearchResponseSearchParameters;
  state?: string | null;
  supported_states: Array<string | null>;
  count?: number | null;
  attorneys: UsAttorneysSearchResponseAttorneysItem[];
}

export interface UsAttorneysSearchResponseSearchParameters {
  engine?: string | null;
  state?: string | null;
  last_name?: string | null;
  limit?: number | null;
}

export interface UsAttorneysSearchResponseAttorneysItem {
  state_registry?: string | null;
  bar_number?: string | null;
  name?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  status?: string | null;
  firm?: string | null;
  city?: string | null;
  state?: string | null;
  postal_code?: string | null;
  phone?: string | null;
  year_admitted?: string | null;
  law_school?: string | null;
}

/** Response of `POST /v1/us_real_estate_agents/search`. */
export interface UsRealEstateAgentsSearchResponse {
  search_parameters: UsRealEstateAgentsSearchResponseSearchParameters;
  state?: string | null;
  supported_states: Array<string | null>;
  count?: number | null;
  agents: UsRealEstateAgentsSearchResponseAgentsItem[];
}

export interface UsRealEstateAgentsSearchResponseSearchParameters {
  engine?: string | null;
  state?: string | null;
  name?: string | null;
  limit?: number | null;
}

export interface UsRealEstateAgentsSearchResponseAgentsItem {
  state_registry?: string | null;
  license_number?: string | null;
  license_type?: string | null;
  status?: string | null;
  name?: string | null;
  brokerage?: string | null;
  city?: string | null;
  state?: string | null;
  postal_code?: string | null;
  expiration_date?: string | null;
}

/** Response of `POST /v1/naver/blog`. */
export interface NaverBlogResponse {
  search_parameters: NaverBlogResponseSearchParameters;
  count: number;
  posts: NaverBlogPost[];
}

export interface NaverBlogResponseSearchParameters {
  engine: string;
  query: string;
  page: number;
  start: number;
  limit: number;
}

export interface MapsPlaceSummary {
  name?: string | null;
  place_token: string;
  place_id?: string | null;
  address?: string | null;
  category?: string | null;
  rating?: number | null;
  total_reviews?: number | null;
  link?: string | null;
}

export interface MapsReviewPhoto {
  photo_id?: string | null;
  url: string;
  width?: number | null;
  height?: number | null;
}

export interface MapsOwnerReply {
  text: string;
  date_relative?: string | null;
}

export interface MapsPlaceReview {
  review_id?: string | null;
  author?: string | null;
  author_id?: string | null;
  author_url?: string | null;
  author_avatar?: string | null;
  is_local_guide: boolean;
  author_reviews_count?: number | null;
  author_photos_count?: number | null;
  rating?: number | null;
  date_relative?: string | null;
  published_at?: string | null;
  updated_at?: string | null;
  text?: string | null;
  language?: string | null;
  likes: number;
  photos: MapsReviewPhoto[];
  owner_reply?: MapsOwnerReply | null;
}

/** Response of `POST /v1/maps/reviews`. */
export interface MapsReviewsResponse {
  search_parameters: MapsReviewsResponseSearchParameters;
  place: MapsPlaceSummary;
  rating_histogram?: Record<string, number> | null;
  count: number;
  reviews: MapsPlaceReview[];
}

export interface MapsReviewsResponseSearchParameters {
  engine: string;
  query?: string | null;
  place_token: string;
  name?: string | null;
  gl: string;
  hl: string;
  limit: number;
}

export interface MapsPlacePhoto {
  photo_id?: string | null;
  url: string;
  width?: number | null;
  height?: number | null;
  /** `place`, `streetview`, or `review`. */
  source: string;
  author?: string | null;
}

/** Response of `POST /v1/maps/photos`. */
export interface MapsPhotosResponse {
  search_parameters: MapsPhotosResponseSearchParameters;
  place: MapsPlaceSummary;
  count: number;
  photos: MapsPlacePhoto[];
}

export interface MapsPhotosResponseSearchParameters {
  engine: string;
  query?: string | null;
  place_token: string;
  name?: string | null;
  gl: string;
  hl: string;
  limit: number;
}

export interface GoogleRankEntry {
  rank: number;
  domain?: string | null;
  title?: string | null;
  url?: string | null;
  displayed_link?: string | null;
  snippet?: string | null;
}

/** Response of `POST /v1/google/rank`. */
export interface GoogleRankResponse {
  search_parameters: GoogleRankResponseSearchParameters;
  found: boolean;
  rank?: number | null;
  page: number;
  matched_url?: string | null;
  title?: string | null;
  snippet?: string | null;
  matches_count: number;
  matches: GoogleRankEntry[];
  total_results_checked: number;
  top_results: GoogleRankEntry[];
}

export interface GoogleRankResponseSearchParameters {
  engine: string;
  q: string;
  domain: string;
  page: number;
  num: number;
  hl: string;
  gl: string;
  location?: string | null;
  include_subdomains: boolean;
}

/** Verification result for one email address. */
export interface EmailVerifyResult {
  /** Submitted email address. */
  email: string;
  /** Trimmed, lowercased email address. */
  normalized?: string;
  /** Overall verdict: `valid`, `risky`, or `invalid`. */
  status: 'valid' | 'risky' | 'invalid';
  /**
   * Machine-readable reason for `status` (e.g. `mx_verified`, `mailbox_verified`,
   * `mailbox_not_found`, `accept_all_domain`, `no_mx_records`, `disposable_domain`,
   * `possible_domain_typo`, `a_record_only_no_mx`, `role_account`, `invalid_syntax`).
   */
  reason: string;
  /** Deliverability score from 0 to 100. */
  deliverability_score: number;
  /** True when the address passes RFC syntax validation. */
  syntax_valid?: boolean;
  /** Domain portion of the address. */
  domain?: string | null;
  /** Local part before `@`. */
  local_part?: string | null;
  /** True when the domain publishes DNS MX records. */
  has_mx: boolean;
  /** Up to 5 MX hostnames sorted by priority. */
  mx_hosts?: string[];
  /** Detected mail provider (e.g. `google_workspace`, `microsoft_365`, `gmail`, `custom_mx`). */
  provider?: string | null;
  /** True when the domain is a known disposable email provider. */
  is_disposable?: boolean;
  /** True when the local part is a shared role prefix (e.g. `info`, `support`). */
  is_role_account?: boolean;
  /** True when the domain is a consumer webmail provider. */
  is_free_provider?: boolean;
  /** True when the domain publishes an SPF TXT record. */
  has_spf?: boolean;
  /** True when the domain publishes a DMARC TXT record. */
  has_dmarc?: boolean;
  /** Suggested spelling correction for common domain typos. */
  did_you_mean?: string | null;
  /**
   * Mailbox reachability verdict: `safe`, `risky`, `invalid`, or `unknown` (populated when
   * `check_mailbox` is true, or `invalid`/`unknown` on DNS-only checks).
   */
  is_reachable: 'safe' | 'risky' | 'invalid' | 'unknown';
  /**
   * Raw mailbox check outcome: `valid`, `invalid`, `accept_all`, `unknown`, or `skipped` when
   * `check_mailbox` is false or syntax/DNS already failed.
   */
  mailbox_status: 'valid' | 'invalid' | 'accept_all' | 'unknown' | 'skipped';
  /** True when a live mailbox-level deliverability check completed for this address. */
  smtp_checked: boolean;
}

/** Response of `POST /v1/email/verify`. */
export interface EmailVerifyResponse {
  search_parameters: EmailVerifyResponseSearchParameters;
  result: EmailVerifyResult;
}

export interface EmailVerifyResponseSearchParameters {
  /** Submitted email address. */
  email: string;
  /** Whether live mailbox verification was requested. */
  check_mailbox: boolean;
}

/** Aggregate status counts across the batch. */
export interface EmailVerifyBatchSummary {
  /** Total addresses checked. */
  total: number;
  /** Count with `status: "valid"`. */
  valid: number;
  /** Count with `status: "risky"`. */
  risky: number;
  /** Count with `status: "invalid"`. */
  invalid: number;
}

/** Response of `POST /v1/email/verify_batch`. */
export interface EmailVerifyBatchResponse {
  search_parameters: EmailVerifyBatchResponseSearchParameters;
  /** Number of verification results returned. */
  count: number;
  summary: EmailVerifyBatchSummary;
  /** Per-address verification results in submission order. */
  results: EmailVerifyResult[];
}

export interface EmailVerifyBatchResponseSearchParameters {
  /** Number of email addresses submitted. */
  count: number;
  /** Whether live mailbox verification was requested. */
  check_mailbox: boolean;
}

/** One work experience entry on a LinkedIn member profile. */
export interface LinkedInProfileExperience {
  company?: string | null;
  title?: string | null;
  description?: string | null;
  location?: string | null;
  date_range?: string | null;
  /** Start date (`YYYY-MM` or `YYYY`). */
  start_date?: string | null;
  /** End date (`YYYY-MM` or `YYYY`), null if current. */
  end_date?: string | null;
  current?: boolean;
  duration?: string | null;
  company_url?: string | null;
  company_id?: string | null;
  company_logo?: string | null;
}

/** One education entry on a LinkedIn member profile. */
export interface LinkedInProfileEducation {
  school?: string | null;
  degree?: string | null;
  field_of_study?: string | null;
  date_range?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  description?: string | null;
  school_url?: string | null;
}

/** One recent activity item on a LinkedIn member profile. */
export interface LinkedInProfileActivity {
  /** Activity title or article headline. */
  title?: string | null;
  /** Post commentary or activity text. */
  text?: string | null;
  /** Link to the post or activity. */
  link?: string | null;
  /** Interaction label (e.g. `Posted by ...`, `Liked by ...`). */
  interaction?: string | null;
  /** Publication timestamp or date string. */
  published_at?: string | number | null;
  /** Reaction/like count. */
  likes?: number | null;
  /** Comment count. */
  comments?: number | null;
}

/** One profile listed in a member's People Also Viewed section. */
export interface LinkedInProfileRelatedPerson {
  name?: string | null;
  headline?: string | null;
  linkedin_url?: string | null;
  location?: string | null;
  profile_picture?: string | null;
}

/** LinkedIn member profile. Optional sections are omitted when not present on the profile. */
export interface LinkedInProfile {
  full_name?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  headline?: string | null;
  location?: string | null;
  followers?: number | null;
  connections?: number | null;
  about?: string | null;
  /** Canonical profile link. */
  linkedin_url: string;
  /** Current employer name derived from profile summary or active experience. */
  current_company?: string | null;
  /** Current job title derived from profile summary or active experience. */
  current_role?: string | null;
  public_identifier?: string | null;
  profile_id?: string | null;
  profile_picture?: string | null;
  cover_image?: string | null;
  country_code?: string | null;
  country?: string | null;
  job_title?: string | null;
  company_name?: string | null;
  company_linkedin_url?: string | null;
  verified?: boolean | null;
  is_creator?: boolean | null;
  is_influencer?: boolean | null;
  open_to_work?: boolean | null;
  is_hiring?: boolean | null;
  website?: string | null;
  /** Timestamp indicating when the profile snapshot was last updated. */
  last_updated?: string | number | null;
  /** Work history entries when present. */
  experiences?: LinkedInProfileExperience[];
  /** Education entries when present. */
  educations?: LinkedInProfileEducation[];
  /** Recent public activities and posts when present. */
  activities?: LinkedInProfileActivity[];
  /** Profiles in the People Also Viewed section when present. */
  people_also_viewed?: LinkedInProfileRelatedPerson[];
  /** Skills listed on the profile when present. */
  skills?: unknown[];
  /** Languages listed on the profile when present. */
  languages?: unknown[];
  /** Certifications listed on the profile when present. */
  certifications?: unknown[];
  /** Projects listed on the profile when present. */
  projects?: unknown[];
  /** Publications listed on the profile when present. */
  publications?: unknown[];
  /** Honors and awards listed on the profile when present. */
  honors_awards?: unknown[];
  /** Volunteering entries listed on the profile when present. */
  volunteering?: unknown[];
}

/** Response of `POST /v1/linkedin/profile`. */
export interface LinkedInProfileResponse {
  search_parameters: LinkedInProfileResponseSearchParameters;
  profile: LinkedInProfile;
  /** Credits settled for this call (10 to 20). */
  credits: number;
}

export interface LinkedInProfileResponseSearchParameters {
  /** Public route path (`/v1/linkedin/profile`). */
  engine: string;
  linkedin_url?: string | null;
  handle?: string | null;
}

/** Structured office or headquarters address. */
export interface LinkedInCompanyLocation {
  street?: string | null;
  street2?: string | null;
  city?: string | null;
  region?: string | null;
  postal_code?: string | null;
  country?: string | null;
  headquarters?: boolean | null;
}

/** One featured or affiliated employee shown on a LinkedIn company page. */
export interface LinkedInFeaturedEmployee {
  name?: string | null;
  title?: string | null;
  linkedin_url?: string | null;
  profile_picture?: string | null;
}

/** One recent company page update. */
export interface LinkedInCompanyUpdate {
  /** Update commentary text. */
  text?: string | null;
  /** Post URL. */
  url?: string | null;
  /** Publication timestamp or date string. */
  published_at?: string | number | null;
  likes?: number | null;
  comments?: number | null;
  reposts?: number | null;
  /** Attached image URL when present. */
  image?: string | null;
}

/** One similar or affiliated company listed on a LinkedIn company page. */
export interface LinkedInRelatedCompany {
  name?: string | null;
  linkedin_url?: string | null;
  industry?: string | null;
  location?: string | null;
  logo?: string | null;
}

/** LinkedIn company page. Optional sections are omitted when not present on the page. */
export interface LinkedInCompany {
  name: string;
  description?: string | null;
  website?: string | null;
  followers?: number | null;
  /** Displayed employee count range (e.g. `10,001+ employees`). */
  employees?: string | null;
  location?: string | null;
  /** Canonical company page link. */
  linkedin_url: string;
  company_id?: string | null;
  universal_name?: string | null;
  domain?: string | null;
  industry?: string | null;
  employee_count?: number | null;
  employee_range?: LinkedInCompanyEmployeeRange;
  headquarters?: LinkedInCompanyLocation;
  /** Office locations listed on the company page. */
  locations?: LinkedInCompanyLocation[];
  logo?: string | null;
  cover_image?: string | null;
  tagline?: string | null;
  founded?: number | string | null;
  company_type?: string | null;
  specialties?: string[];
  /** Featured employees shown on the company page when present. */
  featured_employees?: LinkedInFeaturedEmployee[];
  /** Recent updates posted by the company when present. */
  updates?: LinkedInCompanyUpdate[];
  /** Similar companies listed on the company page when present. */
  similar_companies?: LinkedInRelatedCompany[];
  /** Affiliated pages and subsidiaries listed on the company page when present. */
  affiliated_companies?: LinkedInRelatedCompany[];
  /** Timestamp indicating when the company snapshot was last updated. */
  last_updated?: string | number | null;
}

export interface LinkedInCompanyEmployeeRange {
  start?: number | null;
  end?: number | null;
}

/** Response of `POST /v1/linkedin/company`. */
export interface LinkedInCompanyResponse {
  search_parameters: LinkedInCompanyResponseSearchParameters;
  company: LinkedInCompany;
  /** Credits settled for this call (10 to 20). */
  credits: number;
}

export interface LinkedInCompanyResponseSearchParameters {
  /** Public route path (`/v1/linkedin/company`). */
  engine: string;
  linkedin_url?: string | null;
  handle?: string | null;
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

/** Query parameters for `GET /v1/datasets/{name}/latest`. */
export interface DatasetsLatestParams {
  /** Substring matched against the text columns. */
  q?: string;
  /**
   * @default 100
   * @minimum 1
   * @maximum 1000
   */
  limit?: number;
  /**
   * @default 0
   * @minimum 0
   * @maximum 1000000
   */
  offset?: number;
  /**
   * Also return items missing from the newest run.
   *
   * @default false
   */
  include_gone?: boolean;
}

/** Query parameters for `GET /v1/datasets/{name}/history`. */
export interface DatasetsHistoryParams {
  item_id: string;
}

/** Query parameters for `GET /v1/datasets/{name}/download`. */
export interface DatasetsDownloadParams {
  /**
   * A past day's file, while kept: the newest 7 days and the first of each of the last 12 months.
   * Omit for the latest, which holds the whole history.
   */
  day?: string | null;
}

/** Query parameters for `GET /v1/weather/forecast`. */
export interface WeatherForecastParams {
  /**
   * Latitude, WGS84.
   *
   * @minimum -90
   * @maximum 90
   */
  lat: number;
  /**
   * Longitude, WGS84.
   *
   * @minimum -180
   * @maximum 180
   */
  lon: number;
  /**
   * Hourly rows to return (MET Norway has about 60 hours of hourly steps, NWS 7 days).
   *
   * @default 48
   * @minimum 0
   * @maximum 168
   */
  hours?: number;
  /**
   * Daily rows to return, today first.
   *
   * @default 7
   * @minimum 1
   * @maximum 10
   */
  days?: number;
  /**
   * metric: °C, km/h, mm. imperial: °F, mph, in.
   *
   * @default "metric"
   */
  units?: 'metric' | 'imperial' | (string & {});
  /**
   * IANA time zone that groups hours into days (America/Toronto). Default: NWS's zone for US
   * points, else the nearest major city's within 100 km, else an offset from the longitude.
   */
  tz?: string | null;
  /**
   * auto: NWS for US points when it answers, MET Norway everywhere else and as the fallback.
   *
   * @default "auto"
   */
  source?: 'auto' | 'met_norway' | 'nws' | (string & {});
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

/** Query parameters for `GET /v1/async/jobs`. */
export interface AsyncJobsListParams {
  /**
   * Jobs per page, newest first.
   *
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /** The `next_cursor` from the previous page. */
  cursor?: string | null;
}

/** Query parameters for `GET /v1/async/jobs/{job_id}`. */
export interface AsyncJobsGetParams {
  /**
   * Include each completed item's response body. Leave false for a small status-only response.
   *
   * @default false
   */
  include_results?: boolean;
}

/** Query parameters for `GET /v1/async/schedules/{schedule_id}`. */
export interface AsyncJobsGetScheduleParams {
  /**
   * Also return the schedule's input rows.
   *
   * @default false
   */
  include_inputs?: boolean;
}

/** Query parameters for `GET /v1/screenshot`. */
export interface ScreenshotsGetParams {
  /**
   * The page to capture: an absolute `http://` or `https://` URL on port 80, 443, 8080 or 8443.
   * Private, loopback and cloud-metadata addresses, and hosts on the scrape denylist, are refused
   * (422), as is any redirect to one.
   */
  url: string;
  /**
   * Image format: `png` (default, lossless), `jpeg` (`jpg` accepted) or `webp`.
   *
   * @default "png"
   */
  format?: 'png' | 'jpeg' | 'webp' | (string & {});
  /** JPEG or WebP quality, 1-100 (default 80). Not for `png`, which is lossless (422). */
  quality?: number | null;
  /**
   * Capture the whole scrollable page instead of the viewport. Not with `selector`.
   *
   * @default false
   */
  full_page?: boolean;
  /**
   * Viewport width in CSS pixels, 320-3840 (default 1440).
   *
   * @default 1440
   * @minimum 320
   * @maximum 3840
   */
  width?: number;
  /**
   * Viewport height in CSS pixels, 240-2160 (default 900). With `full_page` the image is as tall
   * as the page.
   *
   * @default 900
   * @minimum 240
   * @maximum 2160
   */
  height?: number;
  /**
   * Device pixel ratio, 1-3: `2` gives a retina image twice the viewport's size in pixels.
   *
   * @default 1
   * @minimum 1
   * @maximum 3
   */
  scale?: number;
  /**
   * When the page counts as loaded: `domcontentloaded` (HTML parsed), `load` (default: images and
   * styles in) or `networkidle` (no requests for 500 ms). `load` and `networkidle` are waited for
   * as long as `timeout_s` allows; a page that never settles is captured as it stands.
   *
   * @default "load"
   */
  wait_until?: 'domcontentloaded' | 'load' | 'networkidle' | (string & {});
  /**
   * CSS selector to wait for before the capture, e.g. `#prices .row`. Never appearing within
   * `timeout_s` is a free 503: retry, or allow more time.
   */
  wait_for?: string | null;
  /**
   * A further fixed wait, in milliseconds (0-10000), before the capture.
   *
   * @default 0
   * @minimum 0
   * @maximum 10000
   */
  wait_ms?: number;
  /**
   * Capture only the first element matching this CSS selector (waited for until it is visible),
   * e.g. `#chart`.
   */
  selector?: string | null;
  /**
   * Use the premium network from the first attempt, for sites that block standard requests. 75
   * credits instead of 1-5.
   *
   * @default false
   */
  premium?: boolean;
  /**
   * Two-letter country (ISO 3166-1) the page must be loaded from, e.g. `DE`, for local prices,
   * language and consent banners. 5 credits.
   */
  country?: CountryMarket | (string & {}) | null;
  /**
   * Seconds the whole capture may take, every attempt included: at most 90 (default 45). Running
   * out is a free 503 with Retry-After.
   *
   * @default 45
   * @minimum 1
   * @maximum 90
   */
  timeout_s?: number;
  /**
   * Keep the same IP address across requests that share this id (letters, digits, `_`, `-`; up to
   * 64); ids are scoped to your API key.
   */
  session_id?: string | null;
  /**
   * `image` (default): the image itself, with the site's status in `X-Upstream-Status`. `json`: a JSON object with the image base64-encoded in `image`, plus the status and metadata.
   *
   * @default "image"
   */
  response_type?: 'image' | 'json' | (string & {});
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
