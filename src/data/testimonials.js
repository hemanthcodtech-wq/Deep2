/**
 * Testimonials configuration.
 * Set `isVerifiedReviewsAvailable: true` and populate `verifiedReviews` once actual customer reviews are collected.
 */
export const TESTIMONIALS_CONFIG = {
  isVerifiedReviewsAvailable: false,
  verifiedReviews: [],
  // Sample layout items clearly labelled in UI when verifiedReviews is empty
  samplePreviewItems: [
    {
      id: 'sample-1',
      name: 'Residential Apartment Client',
      role: 'Homeowner · 3 BHK Deep Cleaning',
      category: 'Residential Cleaning',
      rating: 5,
      isSample: true,
      quote:
        'Sample review placeholder — ready to display verified customer feedback on kitchen degreasing, bathroom descaling, and punctual team execution.',
    },
    {
      id: 'sample-2',
      name: 'Corporate Workplace Manager',
      role: 'Facility Lead · IT Park Office',
      category: 'Commercial Cleaning',
      rating: 5,
      isSample: true,
      quote:
        'Sample review placeholder — ready to showcase verified feedback from office and commercial clients regarding weekend scheduling and workstation detailing.',
    },
    {
      id: 'sample-3',
      name: 'Outpatient Clinic Coordinator',
      role: 'Clinic Administration',
      category: 'Healthcare Cleaning',
      rating: 5,
      isSample: true,
      quote:
        'Sample review placeholder — ready to feature confirmed testimonials from clinic and healthcare facility partners on color-coded hygiene discipline.',
    },
    {
      id: 'sample-4',
      name: 'Logistics Operations Lead',
      role: 'Warehouse Facility Manager',
      category: 'Industrial Cleaning',
      rating: 5,
      isSample: true,
      quote:
        'Sample review placeholder — ready to showcase verified feedback on aisle scrubbing, safety compliance, and post-cleaning handover.',
    },
  ],
};
