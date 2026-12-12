import {
  Database,
  Eye,
  Globe,
  Lock,
  Mail,
  MessageSquare,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import LegalPageLayout from '../components/common/LegalPageLayout';
import { BUSINESS_CONFIG } from '../config/business';
import { buildBreadcrumbSchema } from '../utils/seo';

export default function PrivacyPolicy() {
  const summaryCards = [
    {
      icon: UserCheck,
      title: 'Purpose-Bound Data',
      description: 'Details you submit are used strictly to quote, plan, and coordinate your cleaning service.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero Data Selling',
      description: 'We never sell, rent, or trade customer phone numbers or email addresses to third parties.',
    },
    {
      icon: Lock,
      title: 'Protected Transmission',
      description: 'Forms validate input client-side and transmit over encrypted HTTPS channels.',
    },
    {
      icon: Trash2,
      title: 'Access & Deletion',
      description: 'You can request updates or removal of your enquiry details at any time.',
    },
  ];

  const sections = [
    {
      id: 'information-collection',
      number: '01',
      icon: Database,
      title: 'Information Collection',
      paragraphs: [
        'When you submit a contact enquiry or quotation request on Vijay Laxmi Deep Cleaning, we collect only the details you voluntarily enter so our team can respond accurately.',
      ],
      bullets: [
        'Contact details: Full name, mobile phone number, and email address',
        'Service preferences: Selected service category, specific service type, and preferred contact method',
        'Property information: Locality/city, property type, approximate size (BHK or sq ft), preferred cleaning date, and optional notes',
      ],
    },
    {
      id: 'information-usage',
      number: '02',
      icon: Eye,
      title: 'Information Usage',
      paragraphs: [
        'Your submitted details are used strictly to evaluate your cleaning scope, prepare customised estimates, schedule site visits or service appointments, and communicate directly regarding your booking.',
      ],
      bullets: [
        'Preparing tailored residential, commercial, industrial, or healthcare quotations',
        'Confirming appointment windows, team size, and equipment requirements',
        'Following up after completion to gather service quality feedback',
      ],
    },
    {
      id: 'customer-enquiries',
      number: '03',
      icon: MessageSquare,
      title: 'Customer Enquiries & WhatsApp Redirection',
      paragraphs: [
        'To provide quick responses, our enquiry and quotation forms pre-format your request and redirect directly to our official WhatsApp chat channel. When enabled, enquiry details may also be logged securely via our configured API endpoint.',
        'Access to customer enquiries is restricted to authorised coordination and estimation staff. We do not share your details with external lead brokers or unsolicited marketing lists.',
      ],
    },
    {
      id: 'data-protection',
      number: '04',
      icon: Lock,
      title: 'Data Protection & Retention',
      requiresApproval: true,
      paragraphs: [
        'We apply reasonable administrative and technical safeguards—including HTTPS transport encryption, input validation, and access controls—to protect customer contact and property records against unauthorised disclosure.',
        'Enquiry records are retained only for as long as needed to handle your service request, warranty follow-up, or statutory record-keeping. [Exact data retention schedule and storage region to be confirmed by business management.]',
      ],
    },
    {
      id: 'third-party-services',
      number: '05',
      icon: Globe,
      title: 'Third-Party Services',
      paragraphs: [
        'Our website includes links to external services such as WhatsApp for messaging and optional Google Maps embeds for office location display. Once you interact with or leave for those platforms, their respective privacy policies apply.',
      ],
    },
    {
      id: 'contact-information',
      number: '06',
      icon: Mail,
      title: 'Your Rights & Contact Information',
      paragraphs: [
        'You may request access to, correction of, or deletion of your submitted enquiry records at any time.',
        `Please reach out to us at ${BUSINESS_CONFIG.contact.email} or call ${BUSINESS_CONFIG.contact.phoneDisplay} (${BUSINESS_CONFIG.contact.businessHours}).`,
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy explaining how Vijay Laxmi Deep Cleaning collects, protects, and uses customer enquiry and quotation details."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy-policy' },
          ]),
        ]}
      />

      <LegalPageLayout
        breadcrumbLabel="Privacy Policy"
        badgeLabel="Privacy & Data Protection"
        title="Privacy Policy"
        highlightWords={['Policy']}
        subtitle="Clear, transparent principles explaining how Vijay Laxmi Deep Cleaning handles customer enquiries, quotation details, and personal information."
        lastUpdated="December 2026"
        reviewNotice="Business-specific retention durations, registered legal entity address, and governing jurisdiction clauses are marked for final approval prior to production launch."
        summaryCards={summaryCards}
        sections={sections}
        siblingLink={{ label: 'Terms and Conditions', to: '/terms-and-conditions' }}
      />
    </>
  );
}
