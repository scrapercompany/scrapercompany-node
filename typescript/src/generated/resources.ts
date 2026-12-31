// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { Transport } from '../core.js';

import { GoogleHotels, GoogleFlights, Booking, Expedia, HotelsCom, Agoda, Tripadvisor, Hostelworld, Airbnb, Vrbo, Official, Ota, CalendarJobs, Amadeus, Attractions, Aviation, CarRental, Cruisemapper, Flightstats, Flixbus, Getyourguide, Ikyu, Jalan, Klook, Lastminute, Maritime, Opentable, Rakuten, Ryanair, Skyscanner, Tiqets, Tripcom, Trivago, Viator, YahooTravel, Yanolja, Zenhotels } from './resources/travel.js';

import { WebScraping, Screenshots } from './resources/web.js';

import { GoogleSearch, Bing, GoogleMaps, GoogleTrends, GoogleShopping, Duckduckgo, GoogleAds, Keywords, LinkedinAds, MetaAds, Naver, Similarweb, Yahoo } from './resources/search.js';

import { Amazon, Walmart, Shopify, GooglePlay, AppStore, Alibaba1688, Autoscout24, Autotrader, Cargurus, Craigslist, Ebay, Etsy, Homedepot, Idealo, Karrot, Kickstarter, Kijiji, Kleinanzeigen, OpenFoodFacts, Pricecharting, Recalls, Resy, Reverb, Subito, Target, Tcgplayer, Ubereats, Vinted, Zalando } from './resources/ecommerce.js';

import { Youtube, Anilist, Bilibili, Bluesky, Dribbble, FacebookPages, GeniusMusic, Goodreads, Instagram, Kick, Letterboxd, Linktree, Pexels, Pinterest, Podcasts, Snapchat, Soundcloud, Spotify, Steam, Substack, Telegram, Threads, Tiktok, TruthSocial, Twitch, X, Zalo } from './resources/social.js';

import { GoogleJobs, Linkedin, Indeed, Careers, Arbeitnow, Bayt, Dice, Himalayas, HiringCafe, Jobicy, Naukri, Naukrigulf, Reed, Remoteok, Remotive, Seek, Stepstone, Upwork, WelcomeToTheJungle, Wellfound, Xing } from './resources/jobs.js';

import { Zillow, Redfin, Realtor, Crexi, Streeteasy, Apartments, Domain, Fotocasa, Onthemarket, Otodom, Properati, Rightmove, UsRealEstateAgents, Zoopla } from './resources/real_estate.js';

import { Draftkings, Espn, Events, FacebookEvents, Meetup, Odds, Transfermarkt } from './resources/events.js';

import { Banking, Coingecko, Coinpaprika, Compliance, CryptoPerpetuals, Defillama, Dexscreener, EarningsCalendar, Fdic, Finance, Finviz, Geckoterminal, SecEdgar, Tax, UsTreasury, WorldBank, YahooFinance } from './resources/finance.js';

import { Bbb, BrazilCnpj, BusinessesForSale, CaliforniaBar, Capterra, Cfpb, Clutch, CmsHospitals, CodeViolations, Comexstat, CompaniesHouse, CompanyEnrichment, Corporate, Domains, EmailVerifier, EpaEcho, EstoniaCompanies, EuTed, FacebookMarketplace, FederalRegister, FloridaBar, FloridaSunbiz, FloridaUcc, FmcsaCarriers, FranceCompanies, FranceRge, G2, GleifLei, GrantsGov, GreeceGemi, Importyeti, Nhtsa, Northdata, NorwayBrreg, Npi, Openvc, People, PortugalCompanies, SingaporeAcra, SwitzerlandZefix, Thomasnet, Trustpilot, UkCharities, UkContracts, UsAttorneys, UsCongress, UsEntities, UsLicenses, UsNonprofits, UsPermits, Usaspending, WebsiteContacts, Ycombinator } from './resources/business.js';

import { Archive, Arxiv, Clinicaltrials, Crossref, DockerHub, Email, FirefoxAddons, Geo, Github, HackerNews, Huggingface, Nominatim, Npm, Nuget, Nvd, Nws, Openalex, Orcid, Packagist, Pubmed, Reference, StackExchange, TechStack, Telecom, VscodeMarketplace, Weather, Wikipedia, Wordpress } from './resources/developer.js';

import { Datasets, AsyncJobs, Markets, Account, StoredRates } from './resources/data.js';

