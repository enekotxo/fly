export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Devis Gratuit",
      desc: "Remplissez notre formulaire en 2 minutes ou appelez-nous pour une estimation immédiate."
    },
    {
      num: "02",
      title: "Visite Technique",
      desc: "Si nécessaire, nous venons sur place pour évaluer le volume exact et les accès."
    },
    {
      num: "03",
      title: "Jour J : Action",
      desc: "Notre équipe arrive à l'heure, protège vos meubles et effectue le transport en toute sécurité."
    },
    {
      num: "04",
      title: "Installation",
      desc: "Nous déchargeons et plaçons vos meubles selon vos instructions dans votre nouveau foyer."
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Comment ça marche</h2>
            <p className="text-4xl md:text-5xl font-bold text-brand-dark mb-8">Votre déménagement en 4 étapes simples</p>
            <p className="text-lg text-gray-600 mb-10">
              Nous avons optimisé notre processus pour vous offrir une expérience fluide, de la première prise de contact jusqu'à votre premier café dans votre nouveau logement.
            </p>
            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <span className="text-4xl font-black text-gray-100 group-hover:text-brand-primary/20 transition-colors leading-none">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1520038410233-7141be7e6f97?auto=format&fit=crop&q=80&w=1000" 
                alt="Moving process" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-brand-primary p-8 rounded-3xl text-white shadow-xl hidden md:block">
              <p className="text-4xl font-black mb-1">100%</p>
              <p className="font-bold uppercase tracking-wider text-sm">Sérénité Garantie</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
