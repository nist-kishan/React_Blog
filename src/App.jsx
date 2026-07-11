import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeaderUI from './UI/HeaderUI';
import FooterUI from './UI/FooterUI';
import ProtectedRoute from './UI/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingState from './components/ui/LoadingState';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Category = lazy(() => import('./pages/Category'));
const Contact = lazy(() => import('./pages/Contact'));
const CreateBlog = lazy(() => import('./pages/CreateBlog').then((module) => ({ default: module.CreateBlog })));
const ReadBlog = lazy(() => import('./pages/ReadBlog'));
const Privacy = lazy(() => import('./UI/privacy'));
const Rules = lazy(() => import('./UI/rules'));
const Auth = lazy(() => import('./pages/Auth'));
const Unauthorized = lazy(() => import('./pages/Unauthorized'));

function RouteFallback() {
  return <LoadingState message="Loading page..." />;
}

function App() {
  return (
    <Router>
      <div className="spatial-bg min-h-screen text-[var(--color-ink)]">
        <HeaderUI />
        <main className="mx-auto min-h-[calc(100vh-180px)] w-full max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-12">
          <ErrorBoundary>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/category" element={<Category />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Auth />} />
                <Route path="/unauthorized" element={<Unauthorized />} />
                <Route
                  path="/createBlog"
                  element={(
                    <ProtectedRoute allowedRoles={['author', 'admin']}>
                      <CreateBlog />
                    </ProtectedRoute>
                  )}
                />
                <Route path="/readBlog/:_id" element={<ReadBlog />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/rules" element={<Rules />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
        <FooterUI />
      </div>
    </Router>
  );
}

export default App;
