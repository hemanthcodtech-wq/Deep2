import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import FloatingActions from '../components/common/FloatingActions';
import CustomCursor from '../components/animations/CustomCursor';
import SmoothScroll from '../components/animations/SmoothScroll';
import SplashScreen from '../components/animations/SplashScreen';
import ScrollProgress from '../components/animations/ScrollProgress';

export default function MainLayout() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const showProgress =
    pathname.startsWith('/blog/') || pathname.startsWith('/services/');

  const handleExitComplete = () => {
    if (navigationType !== 'POP' && !window.location.hash) {
      if (window.__primeScrollTo) {
        window.__primeScrollTo(0);
      } else {
        window.scrollTo(0, 0);
      }
    }
  };

  return (
    <SmoothScroll>
      <SplashScreen />
      <CustomCursor />
      {showProgress && <ScrollProgress />}

      <div className="flex min-h-screen flex-col bg-white pb-safe-mobile">
        <Header />
        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
            <Outlet key={pathname} />
          </AnimatePresence>
        </main>
        <Footer />
      </div>

      <FloatingActions />
    </SmoothScroll>
  );
}
