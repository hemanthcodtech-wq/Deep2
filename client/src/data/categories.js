export const SERVICE_CATEGORIES = [
  {
    id: 'residential',
    slug: 'residential',
    number: '01',
    name: 'Residential Deep Cleaning',
    shortName: 'Residential Cleaning',
    tagline: 'Spotless living spaces for apartments, independent houses, and villas.',
    heroDescription:
      'Detailed top-to-bottom residential deep cleaning designed for modern apartments, independent homes, and multi-level villas.',
    overview:
      'Daily sweeping and mopping rarely reach embedded dust in upholstery, kitchen grease films, bathroom limescale, and high-touch fixtures. Our residential deep cleaning teams work room by room using systematic checklists, HEPA-filtered vacuums, and surface-appropriate cleaning agents to restore freshness across your entire home.',
    image: '/images/service-residential.jpg',
    iconName: 'Home',
    popularServices: [
      { label: '1 BHK Apartments', slug: '1-bhk-apartment' },
      { label: '2 BHK Apartments', slug: '2-bhk-apartment' },
      { label: 'Independent 3 BHK Houses', slug: 'independent-3-bhk-house' },
      { label: 'Villas and Independent Houses', slug: 'villa-cleaning' },
    ],
    benefits: [
      'Thorough dust and grime removal across bedrooms, living areas, kitchens, and baths',
      'Surface-safe cleaning tailored for marble, granite, wood, glass, and fabric upholstery',
      'Reduces accumulated dust around window tracks, ceiling fans, vents, and baseboards',
      'Flexible morning or weekend scheduling with minimal disruption to family routines',
    ],
    process: [
      {
        step: '01',
        title: 'Dry Dusting & Cobweb Removal',
        detail: 'High-reach dusting of ceilings, fans, AC vents, cornices, and light fixtures.',
      },
      {
        step: '02',
        title: 'Kitchen & Bath Degreasing',
        detail: 'Targeted descaling of tiles, grout lines, sinks, chimney exteriors, and cabinets.',
      },
      {
        step: '03',
        title: 'Upholstery & Mattress Vacuuming',
        detail: 'Deep HEPA suction on sofas, curtains, mattresses, and carpets.',
      },
      {
        step: '04',
        title: 'Floor Scrubbing & Final Walkthrough',
        detail: 'Machine or microfiber scrubbing followed by a joint quality check.',
      },
    ],
    equipment: [
      'Commercial HEPA dry & wet vacuum cleaners',
      'Portable high-temperature steam cleaners for bath & kitchen grout',
      'Color-coded microfiber cloths to prevent cross-room transfer',
      'Surface-tested neutral pH cleaners and non-abrasive scrub pads',
    ],
    faqs: [
      {
        question: 'Do residents need to vacate the home during residential deep cleaning?',
        answer:
          'You do not need to vacate the property, though clearing fragile valuables and granting room-by-room access helps our team work safely and efficiently.',
      },
      {
        question: 'Are balconies, utility areas, and window channels included?',
        answer:
          'Yes, standard residential deep cleaning covers window sills, sliding tracks, balcony floors, and utility sink areas as specified in your scope.',
      },
      {
        question: 'Can we book kitchen-only or sofa-focused deep cleaning alongside full home service?',
        answer:
          'Yes. Every residential scope can be customised to include add-on upholstery shampooing, mattress treatment, or appliance exterior detailing.',
      },
    ],
  },
  {
    id: 'commercial',
    slug: 'commercial',
    number: '02',
    name: 'Commercial Deep Cleaning',
    shortName: 'Commercial Cleaning',
    tagline: 'Systematic cleaning for offices, hospitality venues, dining spaces, and campuses.',
    heroDescription:
      'Consistent, presentation-ready commercial deep cleaning tailored to corporate offices, IT parks, hospitality venues, restaurants, and educational institutions.',
    overview:
      'High-footfall commercial environments demand more than routine janitorial upkeep. Vijay Laxmi Deep Cleaning delivers structured deep cleaning for reception lobbies, workstations, meeting rooms, commercial dining areas, and campuses—scheduled during off-hours or weekends so your operations continue uninterrupted.',
    image: '/images/service-commercial.jpg',
    iconName: 'Building2',
    popularServices: [
      { label: 'Offices and IT Parks', slug: 'office-cleaning' },
      { label: 'Hotels and Resorts', slug: 'hotel-cleaning' },
      { label: 'Restaurants and Cafes', slug: 'restaurant-cafe-cleaning' },
      { label: 'Schools and Colleges', slug: 'school-college-cleaning' },
    ],
    benefits: [
      'Creates a cleaner, fresher first impression for clients, guests, and staff',
      'After-hours, night, and weekend scheduling tailored to business operations',
      'Zone-wise checklists covering workstations, glass partitions, pantries, and restrooms',
      'Consistent reporting and supervisor inspection before handover',
    ],
    process: [
      {
        step: '01',
        title: 'Site Walkthrough & Zoning',
        detail: 'Map high-traffic corridors, seating zones, pantry areas, and washrooms.',
      },
      {
        step: '02',
        title: 'Workstation & Glass Detailing',
        detail: 'Dust-free wiping of desks, partitions, cable trays, and glass facades.',
      },
      {
        step: '03',
        title: 'Pantry, Dining & Restroom Deep Clean',
        detail: 'Descaling fixtures, degreasing prep surfaces, and thorough washroom care.',
      },
      {
        step: '04',
        title: 'Mechanised Floor Care & Sign-Off',
        detail: 'Single-disc scrubbing or carpet extraction followed by supervisor sign-off.',
      },
    ],
    equipment: [
      'Single-disc floor scrubbers and low-moisture carpet extractors',
      'High-reach telescopic glass and facade squeegee kits',
      'Commercial wet/dry vacuums with quiet operation modes',
      'Color-coded commercial hygiene tools separating pantry and washroom zones',
    ],
    faqs: [
      {
        question: 'Can commercial deep cleaning be scheduled overnight or on Sundays?',
        answer:
          'Yes. Most of our office, restaurant, and campus clients prefer after-hours or weekend windows so daily business is never disrupted.',
      },
      {
        question: 'Do you handle recurring quarterly deep cleaning contracts for offices?',
        answer:
          'Yes, we support both one-time deep cleans and scheduled periodic deep cleaning plans based on your facility footfall.',
      },
      {
        question: 'What information do you need to quote a commercial property?',
        answer:
          'Approximate square footage, number of workstations or rooms, flooring types, and any special zones like cafeterias or glass partitions.',
      },
    ],
  },
  {
    id: 'industrial',
    slug: 'industrial',
    number: '03',
    name: 'Industrial Deep Cleaning',
    shortName: 'Industrial Cleaning',
    tagline: 'Heavy-duty cleaning for factories, warehouses, and storage facilities, subject to site requirements.',
    heroDescription:
      'Structured industrial cleaning for factories, manufacturing bays, warehouses, and godowns, planned around site safety rules and operational schedules.',
    overview:
      'Industrial floors, high-bay shelving, loading docks, and storage bays accumulate heavy dust, oil tracks, and packaging residue. Subject to site assessment and facility safety requirements, Vijay Laxmi Deep Cleaning deploys trained crews and heavy-duty scrubbing and vacuum equipment to restore clean, orderly industrial workspaces.',
    image: '/images/service-industrial.jpg',
    iconName: 'Factory',
    popularServices: [
      { label: 'Factories', slug: 'factory-cleaning' },
      { label: 'Industrial Facilities', slug: 'industrial-facility-cleaning' },
      { label: 'Warehouses', slug: 'warehouse-cleaning' },
      { label: 'Godowns', slug: 'godown-cleaning' },
    ],
    benefits: [
      'Clears heavy floor grime, dust accumulation, and warehouse aisle debris',
      'Improves visibility and cleanliness around racking, bays, and staff utility zones',
      'Planned around shift changes, dock schedules, and site safety briefings',
      'Scalable team size matched to large warehouse or plant square footage',
    ],
    process: [
      {
        step: '01',
        title: 'Site Assessment & Safety Alignment',
        detail: 'Review floor surfaces, restricted zones, PPE rules, and operational timing.',
      },
      {
        step: '02',
        title: 'Dry Debris & High-Dust Clearing',
        detail: 'Industrial vacuuming and controlled dusting of beams, racks, and ledges.',
      },
      {
        step: '03',
        title: 'Mechanised Floor Scrubbing',
        detail: 'Auto-scrubber degreasing and grime removal across bays and walkways.',
      },
      {
        step: '04',
        title: 'Utility & Staff Zone Detailing',
        detail: 'Cleaning of supervisor cabins, locker rooms, and restrooms before handover.',
      },
    ],
    equipment: [
      'Walk-behind and heavy-duty industrial floor scrubbers',
      'High-capacity industrial wet and dry vacuum systems',
      'Long-reach dusting poles for structural beams and storage racking',
      'Standard site PPE (safety shoes, high-visibility vests, gloves, masks)',
    ],
    faqs: [
      {
        question: 'Do you handle hazardous chemical spills or regulated industrial waste?',
        answer:
          'No. Our industrial cleaning covers general dust, oil tracks, floor grime, storage aisles, and facility utility areas—subject to site requirements. Regulated hazardous waste or specialised chemical remediation must be handled by licensed specialists.',
      },
      {
        question: 'Is a pre-service site visit required for factories and warehouses?',
        answer:
          'Yes, for most industrial sites we recommend a walkthrough or detailed floor plan review to confirm power access, water points, and safety clearances.',
      },
      {
        question: 'Can you clean active warehouses without halting dispatch?',
        answer:
          'Yes. We work aisle by aisle or during planned maintenance windows to keep disruption minimal.',
      },
    ],
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    number: '04',
    name: 'Healthcare Deep Cleaning',
    shortName: 'Healthcare Cleaning',
    tagline: 'Tailored deep cleaning for hospitals, clinics, and diagnostic centres, subject to facility protocols.',
    heroDescription:
      'Disciplined, detail-oriented deep cleaning for hospitals, outpatient clinics, nursing homes, and diagnostic centres, aligned with facility guidelines and confirmed scope.',
    overview:
      'Healthcare environments require calm, disciplined, and thorough surface cleaning in waiting lounges, corridors, consultation rooms, reception desks, and patient-support areas. Our teams follow strict color-coded zone separation and work strictly within the approved protocols and capabilities agreed with your facility management team.',
    image: '/images/service-healthcare.jpg',
    iconName: 'HeartPulse',
    popularServices: [
      { label: 'Hospitals', slug: 'hospital-cleaning' },
      { label: 'Clinics', slug: 'clinic-cleaning' },
      { label: 'Nursing Homes', slug: 'nursing-home-cleaning' },
      { label: 'Diagnostic Centres', slug: 'diagnostic-centre-cleaning' },
    ],
    benefits: [
      'Strict color-coded microfiber tools to separate washrooms, corridors, and consultation zones',
      'Thorough attention to high-touch handles, railings, seating, and waiting areas',
      'Quiet, low-disruption execution scheduled around patient flow and clinic hours',
      'Transparent scope aligned with your facility manager’s hygiene checklist',
    ],
    process: [
      {
        step: '01',
        title: 'Protocol & Zone Briefing',
        detail: 'Confirm accessible general zones, restricted rooms, and approved products.',
      },
      {
        step: '02',
        title: 'High-Touch & Waiting Area Cleaning',
        detail: 'Detailed wiping of reception desks, chairs, door handles, and glass.',
      },
      {
        step: '03',
        title: 'Consultation & Corridor Detailing',
        detail: 'Systematic cleaning of floors, baseboards, counters, and patient washrooms.',
      },
      {
        step: '04',
        title: 'Facility Supervisor Review',
        detail: 'Joint inspection with clinic or hospital administration prior to completion.',
      },
    ],
    equipment: [
      'Low-noise HEPA vacuum units suitable for occupied clinical corridors',
      'Strictly segregated color-coded microfiber mop and cloth systems',
      'Non-abrasive tools for stainless steel, acrylic partitions, and medical furniture exteriors',
      'Facility-approved cleaning solutions supplied or vetted in advance',
    ],
    faqs: [
      {
        question: 'Does Vijay Laxmi Deep Cleaning perform surgical sterilisation or biomedical waste disposal?',
        answer:
          'No. We provide thorough general environmental deep cleaning of waiting lounges, corridors, admin offices, restrooms, and non-sterile surfaces, subject to facility protocols. Biomedical waste handling and clinical sterilisation remain the responsibility of authorised hospital personnel.',
      },
      {
        question: 'Can our clinic supply its own approved disinfectant solutions?',
        answer:
          'Yes. Our teams gladly work with facility-mandated cleaning agents and follow your clinic’s exact dilution and dwell instructions.',
      },
      {
        question: 'Are services available on weekends or late evenings after OPD hours?',
        answer:
          'Yes, most clinics and diagnostic centres book our teams after closing hours or on Sundays.',
      },
    ],
  },
];

export function getCategoryBySlug(slug) {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === slug) || null;
}