export * from './resources/travel.js';
export * from './resources/web.js';
export * from './resources/search.js';
export * from './resources/ecommerce.js';
export * from './resources/social.js';
export * from './resources/jobs.js';
export * from './resources/real_estate.js';
export * from './resources/events.js';
export * from './resources/finance.js';
export * from './resources/business.js';
export * from './resources/developer.js';
export * from './resources/data.js';

/** All resources, lazily attached to the client as properties. */
export class Resources {
  readonly #transport: Transport;
  readonly #cache = new Map<string, unknown>();

  constructor(client: Transport) {
    this.#transport = client;
  }

  #get<R>(key: string, Ctor: new (client: Transport) => R): R {
    let inst = this.#cache.get(key) as R | undefined;
    if (!inst) {
      inst = new Ctor(this.#transport);
      this.#cache.set(key, inst);
    }
    return inst;
  }
  get googleHotels(): GoogleHotels { return this.#get('googleHotels', GoogleHotels); }
  get googleFlights(): GoogleFlights { return this.#get('googleFlights', GoogleFlights); }
  get booking(): Booking { return this.#get('booking', Booking); }
  get expedia(): Expedia { return this.#get('expedia', Expedia); }
  get hotelsCom(): HotelsCom { return this.#get('hotelsCom', HotelsCom); }
  get agoda(): Agoda { return this.#get('agoda', Agoda); }
  get tripadvisor(): Tripadvisor { return this.#get('tripadvisor', Tripadvisor); }
  get hostelworld(): Hostelworld { return this.#get('hostelworld', Hostelworld); }
  get airbnb(): Airbnb { return this.#get('airbnb', Airbnb); }
  get vrbo(): Vrbo { return this.#get('vrbo', Vrbo); }
  get official(): Official { return this.#get('official', Official); }
  get ota(): Ota { return this.#get('ota', Ota); }
  get calendarJobs(): CalendarJobs { return this.#get('calendarJobs', CalendarJobs); }
  get amadeus(): Amadeus { return this.#get('amadeus', Amadeus); }
  get attractions(): Attractions { return this.#get('attractions', Attractions); }
  get aviation(): Aviation { return this.#get('aviation', Aviation); }
  get carRental(): CarRental { return this.#get('carRental', CarRental); }
  get cruisemapper(): Cruisemapper { return this.#get('cruisemapper', Cruisemapper); }
  get flightstats(): Flightstats { return this.#get('flightstats', Flightstats); }
  get flixbus(): Flixbus { return this.#get('flixbus', Flixbus); }
  get getyourguide(): Getyourguide { return this.#get('getyourguide', Getyourguide); }
  get ikyu(): Ikyu { return this.#get('ikyu', Ikyu); }
  get jalan(): Jalan { return this.#get('jalan', Jalan); }
  get klook(): Klook { return this.#get('klook', Klook); }
  get lastminute(): Lastminute { return this.#get('lastminute', Lastminute); }
  get maritime(): Maritime { return this.#get('maritime', Maritime); }
  get opentable(): Opentable { return this.#get('opentable', Opentable); }
  get rakuten(): Rakuten { return this.#get('rakuten', Rakuten); }
  get ryanair(): Ryanair { return this.#get('ryanair', Ryanair); }
  get skyscanner(): Skyscanner { return this.#get('skyscanner', Skyscanner); }
  get tiqets(): Tiqets { return this.#get('tiqets', Tiqets); }
  get tripcom(): Tripcom { return this.#get('tripcom', Tripcom); }
  get trivago(): Trivago { return this.#get('trivago', Trivago); }
  get viator(): Viator { return this.#get('viator', Viator); }
  get yahooTravel(): YahooTravel { return this.#get('yahooTravel', YahooTravel); }
  get yanolja(): Yanolja { return this.#get('yanolja', Yanolja); }
  get zenhotels(): Zenhotels { return this.#get('zenhotels', Zenhotels); }
  get webScraping(): WebScraping { return this.#get('webScraping', WebScraping); }
  get screenshots(): Screenshots { return this.#get('screenshots', Screenshots); }
  get googleSearch(): GoogleSearch { return this.#get('googleSearch', GoogleSearch); }
  get bing(): Bing { return this.#get('bing', Bing); }
  get googleMaps(): GoogleMaps { return this.#get('googleMaps', GoogleMaps); }
  get googleTrends(): GoogleTrends { return this.#get('googleTrends', GoogleTrends); }
  get googleShopping(): GoogleShopping { return this.#get('googleShopping', GoogleShopping); }
  get duckduckgo(): Duckduckgo { return this.#get('duckduckgo', Duckduckgo); }
  get googleAds(): GoogleAds { return this.#get('googleAds', GoogleAds); }
  get keywords(): Keywords { return this.#get('keywords', Keywords); }
  get linkedinAds(): LinkedinAds { return this.#get('linkedinAds', LinkedinAds); }
  get metaAds(): MetaAds { return this.#get('metaAds', MetaAds); }
  get naver(): Naver { return this.#get('naver', Naver); }
  get similarweb(): Similarweb { return this.#get('similarweb', Similarweb); }
  get yahoo(): Yahoo { return this.#get('yahoo', Yahoo); }
  get amazon(): Amazon { return this.#get('amazon', Amazon); }
  get walmart(): Walmart { return this.#get('walmart', Walmart); }
  get shopify(): Shopify { return this.#get('shopify', Shopify); }
  get googlePlay(): GooglePlay { return this.#get('googlePlay', GooglePlay); }
  get appStore(): AppStore { return this.#get('appStore', AppStore); }
  get alibaba1688(): Alibaba1688 { return this.#get('alibaba1688', Alibaba1688); }
  get autoscout24(): Autoscout24 { return this.#get('autoscout24', Autoscout24); }
  get autotrader(): Autotrader { return this.#get('autotrader', Autotrader); }
  get cargurus(): Cargurus { return this.#get('cargurus', Cargurus); }
  get craigslist(): Craigslist { return this.#get('craigslist', Craigslist); }
  get ebay(): Ebay { return this.#get('ebay', Ebay); }
  get etsy(): Etsy { return this.#get('etsy', Etsy); }
  get homedepot(): Homedepot { return this.#get('homedepot', Homedepot); }
  get idealo(): Idealo { return this.#get('idealo', Idealo); }
  get karrot(): Karrot { return this.#get('karrot', Karrot); }
  get kickstarter(): Kickstarter { return this.#get('kickstarter', Kickstarter); }
  get kijiji(): Kijiji { return this.#get('kijiji', Kijiji); }
  get kleinanzeigen(): Kleinanzeigen { return this.#get('kleinanzeigen', Kleinanzeigen); }
  get openFoodFacts(): OpenFoodFacts { return this.#get('openFoodFacts', OpenFoodFacts); }
  get pricecharting(): Pricecharting { return this.#get('pricecharting', Pricecharting); }
  get recalls(): Recalls { return this.#get('recalls', Recalls); }
  get resy(): Resy { return this.#get('resy', Resy); }
  get reverb(): Reverb { return this.#get('reverb', Reverb); }
  get subito(): Subito { return this.#get('subito', Subito); }
  get target(): Target { return this.#get('target', Target); }
  get tcgplayer(): Tcgplayer { return this.#get('tcgplayer', Tcgplayer); }
  get ubereats(): Ubereats { return this.#get('ubereats', Ubereats); }
  get vinted(): Vinted { return this.#get('vinted', Vinted); }
  get zalando(): Zalando { return this.#get('zalando', Zalando); }
  get youtube(): Youtube { return this.#get('youtube', Youtube); }
  get anilist(): Anilist { return this.#get('anilist', Anilist); }
  get bilibili(): Bilibili { return this.#get('bilibili', Bilibili); }
  get bluesky(): Bluesky { return this.#get('bluesky', Bluesky); }
  get dribbble(): Dribbble { return this.#get('dribbble', Dribbble); }
  get facebookPages(): FacebookPages { return this.#get('facebookPages', FacebookPages); }
  get geniusMusic(): GeniusMusic { return this.#get('geniusMusic', GeniusMusic); }
  get goodreads(): Goodreads { return this.#get('goodreads', Goodreads); }
  get instagram(): Instagram { return this.#get('instagram', Instagram); }
  get kick(): Kick { return this.#get('kick', Kick); }
  get letterboxd(): Letterboxd { return this.#get('letterboxd', Letterboxd); }
  get linktree(): Linktree { return this.#get('linktree', Linktree); }
  get pexels(): Pexels { return this.#get('pexels', Pexels); }
  get pinterest(): Pinterest { return this.#get('pinterest', Pinterest); }
  get podcasts(): Podcasts { return this.#get('podcasts', Podcasts); }
  get snapchat(): Snapchat { return this.#get('snapchat', Snapchat); }
  get soundcloud(): Soundcloud { return this.#get('soundcloud', Soundcloud); }
  get spotify(): Spotify { return this.#get('spotify', Spotify); }
  get steam(): Steam { return this.#get('steam', Steam); }
  get substack(): Substack { return this.#get('substack', Substack); }
  get telegram(): Telegram { return this.#get('telegram', Telegram); }
  get threads(): Threads { return this.#get('threads', Threads); }
  get tiktok(): Tiktok { return this.#get('tiktok', Tiktok); }
  get truthSocial(): TruthSocial { return this.#get('truthSocial', TruthSocial); }
  get twitch(): Twitch { return this.#get('twitch', Twitch); }
  get x(): X { return this.#get('x', X); }
  get zalo(): Zalo { return this.#get('zalo', Zalo); }
  get googleJobs(): GoogleJobs { return this.#get('googleJobs', GoogleJobs); }
  get linkedin(): Linkedin { return this.#get('linkedin', Linkedin); }
  get indeed(): Indeed { return this.#get('indeed', Indeed); }
  get careers(): Careers { return this.#get('careers', Careers); }
  get arbeitnow(): Arbeitnow { return this.#get('arbeitnow', Arbeitnow); }
  get bayt(): Bayt { return this.#get('bayt', Bayt); }
  get dice(): Dice { return this.#get('dice', Dice); }
  get himalayas(): Himalayas { return this.#get('himalayas', Himalayas); }
  get hiringCafe(): HiringCafe { return this.#get('hiringCafe', HiringCafe); }
  get jobicy(): Jobicy { return this.#get('jobicy', Jobicy); }
  get naukri(): Naukri { return this.#get('naukri', Naukri); }
  get naukrigulf(): Naukrigulf { return this.#get('naukrigulf', Naukrigulf); }
  get reed(): Reed { return this.#get('reed', Reed); }
  get remoteok(): Remoteok { return this.#get('remoteok', Remoteok); }
  get remotive(): Remotive { return this.#get('remotive', Remotive); }
  get seek(): Seek { return this.#get('seek', Seek); }
  get stepstone(): Stepstone { return this.#get('stepstone', Stepstone); }
  get upwork(): Upwork { return this.#get('upwork', Upwork); }
  get welcomeToTheJungle(): WelcomeToTheJungle { return this.#get('welcomeToTheJungle', WelcomeToTheJungle); }
  get wellfound(): Wellfound { return this.#get('wellfound', Wellfound); }
  get xing(): Xing { return this.#get('xing', Xing); }
  get zillow(): Zillow { return this.#get('zillow', Zillow); }
  get redfin(): Redfin { return this.#get('redfin', Redfin); }
  get realtor(): Realtor { return this.#get('realtor', Realtor); }
  get crexi(): Crexi { return this.#get('crexi', Crexi); }
  get streeteasy(): Streeteasy { return this.#get('streeteasy', Streeteasy); }
  get apartments(): Apartments { return this.#get('apartments', Apartments); }
  get domain(): Domain { return this.#get('domain', Domain); }
  get fotocasa(): Fotocasa { return this.#get('fotocasa', Fotocasa); }
  get onthemarket(): Onthemarket { return this.#get('onthemarket', Onthemarket); }
  get otodom(): Otodom { return this.#get('otodom', Otodom); }
  get properati(): Properati { return this.#get('properati', Properati); }
  get rightmove(): Rightmove { return this.#get('rightmove', Rightmove); }
  get usRealEstateAgents(): UsRealEstateAgents { return this.#get('usRealEstateAgents', UsRealEstateAgents); }
  get zoopla(): Zoopla { return this.#get('zoopla', Zoopla); }
  get draftkings(): Draftkings { return this.#get('draftkings', Draftkings); }
  get espn(): Espn { return this.#get('espn', Espn); }
  get events(): Events { return this.#get('events', Events); }
  get facebookEvents(): FacebookEvents { return this.#get('facebookEvents', FacebookEvents); }
  get meetup(): Meetup { return this.#get('meetup', Meetup); }
  get odds(): Odds { return this.#get('odds', Odds); }
  get transfermarkt(): Transfermarkt { return this.#get('transfermarkt', Transfermarkt); }
  get banking(): Banking { return this.#get('banking', Banking); }
  get coingecko(): Coingecko { return this.#get('coingecko', Coingecko); }
  get coinpaprika(): Coinpaprika { return this.#get('coinpaprika', Coinpaprika); }
  get compliance(): Compliance { return this.#get('compliance', Compliance); }
  get cryptoPerpetuals(): CryptoPerpetuals { return this.#get('cryptoPerpetuals', CryptoPerpetuals); }
  get defillama(): Defillama { return this.#get('defillama', Defillama); }
  get dexscreener(): Dexscreener { return this.#get('dexscreener', Dexscreener); }
  get earningsCalendar(): EarningsCalendar { return this.#get('earningsCalendar', EarningsCalendar); }
  get fdic(): Fdic { return this.#get('fdic', Fdic); }
  get finance(): Finance { return this.#get('finance', Finance); }
  get finviz(): Finviz { return this.#get('finviz', Finviz); }
  get geckoterminal(): Geckoterminal { return this.#get('geckoterminal', Geckoterminal); }
  get secEdgar(): SecEdgar { return this.#get('secEdgar', SecEdgar); }
  get tax(): Tax { return this.#get('tax', Tax); }
  get usTreasury(): UsTreasury { return this.#get('usTreasury', UsTreasury); }
  get worldBank(): WorldBank { return this.#get('worldBank', WorldBank); }
  get yahooFinance(): YahooFinance { return this.#get('yahooFinance', YahooFinance); }
  get bbb(): Bbb { return this.#get('bbb', Bbb); }
  get brazilCnpj(): BrazilCnpj { return this.#get('brazilCnpj', BrazilCnpj); }
  get businessesForSale(): BusinessesForSale { return this.#get('businessesForSale', BusinessesForSale); }
  get californiaBar(): CaliforniaBar { return this.#get('californiaBar', CaliforniaBar); }
  get capterra(): Capterra { return this.#get('capterra', Capterra); }
  get cfpb(): Cfpb { return this.#get('cfpb', Cfpb); }
  get clutch(): Clutch { return this.#get('clutch', Clutch); }
  get cmsHospitals(): CmsHospitals { return this.#get('cmsHospitals', CmsHospitals); }
  get codeViolations(): CodeViolations { return this.#get('codeViolations', CodeViolations); }
  get comexstat(): Comexstat { return this.#get('comexstat', Comexstat); }
  get companiesHouse(): CompaniesHouse { return this.#get('companiesHouse', CompaniesHouse); }
  get companyEnrichment(): CompanyEnrichment { return this.#get('companyEnrichment', CompanyEnrichment); }
  get corporate(): Corporate { return this.#get('corporate', Corporate); }
  get domains(): Domains { return this.#get('domains', Domains); }
  get emailVerifier(): EmailVerifier { return this.#get('emailVerifier', EmailVerifier); }
  get epaEcho(): EpaEcho { return this.#get('epaEcho', EpaEcho); }
  get estoniaCompanies(): EstoniaCompanies { return this.#get('estoniaCompanies', EstoniaCompanies); }
  get euTed(): EuTed { return this.#get('euTed', EuTed); }
  get facebookMarketplace(): FacebookMarketplace { return this.#get('facebookMarketplace', FacebookMarketplace); }
  get federalRegister(): FederalRegister { return this.#get('federalRegister', FederalRegister); }
  get floridaBar(): FloridaBar { return this.#get('floridaBar', FloridaBar); }
  get floridaSunbiz(): FloridaSunbiz { return this.#get('floridaSunbiz', FloridaSunbiz); }
  get floridaUcc(): FloridaUcc { return this.#get('floridaUcc', FloridaUcc); }
  get fmcsaCarriers(): FmcsaCarriers { return this.#get('fmcsaCarriers', FmcsaCarriers); }
  get franceCompanies(): FranceCompanies { return this.#get('franceCompanies', FranceCompanies); }
  get franceRge(): FranceRge { return this.#get('franceRge', FranceRge); }
  get g2(): G2 { return this.#get('g2', G2); }
  get gleifLei(): GleifLei { return this.#get('gleifLei', GleifLei); }
  get grantsGov(): GrantsGov { return this.#get('grantsGov', GrantsGov); }
  get greeceGemi(): GreeceGemi { return this.#get('greeceGemi', GreeceGemi); }
  get importyeti(): Importyeti { return this.#get('importyeti', Importyeti); }
  get nhtsa(): Nhtsa { return this.#get('nhtsa', Nhtsa); }
  get northdata(): Northdata { return this.#get('northdata', Northdata); }
  get norwayBrreg(): NorwayBrreg { return this.#get('norwayBrreg', NorwayBrreg); }
  get npi(): Npi { return this.#get('npi', Npi); }
  get openvc(): Openvc { return this.#get('openvc', Openvc); }
  get people(): People { return this.#get('people', People); }
  get portugalCompanies(): PortugalCompanies { return this.#get('portugalCompanies', PortugalCompanies); }
  get singaporeAcra(): SingaporeAcra { return this.#get('singaporeAcra', SingaporeAcra); }
  get switzerlandZefix(): SwitzerlandZefix { return this.#get('switzerlandZefix', SwitzerlandZefix); }
  get thomasnet(): Thomasnet { return this.#get('thomasnet', Thomasnet); }
  get trustpilot(): Trustpilot { return this.#get('trustpilot', Trustpilot); }
  get ukCharities(): UkCharities { return this.#get('ukCharities', UkCharities); }
  get ukContracts(): UkContracts { return this.#get('ukContracts', UkContracts); }
  get usAttorneys(): UsAttorneys { return this.#get('usAttorneys', UsAttorneys); }
  get usCongress(): UsCongress { return this.#get('usCongress', UsCongress); }
  get usEntities(): UsEntities { return this.#get('usEntities', UsEntities); }
  get usLicenses(): UsLicenses { return this.#get('usLicenses', UsLicenses); }
  get usNonprofits(): UsNonprofits { return this.#get('usNonprofits', UsNonprofits); }
  get usPermits(): UsPermits { return this.#get('usPermits', UsPermits); }
  get usaspending(): Usaspending { return this.#get('usaspending', Usaspending); }
  get websiteContacts(): WebsiteContacts { return this.#get('websiteContacts', WebsiteContacts); }
  get ycombinator(): Ycombinator { return this.#get('ycombinator', Ycombinator); }
  get archive(): Archive { return this.#get('archive', Archive); }
  get arxiv(): Arxiv { return this.#get('arxiv', Arxiv); }
  get clinicaltrials(): Clinicaltrials { return this.#get('clinicaltrials', Clinicaltrials); }
  get crossref(): Crossref { return this.#get('crossref', Crossref); }
  get dockerHub(): DockerHub { return this.#get('dockerHub', DockerHub); }
  get email(): Email { return this.#get('email', Email); }
  get firefoxAddons(): FirefoxAddons { return this.#get('firefoxAddons', FirefoxAddons); }
  get geo(): Geo { return this.#get('geo', Geo); }
  get github(): Github { return this.#get('github', Github); }
  get hackerNews(): HackerNews { return this.#get('hackerNews', HackerNews); }
  get huggingface(): Huggingface { return this.#get('huggingface', Huggingface); }
  get nominatim(): Nominatim { return this.#get('nominatim', Nominatim); }
  get npm(): Npm { return this.#get('npm', Npm); }
  get nuget(): Nuget { return this.#get('nuget', Nuget); }
  get nvd(): Nvd { return this.#get('nvd', Nvd); }
  get nws(): Nws { return this.#get('nws', Nws); }
  get openalex(): Openalex { return this.#get('openalex', Openalex); }
  get orcid(): Orcid { return this.#get('orcid', Orcid); }
  get packagist(): Packagist { return this.#get('packagist', Packagist); }
  get pubmed(): Pubmed { return this.#get('pubmed', Pubmed); }
  get reference(): Reference { return this.#get('reference', Reference); }
  get stackExchange(): StackExchange { return this.#get('stackExchange', StackExchange); }
  get techStack(): TechStack { return this.#get('techStack', TechStack); }
  get telecom(): Telecom { return this.#get('telecom', Telecom); }
  get vscodeMarketplace(): VscodeMarketplace { return this.#get('vscodeMarketplace', VscodeMarketplace); }
  get weather(): Weather { return this.#get('weather', Weather); }
  get wikipedia(): Wikipedia { return this.#get('wikipedia', Wikipedia); }
  get wordpress(): Wordpress { return this.#get('wordpress', Wordpress); }
  get datasets(): Datasets { return this.#get('datasets', Datasets); }
  get asyncJobs(): AsyncJobs { return this.#get('asyncJobs', AsyncJobs); }
  get markets(): Markets { return this.#get('markets', Markets); }
  get account(): Account { return this.#get('account', Account); }
  get storedRates(): StoredRates { return this.#get('storedRates', StoredRates); }
}
