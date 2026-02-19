import { motion } from 'motion/react';
import { Truck, Package, Shield, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

export default function ServiceMoving() {
  const benefits = [
    {
      icon: <Package className="text-brand-primary" />,
      title: "Emballage Pro",
      desc: "Protection de vos objets fragiles et démontage/remontage de vos meubles."
    },
    {
      icon: <Shield className="text-brand-primary" />,
      title: "Assurance Totale",
      desc: "Couverture RC professionnelle incluse pour une tranquillité d'esprit absolue."
    },
    {
      icon: <Truck className="text-brand-primary" />,
      title: "Flotte Moderne",
      desc: "Véhicules équipés et capitonnés pour un transport en toute sécurité."
    },
    {
      icon: <Clock className="text-brand-primary" />,
      title: "Respect des Délais",
      desc: "Ponctualité garantie pour une organisation sans faille le jour J."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      {/* Hero Section */}
      <section className="bg-brand-dark text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=2000" alt="Moving background" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Déménagement Professionnel en Suisse</h1>
            <p className="text-xl text-gray-300 mb-8">
              Que vous changiez d'appartement ou que vous transfériez vos bureaux, notre équipe d'experts assure une transition fluide et sécurisée.
            </p>
            <a href="#quote" className="btn-primary inline-flex">
              Demander un devis gratuit
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-6">Un service sur-mesure pour chaque client</h2>
              <p className="text-lg text-gray-600 mb-6">
                Chaque déménagement est unique. C'est pourquoi nous proposons des formules flexibles adaptées à vos besoins et à votre budget. De la simple aide au transport jusqu'à la formule "Clé en main" où nous emballons tout pour vous.
              </p>
              <div className="space-y-4">
                {[
                  "Déménagement résidentiel (Appartement, Villa)",
                  "Transfert de bureaux et locaux commerciaux",
                  "Transport d'objets lourds (Pianos, Coffres-forts)",
                  "Déménagements internationaux",
                  "Mise à disposition de monte-meubles"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-semibold">
                    <CheckCircle2 size={20} className="text-brand-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="bg-brand-light p-6 rounded-3xl border border-gray-100">
                  <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm mb-4">
                    {b.icon}
                  </div>
                  <h3 className="font-bold mb-2">{b.title}</h3>
                  <p className="text-sm text-gray-500">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="quote" className="bg-brand-light rounded-[3rem] p-8 md:p-16">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-4">Prêt à déménager ?</h2>
                <p className="text-gray-600">Obtenez une estimation précise en quelques clics.</p>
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
