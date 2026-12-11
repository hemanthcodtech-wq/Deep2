import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { verifyAdminSession } from '../../api/adminApi';
import PageLoader from '../common/PageLoader';

export default function RequireAdminAuth({ children }) {
  const location = useLocation();
  const [status, setStatus] = useState('checking'); // 'checking' | 'authorized' | 'unauthorized'

  useEffect(() => {
    let active = true;
    verifyAdminSession().then((user) => {
      if (!active) return;
      setStatus(user && user.role === 'admin' ? 'authorized' : 'unauthorized');
    });
    return () => {
      active = false;
    };
  }, [location.pathname]);

  if (status === 'checking') {
    return <PageLoader />;
  }

  if (status === 'unauthorized') {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return children;
}
