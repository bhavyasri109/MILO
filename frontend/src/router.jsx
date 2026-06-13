import { createBrowserRouter } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';

// Lazy load components for code splitting and faster initial load
const Communication = lazy(() => import('./pages/Communication'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const AutismSupport = lazy(() => import('./pages/AutismSupport'));

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen bg-zinc-900">
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 mb-4">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-zinc-300">Loading page...</p>
    </div>
  </div>
);

// Wrapper for lazy loaded routes
const LazyRoute = ({ component: Component }) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'autism-support',
                element: <LazyRoute component={AutismSupport} />,
            },
            {
                path: 'communication',
                element: <LazyRoute component={Communication} />,
            },
            {
                path: 'dashboard',
                element: <LazyRoute component={Dashboard} />,
            },
        ],
    },
]);