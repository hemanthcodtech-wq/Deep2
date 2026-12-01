import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4500,
          style: {
            borderRadius: '12px',
            background: '#061C35',
            color: '#FFFFFF',
            fontSize: '14px',
          },
          success: {
            iconTheme: {
              primary: '#8CD923',
              secondary: '#061C35',
            },
          },
        }}
      />
    </BrowserRouter>
  );
}
