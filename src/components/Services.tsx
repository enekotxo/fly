import { Truck, Sparkles, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      title: "Déménagement",
      desc: "Particuliers et entreprises. De la petite camionnette au grand camion avec lift.",
      icon: <Truck className="text-brand-primary" size={32} />,
      link: "/services/demenagement",
      image: "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Nettoyage Fin de Bail",
      desc: "Nettoyage professionnel avec garantie de réception. On s'occupe de tout pour votre état des lieux.",
      icon: <Sparkles className="text-brand-primary" size={32} />,
      link: "/services/nettoyage",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Débarras & Évacuation",
      desc: "Vider un appartement, une cave ou un grenier. Évacuation écologique en déchetterie.",
      icon: <Trash2 className="text-brand-primary" size={32} />,
      link: "/services/debarras",
      image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="section-padding bg-brand-light">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Nos Services</h2>
          <p className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">Une solution complète pour votre transition</p>
          <p className="text-lg text-gray-600">Nous simplifions votre déménagement en regroupant tous les services nécessaires sous un même toit.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
              <div className="h-48 overflow-hidden relative">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-white p-3 rounded-2xl shadow-lg">
                  {s.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{s.desc}</p>
                <Link to={s.link} className="inline-flex items-center gap-2 font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                  En savoir plus
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
