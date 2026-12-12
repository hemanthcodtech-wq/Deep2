import {
  AlertTriangle,
  CalendarCheck,
  ClipboardList,
  FileCheck2,
  Home,
  Mail,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import LegalPageLayout from '../components/common/LegalPageLayout';
import { BUSINESS_CONFIG } from '../config/business';
import { buildBreadcrumbSchema } from '../utils/seo';

export default function Terms() {
  const summaryCards = [
    {
      icon: ClipboardList,
      title: 'Custom Scope Quotes',
      description: 'Every estimate is tailored to property size, condition, and requested add-ons.',
    },
    {
      icon: CalendarCheck,
      title: 'Confirmed Scheduling',
      description: 'Service dates and arrival windows are confirmed mutually prior to crew dispatch.',
    },
    {
      icon: Home,
      title: 'Site Readiness',
      description: 'Working water, power access, and secured valuables enable smooth execution.',
    },
    {
      icon: ShieldAlert,
      title: 'Clear Exclusions',
      description: 'Structural repairs, hazardous waste, and clinical sterilisation are clearly excluded.',
    },
  ];

  const sections = [
    {
      id: 'service-quotations',
      number: '01',
      icon: FileCheck2,
      title: 'Service Quotations',
      paragraphs: [
        'All quotations issued by Vijay Laxmi Deep Cleaning are tailored estimates prepared from the property size, sector category, and condition details shared during enquiry, photo review, or site inspection.',
        'If actual on-site conditions differ materially from the initial description (for example, post-construction cement/paint residue or additional rooms), our supervisor will discuss any revised scope and pricing with you before proceeding.',
      ],
    },
    {
      id: 'booking-conditions',
      number: '02',
      icon: CalendarCheck,
      title: 'Booking & Payment Conditions',
      requiresApproval: true,
      paragraphs: [
        'Bookings are confirmed once the service scope, date, arrival window, and total quotation are mutually agreed upon via WhatsApp, email, or phone confirmation.',
        'For larger commercial offices, industrial plants, warehouses, or healthcare facilities, a pre-service walkthrough may be required to align on site induction, safety PPE, and access permits. [Advance booking deposit, invoicing, and accepted payment terms pending client management approval.]',
      ],
    },
    {
      id: 'cancellation-conditions',
      number: '03',
      icon: RefreshCw,
      title: 'Cancellation & Rescheduling Conditions',
      requiresApproval: true,
      paragraphs: [
        'We understand schedules change. Customers may request rescheduling or cancellation by contacting our coordination desk ahead of the booked slot.',
      ],
      bullets: [
        'Rescheduling requests are accommodated subject to crew availability on the new date',
        '[Minimum advance notice hours for penalty-free cancellation to be confirmed by client]',
        '[Late-cancellation or site-inaccessibility fee policy subject to business approval]',
      ],
    },
    {
      id: 'customer-responsibilities',
      number: '04',
      icon: Home,
      title: 'Customer Responsibilities',
      paragraphs: [
        'To help our cleaning specialists work safely and deliver thorough results on schedule, customers are kindly requested to:',
      ],
      bullets: [
        'Ensure uninterrupted entry access, working electricity sockets, and clean water supply during service hours',
        'Store cash, jewellery, fragile heirlooms, and confidential documents securely before the crew arrives',
        'Empty wardrobes, shelves, or refrigerators beforehand if interior wiping is requested in the scope',
        'Inform our team in advance about delicate natural stone (unsealed marble), vintage wood, or loose fixtures',
      ],
    },
    {
      id: 'service-limitations',
      number: '05',
      icon: AlertTriangle,
      title: 'Service Limitations & Exclusions',
      paragraphs: [
        'Professional deep cleaning significantly improves cleanliness, dust reduction, and surface appearance within safe material boundaries. However, certain conditions and regulated activities fall outside standard deep cleaning scope:',
      ],
      bullets: [
        'Permanent discoloration, deep acid etching, burnt marks, or structural wear that cannot be lifted safely without surface damage',
        'Exterior high-rise glass or elevation work beyond safe reachable ladder/telescopic limits',
        'Disassembly of live electrical panels, internal HVAC/chimney motors, or active factory machinery',
        'Handling, transport, or disposal of regulated hazardous chemical waste, sharps, or biomedical/infectious waste',
        'Clinical surgical OT sterilisation or certified cleanroom validation (healthcare cleaning covers approved general environmental surfaces only)',
      ],
    },
    {
      id: 'contact-information',
      number: '06',
      icon: Mail,
      title: 'Quality Check & Contact Information',
      requiresApproval: true,
      paragraphs: [
        'Every job concludes with a joint walkthrough alongside the customer or site coordinator. Any missed spot identified during handover is addressed immediately on site.',
        `For questions regarding bookings, quotations, or these Terms and Conditions, please contact ${BUSINESS_CONFIG.contact.email} or call ${BUSINESS_CONFIG.contact.phoneDisplay}. [Governing law and dispute jurisdiction clause to be finalised with client legal counsel.]`,
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title="Terms and Conditions"
        description="Terms and Conditions governing quotations, booking conditions, cancellations, customer responsibilities, and service limitations at Vijay Laxmi Deep Cleaning."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Terms and Conditions', path: '/terms-and-conditions' },
          ]),
        ]}
      />

      <LegalPageLayout
        breadcrumbLabel="Terms and Conditions"
        badgeLabel="Service Governance"
        title="Terms and Conditions"
        highlightWords={['Conditions']}
        subtitle="Clear guidelines covering quotation scope, scheduling, site readiness, and service boundaries across residential, commercial, industrial, and healthcare cleanings."
        lastUpdated="December 2026"
        reviewNotice="Commercial payment terms, cancellation notice periods, and governing jurisdiction clauses are flagged for final review and approval by business leadership."
        summaryCards={summaryCards}
        sections={sections}
        siblingLink={{ label: 'Privacy Policy', to: '/privacy-policy' }}
      />
    </>
  );
}
