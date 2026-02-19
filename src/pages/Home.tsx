import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Services from '../components/Services';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import PricingHint from '../components/PricingHint';
import FAQ from '../components/FAQ';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <TrustBar />
      <Services />
      <Process />
      <PricingHint />
      <Testimonials />
      <FAQ />
      
      {/* Local SEO Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-8">Votre entreprise de déménagement de proximité</h2>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-gray-500 font-medium">
              <span>Déménagement Lausanne</span>
              <span>Déménagement Genève</span>
              <span>Déménagement Fribourg</span>
              <span>Déménagement Neuchâtel</span>
              <span>Déménagement Montreux</span>
              <span>Déménagement Vevey</span>
              <span>Déménagement Morges</span>
              <span>Déménagement Nyon</span>
              <span>Déménagement Yverdon</span>
            </div>
            <p className="mt-8 text-gray-600 leading-relaxed">
              Fly Déménagement intervient dans toute la Suisse Romande pour vos projets de vie. Que vous quittiez un studio à Lausanne pour une villa à Genève, ou que vous ayez besoin d'un nettoyage de fin de bail avec garantie de réception à Fribourg, nos équipes locales sont à votre service. Nous connaissons parfaitement les spécificités des centres-villes et les exigences des gérances immobilières suisses.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
