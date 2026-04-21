/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portal = lazy(() => import('./pages/Contact'));

function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-clinical-white z-[100]">
      <div className="w-12 h-12 border-4 border-medical-teal/20 border-t-medical-teal rounded-full animate-spin" />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portal" element={<Portal />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;

