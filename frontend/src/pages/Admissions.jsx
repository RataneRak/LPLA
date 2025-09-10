import React, { useState } from "react";
import Logo from "../components/Logo";
import "./Admissions.css";

const Admissions = () => {
  const [selectedStep, setSelectedStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: "Retrait du Dossier",
      description: "Récupérez votre dossier d'inscription à l'accueil de l'école ou téléchargez-le en ligne.",
      icon: "📋",
      details: [
        "Formulaire d'inscription",
        "Fiche de renseignements",
        "Liste des documents requis",
        "Calendrier des examens d'entrée"
      ]
    },
    {
      id: 2,
      title: "Dépôt du Dossier",
      description: "Complétez et déposez votre dossier avec tous les documents requis.",
      icon: "📁",
      details: [
        "Bulletins des 2 dernières années",
        "Certificat de naissance",
        "Photos d'identité (4 exemplaires)",
        "Certificat médical",
        "Justificatif de domicile"
      ]
    },
    {
      id: 3,
      title: "Validation",
      description: "Examen d'entrée et validation de votre candidature.",
      icon: "✅",
      details: [
        "Test d'évaluation des connaissances",
        "Entretien avec la direction",
        "Notification d'admission",
        "Inscription définitive"
      ]
    }
  ];

  const downloadForm = () => {
    // Créer un lien de téléchargement pour le formulaire
    const link = document.createElement('a');
    link.href = '/documents/formulaire-inscription.pdf';
    link.download = 'Formulaire-Inscription-LPLA.pdf';
    link.click();
  };

  return (
    <div className="admissions">
      {/* Hero Section */}
      <section className="admissions-hero">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <Logo size="large" variant="full" className="mx-auto mb-8" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Admissions
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Rejoignez le Lycée Privé La Lumière Ambatolampy et donnez à votre enfant 
              l'éducation d'excellence qu'il mérite.
            </p>
          </div>
        </div>
      </section>

      {/* Download Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">
              Téléchargez le Formulaire d'Inscription
            </h2>
            <p className="text-gray-600 mb-8">
              Commencez votre processus d'inscription en téléchargeant notre formulaire officiel.
            </p>
            <button
              onClick={downloadForm}
              className="bg-secondary hover:bg-secondary-dark text-primary font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              📄 Télécharger le Formulaire
            </button>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Processus d'Admission
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Suivez ces 3 étapes simples pour inscrire votre enfant au Lycée Privé La Lumière.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Step Navigation */}
            <div className="flex justify-center mb-12">
              <div className="flex space-x-4">
                {steps.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => setSelectedStep(step.id)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      selectedStep === step.id
                        ? 'bg-primary text-white scale-110'
                        : 'bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white'
                    }`}
                  >
                    {step.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Step Content */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className={`transition-all duration-500 ${
                    selectedStep === step.id ? 'block' : 'hidden'
                  }`}
                >
                  <div className="text-center mb-8">
                    <div className="text-6xl mb-4">{step.icon}</div>
                    <h3 className="text-2xl font-bold text-primary mb-4">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-lg">
                      {step.description}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-primary mb-4">Documents requis :</h4>
                      <ul className="space-y-2">
                        {step.details.map((detail, index) => (
                          <li key={index} className="flex items-center text-gray-700">
                            <span className="text-secondary mr-2">✓</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-bold text-primary mb-4">Informations importantes :</h4>
                      <div className="space-y-3 text-sm text-gray-600">
                        <p><strong>Horaires d'ouverture :</strong> Lundi - Vendredi 8h00 - 17h00</p>
                        <p><strong>Samedi :</strong> 8h00 - 12h00</p>
                        <p><strong>Contact :</strong> +261 XX XX XX XX</p>
                        <p><strong>Email :</strong> admissions@lyceelumiere.mg</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-primary text-center mb-12">
              Conditions d'Admission
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-primary mb-4">
                  🎓 Collège (6ème → 3ème)
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Âge requis : 11-15 ans</li>
                  <li>• Niveau scolaire adapté</li>
                  <li>• Motivation et sérieux</li>
                  <li>• Respect du règlement intérieur</li>
                </ul>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-primary mb-4">
                  🎯 Lycée (2nde → Terminale)
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Âge requis : 15-18 ans</li>
                  <li>• BEPC ou équivalent</li>
                  <li>• Projet d'orientation clair</li>
                  <li>• Engagement dans les études</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Des Questions sur les Admissions ?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Notre équipe est là pour vous accompagner dans le processus d'inscription de votre enfant.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-secondary hover:bg-secondary-dark text-primary font-bold py-3 px-6 rounded-lg transition-all duration-300"
            >
              Nous Contacter
            </a>
            <a
              href="tel:+261XXXXXXXX"
              className="bg-white hover:bg-gray-100 text-primary font-bold py-3 px-6 rounded-lg transition-all duration-300"
            >
              📞 Appeler Maintenant
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
