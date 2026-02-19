import { Info, Check } from 'lucide-react';

export default function PricingHint() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="bg-brand-light rounded-[3rem] p-8 md:p-16 border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                <Info size={18} className="text-brand-primary" />
                <span className="text-sm font-bold uppercase tracking-wider">Transparence Totale</span>
              </div>
              <h2 className="text-4xl font-bold text-brand-dark mb-6">Comment calculons-nous nos tarifs ?</h2>
              <p className="text-lg text-gray-600 mb-8">
                Pas de frais cachés, pas de mauvaises surprises. Nos prix sont calculés sur une base juste et transparente selon trois critères principaux :
              </p>
              <ul className="space-y-4">
                {[
                  "Le volume total à déménager (m³)",
                  "La distance entre les deux adresses",
                  "L'accessibilité (étages, ascenseur, parking)",
                  "Les services optionnels (emballage, nettoyage)"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-semibold text-brand-dark">
                    <div className="bg-brand-primary/10 p-1 rounded-full">
                      <Check size={16} className="text-brand-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Estimations moyennes</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <div>
                    <p className="font-bold">Studio / 1.5 pces</p>
                    <p className="text-sm text-gray-500">Déménagement local</p>
                  </div>
                  <p className="text-xl font-black text-brand-primary">Dès 450.-</p>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <div>
                    <p className="font-bold">Appartement 3.5 pces</p>
                    <p className="text-sm text-gray-500">Déménagement local</p>
                  </div>
                  <p className="text-xl font-black text-brand-primary">Dès 850.-</p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold">Nettoyage fin de bail</p>
                    <p className="text-sm text-gray-500">Avec garantie de réception</p>
                  </div>
                  <p className="text-xl font-black text-brand-primary">Dès 350.-</p>
                </div>
              </div>
              <div className="mt-8 p-4 bg-gray-50 rounded-2xl text-sm text-gray-500 italic">
                * Ces prix sont indicatifs et peuvent varier selon la complexité de l'intervention. Contactez-nous pour un devis précis.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
