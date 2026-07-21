import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryProvider } from '@/app/providers/QueryProvider';
import { AuthProvider } from '@/app/context/AuthContext';
import { router } from '@/app/router/routes';

function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster position="top-right" />
      </AuthProvider>
    </QueryProvider>
  );
}

export default App;
