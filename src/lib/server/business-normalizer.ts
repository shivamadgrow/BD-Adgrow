import { Business, LeadScoreBreakdown } from '@/types';
import { webResearchReviewByName } from '@/lib/research-review';

type StoredBusiness = Record<string, any>;

function normalizeWebsiteStatus(value: string | undefined): Business['websiteStatus'] {
  if (value === 'verified_present' || value === 'has_website' || value === 'website_exists') {
    return 'verified_present';
  }
  if (value === 'not_listed_in_source' || value === 'not_listed') return 'not_listed';
  if (value === 'not_found') return 'not_found';
  return value as Business['websiteStatus'] || 'unknown';
}

function normalizePhoneStatus(value: string | undefined, phone?: string): Business['phoneStatus'] {
  if ((value === 'verified_present' || value === 'available') && phone) return 'available';
  if (value === 'unverified') return 'unverified';
  return 'not_listed';
}

function normalizePriority(value: string | undefined): LeadScoreBreakdown['priority'] {
  const letter = value?.replace('Priority ', '').trim();
  if (letter === 'A' || letter === 'B' || letter === 'C') return letter;
  return 'C';
}

function normalizeScore(stored: StoredBusiness, business: Partial<Business>): LeadScoreBreakdown {
  if (stored.score && typeof stored.score.totalScore === 'number') {
    return {
      totalScore: stored.score.totalScore,
      priority: normalizePriority(stored.score.priority),
      confidence: stored.score.confidence === 'High' || stored.score.confidence === 'high' ? 'high' : 'medium',
      factors: stored.score.factors || {
        digitalGapSeverity: stored.score.digitalPresenceGap || 0,
        commercialPotential: stored.score.commercialFitAndReviews || 0,
        contactReachability: stored.score.contactChannelAvailability || 0,
        marketRelevance: stored.score.industryTicketSize || 0,
      },
      recommendation: stored.score.rationale || 'Promising business opportunity requiring verification.',
    };
  }

  return {
    totalScore: 0,
    priority: 'C',
    confidence: 'low',
    factors: { digitalGapSeverity: 0, commercialPotential: 0, contactReachability: 0, marketRelevance: 0 },
    recommendation: 'Lead score is pending verification.',
  };
}

/**
 * Drops a "no website" opportunity when a live website was separately verified for the
 * same business (stale audit vs. newer verification pass disagreeing on the same fact).
 */
function filterContradictedOpportunities(stored: StoredBusiness): any[] {
  const opportunities = stored.opportunities || [];
  const hasVerifiedWebsite = stored.verifiedWebsiteStatus === 'website_exists' && !!stored.verifiedWebsiteUrl;
  if (!hasVerifiedWebsite) return opportunities;

  return opportunities.filter((opp: any) => {
    const claimsNoWebsite = opp.serviceType === 'website_development'
      && typeof opp.recommendedPitch === 'string'
      && opp.recommendedPitch.toLowerCase().includes('no website');
    return !claimsNoWebsite;
  });
}

/** Converts the current MongoDB document shape and older app records to the UI model. */
export function normalizeStoredBusiness(stored: StoredBusiness): Business {
  const phone = stored.phone || stored.phoneNumber;
  const website = stored.website || stored.websiteUrl;
  const location = stored.location || {
    countryCode: stored.countryCode || '',
    countryName: stored.country || '',
    region: stored.stateOrRegion || '',
    city: stored.city || '',
    lat: stored.latitude || 0,
    lng: stored.longitude || 0,
  };
  const business: Partial<Business> = {
    name: stored.name || 'Unknown business',
    category: stored.category || stored.primaryCategory || 'Business',
    categoryId: stored.categoryId || 'cat-pro-services',
    industryGroup: stored.industryGroup || stored.parentIndustry || 'Commercial Services',
    location,
    formattedAddress: stored.formattedAddress || stored.address || '',
    phone,
    phoneStatus: normalizePhoneStatus(stored.phoneStatus, phone),
    website,
    websiteStatus: normalizeWebsiteStatus(stored.websiteStatus),
    rating: stored.rating || 0,
    reviewCount: stored.reviewCount || 0,
    profileCompleteness: typeof stored.profileCompleteness === 'number'
      ? stored.profileCompleteness
      : stored.profileCompleteness?.score || 0,
    photosCount: stored.photosCount || 0,
    hasOpeningHours: stored.hasOpeningHours ?? true,
    claimedGbp: stored.claimedGbp ?? false,
    webResearchReview: stored.webResearchReview || webResearchReviewByName[stored.name],
  };

  return {
    ...stored,
    ...business,
    id: stored.id,
    sourceProvider: stored.sourceProvider === 'google_places' ? 'google_places' : stored.sourceProvider === 'openstreetmap_registry' ? 'openstreetmap' : 'web_directory',
    sourceId: stored.sourceId || stored.providerBusinessId || stored.id,
    opportunities: filterContradictedOpportunities(stored),
    score: normalizeScore(stored, business),
    lastVerifiedDate: stored.lastVerifiedDate || stored.lastVerifiedAt || new Date().toISOString().split('T')[0],
  } as Business;
}
