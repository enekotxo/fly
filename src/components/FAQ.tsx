import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Combien de temps à l'avance dois-je réserver ?",
      a: "L'idéal est de nous contacter 3 à 4 semaines avant la date prévue, surtout pour la fin du mois. Cependant, nous arrivons souvent à gérer des demandes de dernière minute (sous 48h) selon nos disponibilités."
    },
    {
      q: "Proposez-vous des cartons de déménagement ?",
      a: "Oui, nous pouvons vous livrer tout le matériel nécessaire (cartons, papier bulle, scotch) directement chez vous quelques jours avant le déménagement."
    },
    {
      q: "Mes meubles sont-ils assurés pendant le transport ?",
      a: "Absolument. Nous disposons d'une assurance Responsabilité Civile (RC) professionnelle complète qui couvre tous vos biens contre la casse ou les dommages durant toute l'intervention."
    },
    {
      q: "Que comprend la garantie de réception pour le nettoyage ?",
      a: "Cela signifie que nous sommes présents lors de l'état des lieux avec votre gérance. Si une remarque est faite sur la propreté, nous rectifions immédiatement et gratuitement jusqu'à validation complète."
    },
    {
      q: "Comment se passe le paiement ?",
      a: "Le paiement s'effectue généralement à la fin de la prestation, soit en espèces, soit par virement bancaire ou via Twint selon ce qui a été convenu lors du devis."
    },
    {
      q: "Déménagez-vous dans toute la Suisse ?",
      a: "Nous sommes basés en Suisse Romande (Lausanne, Genève, Fribourg) mais nous effectuons des déménagements dans toute la Suisse et même vers les pays limitrophes (France, Allemagne, Italie)."
    }
  ];

  return (
    <section className="section-padding bg-brand-light">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-sm font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Questions Fréquentes</h2>
          <p className="text-4xl md:text-5xl font-bold text-brand-dark">Tout ce qu'il faut savoir</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all shadow-sm hover:shadow-md">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="text-lg font-bold text-brand-dark">{faq.q}</span>
                {openIndex === i ? <Minus className="text-brand-primary" /> : <Plus className="text-brand-primary" />}
              </button>
              <div className={`px-8 transition-all duration-300 ease-in-out ${openIndex === i ? 'pb-6 opacity-100 max-h-96' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
