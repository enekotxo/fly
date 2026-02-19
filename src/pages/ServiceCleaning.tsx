import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, ArrowRight, Shield, Clock, Home } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

export default function ServiceCleaning() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <section className="bg-brand-dark text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=2000" alt="Cleaning background" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Nettoyage Fin de Bail avec Garantie</h1>
            <p className="text-xl text-gray-300 mb-8">
              Récupérez votre caution sans stress. Nous assurons un nettoyage complet répondant aux exigences les plus strictes des gérances suisses.
            </p>
            <a href="#quote" className="btn-primary inline-flex">
              Demander un devis nettoyage
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: <Shield />, title: "Garantie de réception", desc: "Nous sommes présents lors de l'état des lieux." },
                  { icon: <Clock />, title: "Rapidité d'exécution", desc: "Nettoyage complet en une journée seulement." },
                  { icon: <Sparkles />, title: "Équipement Pro", desc: "Produits et machines de qualité professionnelle." },
                  { icon: <Home />, title: "Tout compris", desc: "Cuisine, vitres, sols, salles d'eau et balcons." }
                ].map((b, i) => (
                  <div key={i} className="bg-brand-light p-6 rounded-3xl border border-gray-100">
                    <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm mb-4 text-brand-primary">
                      {b.icon}
                    </div>
                    <h3 className="font-bold mb-2">{b.title}</h3>
                    <p className="text-sm text-gray-500">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-6">Pourquoi choisir notre service de nettoyage ?</h2>
              <p className="text-lg text-gray-600 mb-6">
                Le nettoyage de fin de bail est une étape cruciale et souvent source de conflits avec les régies. En confiant cette tâche à Fly Déménagement, vous bénéficiez d'une expertise reconnue et d'une tranquillité d'esprit totale.
              </p>
              <div className="space-y-4">
                {[
                  "Nettoyage approfondi de la cuisine (four, hotte, frigo)",
                  "Détartrage complet des sanitaires et robinetteries",
                  "Lavage des vitres, cadres et stores",
                  "Nettoyage des sols (shampouinage moquette sur demande)",
                  "Évacuation des derniers déchets"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-semibold">
                    <CheckCircle2 size={20} className="text-brand-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div id="quote" className="bg-brand-light rounded-[3rem] p-8 md:p-16">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-4">Besoin d'un nettoyage ?</h2>
                <p className="text-gray-600">Estimation gratuite et sans engagement.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-xl">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
