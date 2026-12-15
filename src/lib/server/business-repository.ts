import { Business } from '@/types';
import delhiNcrLeads from '@/data/delhi-ncr-leads.json';
import { normalizeStoredBusiness } from './business-normalizer';

// Reads the saved business list from a bundled JSON file instead of MongoDB, so the
// discovery table works on any deployment (e.g. Vercel) without a database connection
// configured. Re-export this file whenever the underlying lead data changes.
export async function getAllBusinesses(): Promise<Business[]> {
  return delhiNcrLeads.map((lead) => normalizeStoredBusiness(lead as Record<string, any>));
}
