import { motion } from 'motion/react';

export default function Legal() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl font-bold mb-12">Mentions Légales & Confidentialité</h1>
        
        <div className="prose prose-lg max-w-none space-y-12 text-gray-600">
          <section>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">1. Éditeur du site</h2>
            <p>
              Le site fly-demenagement.ch est édité par Fly Déménagement Sàrl, société à responsabilité limitée au capital de 20'000 CHF, dont le siège social est situé à Lausanne.
            </p>
            <p className="mt-2">
              <strong>Adresse :</strong> Avenue de la Gare 10, 1003 Lausanne, Suisse<br />
              <strong>Email :</strong> info@fly-demenagement.ch<br />
              <strong>Téléphone :</strong> 079 000 00 00
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">2. Hébergement</h2>
            <p>
              Le site est hébergé par Infomaniak Network SA, Rue Eugène-Marziano 25, 1227 Les Acacias, Suisse.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">3. Propriété intellectuelle</h2>
            <p>
              L'ensemble de ce site relève de la législation suisse et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">4. Protection des données (RGPD / LPD)</h2>
            <p>
              Conformément à la Loi fédérale sur la protection des données (LPD), les informations recueillies via nos formulaires sont destinées exclusivement à Fly Déménagement pour le traitement de vos demandes de devis. Elles ne sont en aucun cas cédées à des tiers.
            </p>
            <p className="mt-2">
              Vous disposez d'un droit d'accès, de modification et de suppression des données vous concernant. Pour l'exercer, contactez-nous par email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">5. Cookies</h2>
            <p>
              Ce site utilise des cookies pour améliorer votre expérience de navigation et analyser le trafic. Vous pouvez configurer votre navigateur pour refuser les cookies.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
