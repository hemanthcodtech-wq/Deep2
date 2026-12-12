import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Factory,
  HeartPulse,
  Home,
  Loader2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/categories';
import { SERVICES } from '../../data/services';
import { submitQuoteRequestToWhatsApp } from '../../api/enquiryApi';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

const ICONS = { Home, Building2, Factory, HeartPulse };
const indianPhoneRegex = /^(\+91[\s-]?)?[6-9]\d{9}$/;

const quoteSchema = z.object({
  category: z.string().min(1, 'Please select a service category.'),
  specificService: z.string().min(1, 'Please select a specific service.'),
  propertyType: z.string().trim().min(2, 'Please specify your property type.'),
  propertySize: z.string().trim().min(1, 'Please enter approximate property size (e.g., 2 BHK or 2500 sq ft).'),
  location: z.string().trim().min(2, 'Please enter the property location.'),
  preferredDate: z.string().optional(),
  additionalRequirements: z.string().trim().max(1000).optional(),
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/\s+/g, ''))
    .refine((v) => indianPhoneRegex.test(v), {
      message: 'Enter a valid 10-digit Indian mobile number.',
    }),
  email: z.string().trim().email('Enter a valid email address.'),
  preferredContact: z.enum(['Phone Call', 'WhatsApp', 'Email']),
  consent: z.boolean().refine((v) => v === true, {
    message: 'Please accept the Privacy Policy before submitting.',
  }),
  website_honeypot: z.string().optional(),
});

const STEPS = [
  { id: 1, title: 'Select Service', fields: ['category'] },
  {
    id: 2,
    title: 'Property Details',
    fields: ['specificService', 'propertyType', 'propertySize', 'location'],
  },
  {
    id: 3,
    title: 'Customer Details',
    fields: ['fullName', 'phone', 'email', 'preferredContact'],
  },
  { id: 4, title: 'Review & Submit', fields: ['consent'] },
];

