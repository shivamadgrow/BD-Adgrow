import { getDb } from '@/lib/db/mongodb';
import { Business } from '@/types';
import { normalizeStoredBusiness } from '@/lib/server/business-normalizer';

const COLLECTION = 'businesses';

export async function getAllBusinesses(): Promise<Business[]> {
  const db = await getDb();
  const col = db.collection<Business>(COLLECTION);
  const stored = await col.find({}, { projection: { _id: 0 } }).toArray();
  return stored.map((business) => normalizeStoredBusiness(business as Record<string, any>));
}
