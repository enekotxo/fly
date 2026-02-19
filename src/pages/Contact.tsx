import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <section className="section-padding bg-brand-light">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-brand-dark mb-6">Contactez-nous</h1>
            <p className="text-xl text-gray-600">
              Une question ? Un projet ? Notre équipe est à votre écoute pour vous conseiller et vous accompagner.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary/10 p-3 rounded-2xl text-brand-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Téléphone</h3>
                    <p className="text-2xl font-black text-brand-dark">079 000 00 00</p>
                    <p className="text-sm text-gray-500">Appel gratuit, réponse immédiate</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary/10 p-3 rounded-2xl text-brand-primary">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Email</h3>
                    <p className="text-lg font-bold text-brand-dark">info@fly-demenagement.ch</p>
                    <p className="text-sm text-gray-500">Réponse sous 2 heures</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary/10 p-3 rounded-2xl text-brand-primary">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Horaires</h3>
                    <p className="font-bold text-brand-dark">Lun - Sam: 08:00 - 19:00</p>
                    <p className="text-sm text-gray-500">Urgences 24h/24 par téléphone</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
              <h2 className="text-2xl font-bold mb-8">Envoyez-nous un message</h2>
              <form className="grid md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Nom</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none" />
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Sujet</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none appearance-none">
                    <option>Demande de devis</option>
                    <option>Question technique</option>
                    <option>Partenariat</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-brand-primary focus:bg-white focus:ring-0 transition-all outline-none resize-none"></textarea>
                </div>
                <div className="md:col-span-2">
                  <button className="btn-primary w-full py-4 text-lg">
                    Envoyer mon message
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="h-[400px] w-full bg-gray-200">
        {/* In a real app, embed Google Maps here */}
        <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold italic">
          Carte interactive - Lausanne, Avenue de la Gare 10
        </div>
      </section>
    </motion.div>
  );
}
