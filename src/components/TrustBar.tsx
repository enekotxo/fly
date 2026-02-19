import { Star, ShieldCheck, Clock, MapPin } from 'lucide-react';

export default function TrustBar() {
  const trusts = [
    {
      icon: <Star className="text-yellow-400 fill-yellow-400" size={20} />,
      label: "4.9/5 sur Google",
      sub: "+500 avis clients"
    },
    {
      icon: <ShieldCheck className="text-brand-primary" size={20} />,
      label: "Assuré à 100%",
      sub: "Protection AXA incluse"
    },
    {
      icon: <Clock className="text-brand-primary" size={20} />,
      label: "Réponse Rapide",
      sub: "Moins de 30 minutes"
    },
    {
      icon: <MapPin className="text-brand-primary" size={20} />,
      label: "Local Suisse",
      sub: "Équipe de proximité"
    }
  ];

  return (
    <div className="bg-white border-y border-gray-100 py-8 relative z-20">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trusts.map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center md:items-start gap-3 text-center md:text-left">
              <div className="bg-gray-50 p-3 rounded-2xl">
                {item.icon}
              </div>
              <div>
                <p className="font-bold text-brand-dark leading-tight">{item.label}</p>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
