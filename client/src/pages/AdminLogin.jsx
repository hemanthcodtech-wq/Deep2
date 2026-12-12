import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import SeoHead from '../components/common/SeoHead';
import {
  isAdminApiConfigured,
  loginAdmin,
  verifyAdminSession,
} from '../api/adminApi';

const adminLoginSchema = z.object({
  email: z.string().trim().email('Enter a valid administrator email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const apiReady = isAdminApiConfigured();

  const redirectTo = location.state?.from?.pathname || '/admin/blogs';

  useEffect(() => {
    let active = true;
    verifyAdminSession().then((user) => {
      if (active && user && user.role === 'admin') {
        navigate(redirectTo, { replace: true });
      }
    });
    return () => {
      active = false;
    };
  }, [navigate, redirectTo]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values) => {
    setAuthError('');
    try {
      await loginAdmin(values);
      toast.success('Signed in as Administrator.');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      const msg = err?.message || 'Authentication failed.';
      setAuthError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FA] lg:grid lg:grid-cols-12">
      <SeoHead
        title="Admin Login"
        description="Restricted administrator sign-in portal for Vijay Laxmi Deep Cleaning."
        noIndex
      />

      {/* Left Navy Security Brand Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[#061C35] p-8 text-white sm:p-12 lg:col-span-5">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-45" />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#268C08]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <BrandLogo onDark size="md" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-[#8CD923]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Website</span>
          </Link>
        </div>

        <div className="relative z-10 my-10 lg:my-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8CD923]/30 bg-[#268C08]/20 px-3.5 py-1 text-xs font-bold tracking-wider text-[#8CD923] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Admin Only Access</span>
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Vijay Laxmi Deep Cleaning <span className="text-[#8CD923]">Admin Portal</span>
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
            Restricted management workspace for publishing customer blog posts, photo galleries,
            and deep cleaning walkthrough videos. Customer accounts are not required on this site.
          </p>
        </div>

        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Lock className="h-4 w-4 text-[#8CD923]" />
            <span>Role-Verified Session</span>
          </div>
          <p className="mt-1 leading-relaxed text-slate-300">
            Only accounts verified with <code className="text-[#8CD923]">role: "admin"</code> by
            your backend authentication endpoint can access administration tools.
          </p>
        </div>
      </div>

      {/* Right Login Card */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-10 lg:col-span-7">
        <div className="w-full max-w-md rounded-3xl border border-[#E4E7EC] bg-white p-7 shadow-sm sm:p-10">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Administrator Sign In
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#061C35]">
              Sign In to Manage Content
            </h2>
            <p className="mt-1.5 text-sm text-[#667085]">
              Enter your authorised administrator credentials below.
            </p>
          </div>

          {!apiReady && (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <p className="font-bold">Admin Backend Not Connected</p>
                <p className="mt-0.5">
                  Configure <code>VITE_API_BASE_URL</code> pointing to your Express/Node server
                  with <code>POST /api/admin/login</code> and <code>GET /api/admin/me</code> to
                  authenticate administrators securely.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                Administrator Email <span className="text-red-600">*</span>
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                placeholder="admin@primedeepcleaning.com"
                className="w-full rounded-xl border border-[#E4E7EC] bg-white px-4 py-3 text-sm text-[#101828] placeholder:text-[#667085]/70 focus:border-[#268C08] focus:ring-2 focus:ring-[#268C08]/15 focus:outline-none"
                aria-invalid={Boolean(errors.email)}
                {...register('email')}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold text-[#061C35]">
                Password <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-[#E4E7EC] bg-white py-3 pr-11 pl-4 text-sm text-[#101828] placeholder:text-[#667085]/70 focus:border-[#268C08] focus:ring-2 focus:ring-[#268C08]/15 focus:outline-none"
                  aria-invalid={Boolean(errors.password)}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-[#667085] hover:bg-[#F5F7FA] hover:text-[#061C35]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
              )}
            </div>

            {authError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !apiReady}
              className="btn-sheen inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#061C35] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#073B70] disabled:cursor-not-allowed disabled:opacity-55"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4 text-[#8CD923]" />
                  <span>Sign In as Admin</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
