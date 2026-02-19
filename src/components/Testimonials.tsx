import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Marc L.",
      city: "Lausanne",
      text: "Équipe ponctuelle, polie et extrêmement efficace. Mon déménagement de 4 pièces a été bouclé en une matinée sans une seule égratignure. Je recommande vivement !",
      rating: 5
    },
    {
      name: "Sarah V.",
      city: "Genève",
      text: "J'ai utilisé Fly Déménagement pour le transport et le nettoyage de fin de bail. La gérance a accepté l'appartement sans aucune remarque. Un vrai soulagement.",
      rating: 5
    },
    {
      name: "Jean-Pierre M.",
      city: "Fribourg",
      text: "Prix très compétitif et service premium. Le chef d'équipe était très pro et a su gérer les passages étroits de mon ancien immeuble avec brio.",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
        <Quote size={400} />
      </div>
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Témoignages</h2>
          <p className="text-4xl md:text-5xl font-bold mb-6">Ce que nos clients disent</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-brand-primary fill-brand-primary" />
                ))}
              </div>
              <p className="text-lg text-gray-300 italic mb-8 leading-relaxed">"{r.text}"</p>
              <div>
                <p className="font-bold text-xl">{r.name}</p>
                <p className="text-brand-primary text-sm font-medium uppercase tracking-wider">{r.city}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white/5 px-6 py-3 rounded-full border border-white/10">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-dark bg-gray-600 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <p className="text-sm font-medium">Rejoignez plus de <span className="text-brand-primary font-bold">2'000 clients</span> satisfaits</p>
          </div>
        </div>
      </div>
    </section>
  );
}
