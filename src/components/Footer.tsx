import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center">
              <Logo className="h-16 w-auto" light={true} />
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Votre partenaire de confiance pour tous vos besoins de déménagement, nettoyage et débarras en Suisse Romande. Service premium au juste prix.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Nos Services</h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/services/demenagement" className="hover:text-brand-primary transition-colors">Déménagement Privé</Link></li>
              <li><Link to="/services/demenagement" className="hover:text-brand-primary transition-colors">Déménagement Entreprise</Link></li>
              <li><Link to="/services/nettoyage" className="hover:text-brand-primary transition-colors">Nettoyage Fin de Bail</Link></li>
              <li><Link to="/services/debarras" className="hover:text-brand-primary transition-colors">Débarras & Évacuation</Link></li>
              <li><Link to="/services/nettoyage" className="hover:text-brand-primary transition-colors">Garde-meuble</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Zones d'intervention</h3>
            <ul className="space-y-4 text-gray-400">
              <li>Lausanne & Vaud</li>
              <li>Genève & Grand-Saconnex</li>
              <li>Fribourg & Bulle</li>
              <li>Neuchâtel & Littoral</li>
              <li>Montreux, Vevey & Riviera</li>
              <li>Nyon, Morges & La Côte</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-brand-primary mt-1" />
                <div>
                  <p className="font-bold">079 000 00 00</p>
                  <p className="text-sm text-gray-400">Lun - Sam: 08:00 - 19:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="text-brand-primary mt-1" />
                <p className="text-gray-400">info@fly-demenagement.ch</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-brand-primary mt-1" />
                <p className="text-gray-400">Avenue de la Gare 10,<br />1003 Lausanne, Suisse</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>© 2026 Fly Déménagement. Tous droits réservés.</p>
          <div className="flex gap-8">
            <Link to="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link to="/mentions-legales" className="hover:text-white transition-colors">Confidentialité</Link>
            <Link to="/mentions-legales" className="hover:text-white transition-colors">CGV</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
