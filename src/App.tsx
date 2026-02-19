import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServiceMoving from './pages/ServiceMoving';
import ServiceCleaning from './pages/ServiceCleaning';
import ServiceClearing from './pages/ServiceClearing';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Placeholder for other pages to keep it simple for now
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="pt-32 pb-20 container-custom min-h-[60vh]">
    <h1 className="text-4xl font-bold mb-8">{title}</h1>
    <p className="text-lg text-gray-600">Cette page est en cours de construction. Veuillez nous contacter pour plus d'informations.</p>
  </div>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services/demenagement" element={<ServiceMoving />} />
            <Route path="/services/nettoyage" element={<ServiceCleaning />} />
            <Route path="/services/debarras" element={<ServiceClearing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/mentions-legales" element={<Legal />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
