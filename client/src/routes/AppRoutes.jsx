import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import PageLoader from '../components/common/PageLoader';
import RequireAdminAuth from '../components/auth/RequireAdminAuth';

const Home = lazy(() => import('../pages/Home'));
const Services = lazy(() => import('../pages/Services'));
const ServiceCategory = lazy(() => import('../pages/ServiceCategory'));
const ServiceDetails = lazy(() => import('../pages/ServiceDetails'));
const About = lazy(() => import('../pages/About'));
const Blog = lazy(() => import('../pages/Blog'));
const BlogDetails = lazy(() => import('../pages/BlogDetails'));
const Contact = lazy(() => import('../pages/Contact'));
const GetQuote = lazy(() => import('../pages/GetQuote'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const Terms = lazy(() => import('../pages/Terms'));
const AdminLogin = lazy(() => import('../pages/AdminLogin'));
const AdminBlogs = lazy(() => import('../pages/AdminBlogs'));
const NotFound = lazy(() => import('../pages/NotFound'));

function SuspenseWrap({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <SuspenseWrap>
              <Home />
            </SuspenseWrap>
          }
        />
        <Route
          path="/services"
          element={
            <SuspenseWrap>
              <Services />
            </SuspenseWrap>
          }
        />
        <Route
          path="/services/residential"
          element={
            <SuspenseWrap>
              <ServiceCategory categorySlug="residential" />
            </SuspenseWrap>
          }
        />
        <Route
          path="/services/commercial"
          element={
            <SuspenseWrap>
              <ServiceCategory categorySlug="commercial" />
            </SuspenseWrap>
          }
        />
        <Route
          path="/services/industrial"
          element={
            <SuspenseWrap>
              <ServiceCategory categorySlug="industrial" />
            </SuspenseWrap>
          }
        />
        <Route
          path="/services/healthcare"
          element={
            <SuspenseWrap>
              <ServiceCategory categorySlug="healthcare" />
            </SuspenseWrap>
          }
        />
        <Route
          path="/services/:category"
          element={
            <SuspenseWrap>
              <ServiceCategory />
            </SuspenseWrap>
          }
        />
        <Route
          path="/services/:category/:slug"
          element={
            <SuspenseWrap>
              <ServiceDetails />
            </SuspenseWrap>
          }
        />
        <Route
          path="/about-us"
          element={
            <SuspenseWrap>
              <About />
            </SuspenseWrap>
          }
        />
        <Route
          path="/blog"
          element={
            <SuspenseWrap>
              <Blog />
            </SuspenseWrap>
          }
        />
        <Route
          path="/blog/:slug"
          element={
            <SuspenseWrap>
              <BlogDetails />
            </SuspenseWrap>
          }
        />
        <Route
          path="/contact-us"
          element={
            <SuspenseWrap>
              <Contact />
            </SuspenseWrap>
          }
        />
        <Route
          path="/get-a-quote"
          element={
            <SuspenseWrap>
              <GetQuote />
            </SuspenseWrap>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <SuspenseWrap>
              <PrivacyPolicy />
            </SuspenseWrap>
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <SuspenseWrap>
              <Terms />
            </SuspenseWrap>
          }
        />
        <Route
          path="*"
          element={
            <SuspenseWrap>
              <NotFound />
            </SuspenseWrap>
          }
        />
      </Route>

      {/* Admin-Only Routes */}
      <Route path="/admin" element={<Navigate to="/admin/blogs" replace />} />
      <Route
        path="/admin/login"
        element={
          <SuspenseWrap>
            <AdminLogin />
          </SuspenseWrap>
        }
      />
      <Route
        path="/admin/blogs"
        element={
          <RequireAdminAuth>
            <SuspenseWrap>
              <AdminBlogs />
            </SuspenseWrap>
          </RequireAdminAuth>
        }
      />
    </Routes>
  );
}
