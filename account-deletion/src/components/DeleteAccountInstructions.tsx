import { User, Settings, CheckCircle, AlertTriangle, Smartphone, ArrowDown } from "lucide-react";

export function DeleteAccountInstructions() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "Appuyez sur l'icône de profil",
      description: "En haut à gauche de l'application, appuyez sur votre icône de profil.",
      image: "/placeholder-profile-icon.png"
    },
    {
      number: 2,
      icon: Settings,
      title: "Accédez aux paramètres du compte",
      description: 'Sur la page de profil, faites défiler vers le bas et cliquez sur "Supprimer le compte".',
      image: "/placeholder-settings.png"
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "Confirmer la suppression",
      description: 'Une fenêtre de confirmation apparaîtra — cliquez sur "Confirmer" pour supprimer définitivement votre compte.',
      image: "/placeholder-confirm.png"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-8 h-8" />
          </div>
          <h1 className="text-4xl mb-3">Suppression du compte sur l'application</h1>
          <h2 className="text-2xl text-blue-100">Clinique Hariri</h2>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-lg mb-12 flex gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg text-amber-900 mb-2">Attention</h3>
            <p className="text-amber-800">
              La suppression de votre compte est définitive et irréversible. Toutes vos données personnelles, 
              rendez-vous et informations seront définitivement supprimés.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-6">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <step.icon className="w-8 h-8 text-blue-600" />
                      <h3 className="text-2xl text-gray-800">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      {step.description}
                    </p>

                    {/* Mockup Image Placeholder */}
                    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8 flex items-center justify-center border border-gray-300">
                      <div className="text-center">
                        <div className="w-24 h-24 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4">
                          <step.icon className="w-12 h-12 text-blue-600" />
                        </div>
                        <p className="text-gray-500 text-sm">Aperçu de l'étape {step.number}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-6">
                  <ArrowDown className="w-8 h-8 text-blue-600 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Important Information */}
        <div className="mt-12 bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
          <h3 className="text-xl text-red-900 mb-4">Informations importantes</h3>
          <ul className="space-y-2 text-red-800">
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>La suppression du compte est <strong>permanente et irréversible</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Tous vos rendez-vous futurs seront automatiquement annulés</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Vos données personnelles seront définitivement supprimées</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Vous ne pourrez pas récupérer votre compte ou vos informations</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 mt-1">•</span>
              <span>Le processus peut prendre jusqu'à 30 jours pour être complètement finalisé</span>
            </li>
          </ul>
        </div>

        {/* Alternative Option */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
          <h3 className="text-xl text-blue-900 mb-3">Besoin d'aide ?</h3>
          <p className="text-blue-800 mb-4">
            Si vous rencontrez un problème avec l'application, notre équipe de support est disponible 
            pour vous aider. Vous pouvez également désactiver temporairement votre compte au lieu de le supprimer.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:support@cliniquehariri.com"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <span>Contacter le support</span>
            </a>
            <a
              href="tel:+96112345678"
              className="inline-flex items-center gap-2 bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <span>Appeler : +961 1 234 567</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-12">
          <h2 className="text-3xl text-center mb-8 text-gray-800">Questions fréquentes</h2>
          <div className="space-y-4">
            <details className="bg-white rounded-lg shadow-md p-6 group">
              <summary className="cursor-pointer text-lg text-gray-800 list-none flex items-center justify-between">
                <span>Puis-je récupérer mon compte après suppression ?</span>
                <span className="text-blue-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600 pl-4">
                Non, la suppression du compte est définitive. Une fois supprimé, il est impossible 
                de récupérer votre compte ou vos données.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 group">
              <summary className="cursor-pointer text-lg text-gray-800 list-none flex items-center justify-between">
                <span>Que se passe-t-il avec mes rendez-vous programmés ?</span>
                <span className="text-blue-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600 pl-4">
                Tous vos rendez-vous futurs seront automatiquement annulés lors de la suppression 
                de votre compte. Nous vous recommandons d'annuler manuellement vos rendez-vous avant 
                de supprimer votre compte.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 group">
              <summary className="cursor-pointer text-lg text-gray-800 list-none flex items-center justify-between">
                <span>Combien de temps faut-il pour supprimer complètement mon compte ?</span>
                <span className="text-blue-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600 pl-4">
                Votre compte sera désactivé immédiatement, mais la suppression complète de toutes 
                vos données de nos systèmes peut prendre jusqu'à 30 jours, conformément à notre 
                politique de confidentialité.
              </p>
            </details>

            <details className="bg-white rounded-lg shadow-md p-6 group">
              <summary className="cursor-pointer text-lg text-gray-800 list-none flex items-center justify-between">
                <span>Puis-je créer un nouveau compte avec le même email ?</span>
                <span className="text-blue-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600 pl-4">
                Oui, après la suppression complète de votre compte (environ 30 jours), vous pouvez 
                créer un nouveau compte avec la même adresse email. Cependant, aucune donnée de 
                votre ancien compte ne sera transférée.
              </p>
            </details>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-300 mb-4">
            © 2024 Clinique Hariri. Tous droits réservés.
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Conditions d'utilisation
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