export default function QuoteWizard() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitState, setSubmitState] = useState(null);
  const reduced = usePrefersReducedMotion();

  const paramService = searchParams.get('service') || '';
  const paramCategory = searchParams.get('category') || '';
  const matchedService = SERVICES.find((s) => s.slug === paramService);

  const initialCategory = matchedService?.category || paramCategory || '';
  const initialService = matchedService?.slug || '';

  const {
    register,
    trigger,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(quoteSchema),
    mode: 'onTouched',
    defaultValues: {
      category: initialCategory,
      specificService: initialService,
      propertyType: matchedService?.shortName || '',
      propertySize: '',
      location: '',
      preferredDate: '',
      additionalRequirements: '',
      fullName: '',
      phone: '',
      email: '',
      preferredContact: 'Phone Call',
      consent: false,
      website_honeypot: '',
    },
  });

  useEffect(() => {
    if (matchedService) {
      setValue('category', matchedService.category);
      setValue('specificService', matchedService.slug);
      setValue('propertyType', matchedService.shortName);
    } else if (paramCategory) {
      setValue('category', paramCategory);
    }
  }, [matchedService, paramCategory, setValue]);

  const values = watch();
  const categoryServices = values.category
    ? SERVICES.filter((s) => s.category === values.category)
    : SERVICES;

  const selectedCategoryObj = SERVICE_CATEGORIES.find((c) => c.slug === values.category);
  const selectedServiceObj = SERVICES.find((s) => s.slug === values.specificService);

  const goNext = async () => {
    const currentStepObj = STEPS.find((s) => s.id === step);
    const valid = await trigger(currentStepObj.fields);
    if (!valid) return;
    setStep((s) => Math.min(4, s + 1));
  };

  const goPrev = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const onSubmit = (data) => {
    setSubmitState(null);
    try {
      const catLabel = selectedCategoryObj?.name || data.category;
      const srvLabel = selectedServiceObj?.name || data.specificService;
      const waUrl = submitQuoteRequestToWhatsApp(data, catLabel, srvLabel);
      toast.success('Redirecting to WhatsApp with your quote request...');
      setSubmitState({
        type: 'success',
        message: 'WhatsApp has been opened with your complete quotation request summary.',
        waUrl,
      });
    } catch (err) {
      const msg = err?.message || 'Unable to open WhatsApp right now.';
      toast.error(msg);
      setSubmitState({ type: 'error', message: msg });
    }
  };

  const inputCls =
    'w-full rounded-xl border border-[#E4E7EC] bg-white px-4 py-3 text-sm text-[#101828] placeholder:text-[#667085]/70 transition-colors focus:border-[#268C08] focus:ring-2 focus:ring-[#268C08]/15 focus:outline-none';

  return (
    <div className="rounded-3xl border border-[#E4E7EC] bg-white p-5 shadow-sm sm:p-8 lg:p-10">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {STEPS.map((item) => {
            const isDone = step > item.id;
            const isCurrent = step === item.id;
            return (
              <div key={item.id} className="flex flex-col">
                <div className="flex items-center gap-2">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      isDone
                        ? 'bg-[#268C08] text-white'
                        : isCurrent
                        ? 'bg-[#061C35] text-[#8CD923] ring-4 ring-[#8CD923]/25'
                        : 'bg-[#F5F7FA] text-[#667085]'
                    }`}
                  >
                    {isDone ? <Check className="h-4 w-4" /> : item.id}
                  </div>
                  <span
                    className={`hidden text-xs font-semibold sm:block ${
                      isCurrent || isDone ? 'text-[#061C35]' : 'text-[#667085]'
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F5F7FA]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isDone || isCurrent ? 'bg-[#268C08]' : 'bg-transparent'
                    }`}
                    style={{ width: isDone ? '100%' : isCurrent ? '60%' : '0%' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs font-semibold text-[#268C08] sm:hidden">
          Step {step} of 4: {STEPS[step - 1].title}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
          {...register('website_honeypot')}
        />

        <AnimatePresence mode="wait">
          {/* STEP 1 */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={reduced ? {} : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? {} : { opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#061C35] sm:text-2xl">
                  Select Your Cleaning Category
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Choose the sector that best matches your property or facility.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SERVICE_CATEGORIES.map((cat) => {
                  const Icon = ICONS[cat.iconName] || Home;
                  const active = values.category === cat.slug;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setValue('category', cat.slug, { shouldValidate: true });
                        if (selectedServiceObj?.category !== cat.slug) {
                          setValue('specificService', '');
                        }
                      }}
                      className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                        active
                          ? 'border-[#268C08] bg-[#F0F9E7]/70 ring-2 ring-[#268C08]/20'
                          : 'border-[#E4E7EC] bg-white hover:border-[#073B70]/40'
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                          active ? 'bg-[#268C08] text-white' : 'bg-[#061C35] text-[#8CD923]'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="font-display text-base font-bold text-[#061C35]">
                          {cat.name}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#667085]">{cat.tagline}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              {errors.category && (
                <p className="text-xs font-medium text-red-600">{errors.category.message}</p>
              )}
            </motion.div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={reduced ? {} : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? {} : { opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#061C35] sm:text-2xl">
                  Property & Scope Details
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Share your property specifics so we can prepare a tailored scope and quote.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="qw-srv" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Specific Service <span className="text-red-600">*</span>
                  </label>
                  <select id="qw-srv" className={inputCls} {...register('specificService')}>
                    <option value="">Select service</option>
                    {categoryServices.map((srv) => (
                      <option key={srv.id} value={srv.slug}>
                        {srv.shortName}
                      </option>
                    ))}
                  </select>
                  {errors.specificService && (
                    <p className="mt-1 text-xs text-red-600">{errors.specificService.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qw-ptype" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Property Type <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="qw-ptype"
                    type="text"
                    placeholder="e.g., Apartment, Villa, Corporate Office, Warehouse"
                    className={inputCls}
                    {...register('propertyType')}
                  />
                  {errors.propertyType && (
                    <p className="mt-1 text-xs text-red-600">{errors.propertyType.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qw-size" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Approximate Size <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="qw-size"
                    type="text"
                    placeholder="e.g., 1,600 sq ft / 3 BHK / 40 workstations"
                    className={inputCls}
                    {...register('propertySize')}
                  />
                  {errors.propertySize && (
                    <p className="mt-1 text-xs text-red-600">{errors.propertySize.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qw-loc" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Location / Locality <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="qw-loc"
                    type="text"
                    placeholder="Area and City"
                    className={inputCls}
                    {...register('location')}
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs text-red-600">{errors.location.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qw-date" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Preferred Cleaning Date
                  </label>
                  <input
                    id="qw-date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    className={inputCls}
                    {...register('preferredDate')}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="qw-notes" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                  Additional Requirements
                </label>
                <textarea
                  id="qw-notes"
                  rows={3}
                  placeholder="Mention upholstery, post-renovation dust, after-hours timing, or special access notes..."
                  className={inputCls}
                  {...register('additionalRequirements')}
                />
              </div>
            </motion.div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={reduced ? {} : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? {} : { opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#061C35] sm:text-2xl">
                  Your Contact Details
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  How should our estimation team share your customised quotation?
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="qw-name" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="qw-name"
                    type="text"
                    placeholder="Your name"
                    className={inputCls}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qw-phone" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="qw-phone"
                    type="tel"
                    placeholder="+91 90306 36433"
                    className={inputCls}
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qw-email" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="qw-email"
                    type="email"
                    placeholder="you@example.com"
                    className={inputCls}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="qw-method" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                    Preferred Contact Method <span className="text-red-600">*</span>
                  </label>
                  <select id="qw-method" className={inputCls} {...register('preferredContact')}>
                    <option value="Phone Call">Phone Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <motion.div
              key="step-4"
              initial={reduced ? {} : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? {} : { opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#061C35] sm:text-2xl">
                  Review & Submit Request
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Please confirm your details below. Pricing is prepared transparently after reviewing your scope—no automated estimates or hidden charges.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-5 text-sm sm:grid-cols-2">
                <div>
                  <span className="text-xs font-medium text-[#667085]">Service Category</span>
                  <p className="font-semibold text-[#061C35]">
                    {selectedCategoryObj?.name || values.category}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium text-[#667085]">Specific Service</span>
                  <p className="font-semibold text-[#061C35]">
                    {selectedServiceObj?.name || values.specificService}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium text-[#667085]">Property & Size</span>
                  <p className="font-semibold text-[#061C35]">
                    {values.propertyType} · {values.propertySize}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium text-[#667085]">Location & Date</span>
                  <p className="font-semibold text-[#061C35]">
                    {values.location}
                    {values.preferredDate ? ` · ${values.preferredDate}` : ''}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-medium text-[#667085]">Customer</span>
                  <p className="font-semibold text-[#061C35]">{values.fullName}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-[#667085]">Contact</span>
                  <p className="font-semibold text-[#061C35]">
                    {values.phone} · {values.email} ({values.preferredContact})
                  </p>
                </div>
                {values.additionalRequirements && (
                  <div className="sm:col-span-2">
                    <span className="text-xs font-medium text-[#667085]">Additional Notes</span>
                    <p className="text-[#101828]">{values.additionalRequirements}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#667085]">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-[#E4E7EC] accent-[#268C08]"
                    {...register('consent')}
                  />
                  <span>
                    I confirm these details are accurate and agree to the{' '}
                    <Link to="/privacy-policy" className="font-semibold text-[#073B70] underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1 text-xs text-red-600">{errors.consent.message}</p>
                )}
              </div>

              {submitState && (
                <div
                  role="alert"
                  className={`rounded-xl border p-4 text-sm ${
                    submitState.type === 'success'
                      ? 'border-[#268C08]/30 bg-[#F0F9E7] text-[#155D08]'
                      : 'border-red-200 bg-red-50 text-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {submitState.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#268C08]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    )}
                    <div className="space-y-2">
                      <p className="font-medium">{submitState.message}</p>
                      {submitState.type === 'success' && submitState.waUrl && (
                        <a
                          href={submitState.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#268C08] px-3.5 py-2 text-xs font-semibold text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Open WhatsApp Quote Chat</span>
                        </a>
                      )}
                      {submitState.type === 'error' && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <a
                            href={BUSINESS_CONFIG.contact.phoneHref}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#061C35] px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            <span>Call {BUSINESS_CONFIG.contact.phoneDisplay}</span>
                          </a>
                          <a
                            href={getWhatsAppUrl(
                              `Hello Vijay Laxmi Deep Cleaning, I need a quote for ${
                                selectedServiceObj?.shortName || values.category
                              } (${values.propertySize}, ${values.location}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#268C08] px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Send via WhatsApp</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E7EC] pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#061C35] hover:bg-[#F5F7FA]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#061C35] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#073B70]"
            >
              <span>Next Step</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-sheen inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#268C08] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#155D08] disabled:opacity-65"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Opening WhatsApp...</span>
                </>
              ) : (
                <>
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Quote Request on WhatsApp</span>
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
