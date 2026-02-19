import { motion } from 'motion/react';
import { ArrowRight, Phone, CheckCircle2 } from 'lucide-react';
import QuoteForm from './QuoteForm';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
          alt="Moving truck in Switzerland" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/70 to-transparent"></div>
      </div>

      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-primary/20 border border-brand-primary/30 text-brand-primary px-4 py-1.5 rounded-full mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            <span className="text-sm font-bold uppercase tracking-wider">Disponible aujourd'hui</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            Déménagez sans stress en <span className="text-brand-primary italic">Suisse Romande</span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-8 max-w-lg leading-relaxed">
            Expertise locale à Lausanne, Genève et Fribourg. Votre déménagement clé en main avec assurance complète et nettoyage inclus.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a href="#quote" className="btn-primary text-lg px-8 py-4">
              Obtenir mon devis gratuit
              <ArrowRight size={20} />
            </a>
            <a href="tel:+41790000000" className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white hover:text-brand-dark text-lg px-8 py-4">
              <Phone size={20} />
              079 000 00 00
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              "Réponse en 30 min",
              "Assurance RC incluse",
              "Équipe 100% Suisse",
              "Prix fixe garanti"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-300">
                <CheckCircle2 size={18} className="text-brand-primary" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block"
          id="quote"
        >
          <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-brand-dark">Calculer mon prix</h2>
              <p className="text-gray-500">Réponse immédiate par email</p>
            </div>
            <QuoteForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
