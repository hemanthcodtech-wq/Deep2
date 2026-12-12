import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Phone } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/categories';
import { SERVICES } from '../../data/services';
import { submitContactEnquiryToWhatsApp } from '../../api/enquiryApi';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';

const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/\s+/g, ''))
    .refine((v) => indianPhoneRegex.test(v), {
      message: 'Please enter a valid 10-digit Indian mobile number (e.g., +91 9876543210).',
    }),
  email: z.string().trim().email('Please enter a valid email address.'),
  serviceCategory: z.string().min(1, 'Please select a service category.'),
  specificService: z.string().optional(),
  propertyLocation: z.string().trim().max(150).optional(),
  message: z.string().trim().max(1200).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: 'Please accept the Privacy Policy to submit your enquiry.',
  }),
  website_honeypot: z.string().optional(),
});

export default function ContactForm({ defaultCategory = '', defaultService = '', compact = false }) {
  const [submitStatus, setSubmitStatus] = useState(null); // null | { type: 'success'|'error', message: string }

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      serviceCategory: defaultCategory,
      specificService: defaultService,
      propertyLocation: '',
      message: '',
      consent: false,
      website_honeypot: '',
    },
  });

  const selectedCategory = watch('serviceCategory');
  const filteredServices = selectedCategory
    ? SERVICES.filter((s) => s.category === selectedCategory)
    : SERVICES;

  const onSubmit = (values) => {
    setSubmitStatus(null);
    try {
      const catLabel =
        SERVICE_CATEGORIES.find((c) => c.slug === values.serviceCategory)?.name ||
        values.serviceCategory;
      const srvLabel =
        SERVICES.find((s) => s.slug === values.specificService)?.shortName ||
        values.specificService;
      const waUrl = submitContactEnquiryToWhatsApp(values, catLabel, srvLabel);
      toast.success('Redirecting to WhatsApp with your enquiry details...');
      setSubmitStatus({
        type: 'success',
        message: 'WhatsApp has been opened with your pre-filled enquiry details.',
        waUrl,
      });
      reset({
        fullName: '',
        phone: '',
        email: '',
        serviceCategory: defaultCategory,
        specificService: defaultService,
        propertyLocation: '',
        message: '',
        consent: false,
        website_honeypot: '',
      });
    } catch (err) {
      const msg = err?.message || 'Unable to open WhatsApp. Please use the direct button below.';
      toast.error(msg);
      setSubmitStatus({ type: 'error', message: msg });
    }
  };

  const inputBase =
    'w-full rounded-xl border border-[#E4E7EC] bg-white px-4 py-3 text-sm text-[#101828] placeholder:text-[#667085]/70 transition-colors focus:border-[#268C08] focus:ring-2 focus:ring-[#268C08]/15 focus:outline-none';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
        {...register('website_honeypot')}
      />

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            placeholder="Your full name"
            className={inputBase}
            aria-invalid={Boolean(errors.fullName)}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={inputBase}
            aria-invalid={Boolean(errors.phone)}
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            placeholder="you@example.com"
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="cf-category" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
            Service Category <span className="text-red-600">*</span>
          </label>
          <select
            id="cf-category"
            className={inputBase}
            aria-invalid={Boolean(errors.serviceCategory)}
            {...register('serviceCategory')}
          >
            <option value="">Select category</option>
            {SERVICE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.serviceCategory && (
            <p className="mt-1 text-xs text-red-600">{errors.serviceCategory.message}</p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="cf-service" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
            Specific Service
          </label>
          <select id="cf-service" className={inputBase} {...register('specificService')}>
            <option value="">Select service (optional)</option>
            {filteredServices.map((srv) => (
              <option key={srv.id} value={srv.slug}>
                {srv.shortName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cf-location" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
            Property Location
          </label>
          <input
            id="cf-location"
            type="text"
            placeholder="Area / City"
            className={inputBase}
            {...register('propertyLocation')}
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
          Your Message
        </label>
        <textarea
          id="cf-message"
          rows={compact ? 3 : 4}
          placeholder="Tell us about your property size, preferred date, or specific areas..."
          className={inputBase}
          {...register('message')}
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#667085]">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-[#E4E7EC] accent-[#268C08]"
            {...register('consent')}
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy-policy" className="font-semibold text-[#073B70] underline">
              Privacy Policy
            </Link>{' '}
            and consent to Vijay Laxmi Deep Cleaning contacting me regarding this enquiry.
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent.message}</p>}
      </div>

      {submitStatus && (
        <div
          role="alert"
          className={`rounded-xl border p-4 text-xs sm:text-sm ${
            submitStatus.type === 'success'
              ? 'border-[#268C08]/30 bg-[#F0F9E7] text-[#155D08]'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {submitStatus.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#268C08]" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            )}
            <div className="space-y-2">
              <p className="font-medium">{submitStatus.message}</p>
              {submitStatus.type === 'success' && submitStatus.waUrl && (
                <a
                  href={submitStatus.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#268C08] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Open WhatsApp Chat</span>
                </a>
              )}
              {submitStatus.type === 'error' && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={BUSINESS_CONFIG.contact.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#061C35] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call {BUSINESS_CONFIG.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#268C08] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-sheen inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#268C08] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#155D08] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Opening WhatsApp...</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4" />
            <span>Send Enquiry via WhatsApp</span>
          </>
        )}
      </button>
    </form>
  );
}
