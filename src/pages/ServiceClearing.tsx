import { motion } from 'motion/react';
import { Trash2, Recycle, CheckCircle2, ArrowRight, Info } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

export default function ServiceClearing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <section className="bg-brand-dark text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&q=80&w=2000" alt="Clearing background" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Débarras & Évacuation Éco-responsable</h1>
            <p className="text-xl text-gray-300 mb-8">
              Videz vos espaces encombrés rapidement. Nous intervenons pour les appartements, caves, greniers et bureaux avec un tri sélectif rigoureux.
            </p>
            <a href="#quote" className="btn-primary inline-flex">
              Demander un débarras
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-6">Libérez de l'espace en toute simplicité</h2>
              <p className="text-lg text-gray-600 mb-6">
                Que ce soit suite à une succession, un déménagement ou simplement pour faire du tri, nous vidons vos locaux de A à Z. Nous nous occupons du démontage, du transport et de la mise en déchetterie.
              </p>
              <div className="space-y-4">
                {[
                  "Débarras complet d'appartements et maisons",
                  "Nettoyage de caves, greniers et garages",
                  "Évacuation de mobilier de bureau et informatique",
                  "Tri sélectif et recyclage en centre agréé",
                  "Valorisation possible de certains objets"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-semibold">
                    <CheckCircle2 size={20} className="text-brand-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {[
                { icon: <Recycle />, title: "Engagement Écologique", desc: "Nous trions méticuleusement chaque objet pour maximiser le recyclage et minimiser l'impact environnemental." },
                { icon: <Trash2 />, title: "Intervention Rapide", desc: "Besoin de vider un local en urgence ? Nous intervenons souvent sous 48 heures." },
                { icon: <Info />, title: "Prix Forfaitaire", desc: "Nos tarifs incluent la main d'œuvre, le transport et les taxes de déchetterie." }
              ].map((b, i) => (
                <div key={i} className="flex gap-6 bg-brand-light p-8 rounded-3xl border border-gray-100">
                  <div className="bg-white w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-sm text-brand-primary">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{b.title}</h3>
                    <p className="text-gray-500">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="quote" className="bg-brand-light rounded-[3rem] p-8 md:p-16">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-4">Vider un local ?</h2>
                <p className="text-gray-600">Contactez-nous pour une visite gratuite.</p>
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
