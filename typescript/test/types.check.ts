// Compile-time checks: `npm run typecheck` fails if a @ts-expect-error below stops being an error
// (the API surface got looser than intended) or if a valid call stops compiling.
import type { ApiResponse, CalendarResponse } from '../src/index.js';
import { ScraperCompany } from '../src/index.js';

const client = new ScraperCompany({ apiKey: 'sk_x' });

export async function typeChecks(): Promise<void> {
  // @ts-expect-error `token` is required
  await client.googleHotels.calendar({ days: 30 });
  // @ts-expect-error unknown parameters are rejected
  await client.googleHotels.calendar({ token: 'x', nights: 3 });
  // @ts-expect-error days is a number
  await client.googleHotels.calendar({ token: 'x', days: '90' });

  // Enum parameters autocomplete the documented values but accept any string (new markets work before an upgrade).
  await client.googleHotels.calendar({ token: 'x', market: 'IN', currency: 'USD', basis: 'cheapest' });

  const res: ApiResponse<CalendarResponse> = await client.googleHotels.calendar({ token: 'x' });
  const rate: number | undefined = res.data.rates[0]?.rate;
  const charged: number | null = res.creditsCharged;
  const requestId: string | null = res.requestId;
  void [rate, charged, requestId];

  // Path parameters are positional; query parameters are optional.
  await client.account.getRequest('req_1');
  await client.account.listRequests();
  await client.account.listRequests({ limit: 5 });
  // @ts-expect-error getRequest needs the request id
  await client.account.getRequest();
}
