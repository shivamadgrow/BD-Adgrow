import { WebResearchReview } from '@/types';

const reviewedAt = '2026-12-15';

const review = (
  status: WebResearchReview['status'],
  summary: string,
  websiteDecision: string,
  sources?: WebResearchReview['sources'],
): WebResearchReview => ({ reviewedAt, status, summary, websiteDecision, sources });

export const webResearchReviewByName: Record<string, WebResearchReview> = {
  'Sukhda Hospital': review('different_business', 'The Hisar Sukhda website belongs to a different location and could not be confirmed as a Gurugram branch.', 'Do not attach the Hisar website.', [{ label: 'Hisar website', url: 'https://www.sukhdahospitalhisar.com/' }]),
  'Perfect Vision Eye Care Centre And Optical': review('different_business', 'The Perfect Eye Care website is for Vikaspuri, New Delhi, not this Sector 93 Noida lead.', 'Do not attach the Vikaspuri website.', [{ label: 'Vikaspuri website', url: 'https://www.perfecteyecarecentre.com/' }]),
  'K S Optical': review('no_reliable_match', 'No reliable same-business website or branch match was found.', 'Keep website status unconfirmed.'),
  'Focal Point': review('same_business_no_site', 'A matching local listing was found at Sunehri Market, Sector 27, Noida, but no official website was confirmed.', 'Keep no official website.'),
  'Physio Ergo Health Care': review('possible_related', 'Dr. Ergo appears related by name, but its address differs and a branch relationship was not confirmed.', 'Do not attach the Dr. Ergo link as the official website.'),
  'Labomed Diagnostics': review('same_business_no_site', 'The listing and phone match Shop 5, Sikanderpur Bada, Sector 85, Gurugram.', 'Keep no official website.', [{ label: 'Matching listing', url: 'https://www.bajajfinserv.in/insurance/hospitals/labomed-diagnostics-in-gurgaon' }]),
  'Bio Tech Path Lab': review('no_reliable_match', 'No reliable same-business website or branch match was found.', 'Keep website status unconfirmed.'),
  'Aashirwad Diagnostics': review('closed_or_uncertain', 'A matching Greater Noida listing was found, but another directory reports that location as closed.', 'Do not add a website; review lead status separately.'),
  'North Western Diagnostics': review('no_reliable_match', 'No reliable same-business website or branch match was found.', 'Keep website status unconfirmed.'),
  'Anant Vision': review('same_business_no_site', 'Matching local listings were found for Shop 19, Sector 23 Market, Gurugram.', 'Keep no official website.'),
  'Prem Opticians': review('same_business_no_site', 'Matching local listings were found on New Railway Road near Saraswati Complex, Gurgaon.', 'Keep no official website.'),
  'S. R. Diagnostic Centre': review('possible_related', 'An old srdiagnostic.com record exists, but it is stale and not confirmed as an active official website for this lead.', 'Do not attach the old domain.'),
  'Dhawan Optics': review('same_business_no_site', 'A matching Sector 5 Rohini listing was found and its website is listed as unavailable.', 'Keep no official website.'),
  'Gagan Pathology & Imaging Centre': review('same_business_no_site', 'The exact F-26/22, Sector 7 Rohini address appears in public records.', 'Keep no official website.'),
  'Ballabgarh Nursing Home': review('same_business_no_site', 'Matching public listings confirm the Mukesh Colony, Ballabgarh address.', 'Keep no official website.'),
  'Gupta Nursing Home': review('same_business_no_site', 'Matching public listings confirm the Sector 16A, Faridabad address.', 'Keep no official website.'),
  'Amar Dental Clinic': review('same_business_no_site', 'A matching Badshahpur listing was found near Samrat Bakery on Main Sohna Road.', 'Keep no official website.'),
  'Faridabad Dental Care Centre': review('possible_related', 'Designer Smile Studio appears at the same address, but the relationship or rebrand was not confirmed.', 'Do not attach designersmilestudio.com.'),
  'Faridabad Pet Clinic & Surgery Centre': review('same_business_no_site', 'An exact public record was found for Shop 21-22, Ashoka Enclave-1, Sector 35, Faridabad.', 'Keep no official website.'),
  "Dr. Sawhney's Dental Clinic": review('same_business_no_site', 'A matching Chander Nagar listing confirms the D39 Ramprastha Colony address.', 'Keep no official website.', [{ label: 'Matching listing', url: 'https://www.drlogy.com/ghaziabad/clinic/dr.-sawhney-s-dental-clinic/question' }]),
  'Mridul Dental Care Centre': review('same_business_no_site', 'A matching listing confirms G-2 A-84 Rampuri, opposite Surya Nagar, Ghaziabad.', 'Keep no official website.', [{ label: 'Matching listing', url: 'https://www.drlogy.com/ghaziabad/clinic/mridul-dental-care-centre' }]),
  'Shivam Smile Dental Clinic': review('same_business_no_site', 'Matching listings confirm #104-105 Agarwal E Mall, Rohini Sector 7.', 'Keep no official website.', [{ label: 'Matching listing', url: 'https://www.drlogy.com/new-delhi/clinic/shivam-smile-dental-clinic' }]),
  'S.S. Dental Clinic': review('same_business_no_site', 'A matching listing confirms C-10/14, Sector 15, Rohini.', 'Keep no official website.'),
  "Dr. Vinay Chhabra's Pet Clinic": review('same_business_no_site', 'The doctor and clinic listing match E-219, Ground Floor, Lajpat Nagar 1.', 'Keep no official website.', [{ label: 'Matching listing', url: 'https://www.practo.com/delhi/doctor/vinay-chhabra-veterinarian' }]),
};
