import { RouterProvider } from 'react-router/dom';
import { ToastProvider } from '@/context/ToastContext.jsx';
import { AuthProvider } from '@/context/AuthContext.jsx';
import { ActivityProvider } from '@/context/ActivityContext.jsx';
import { router } from '@/router/index.js';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ActivityProvider>
          <RouterProvider router={router} />
        </ActivityProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
