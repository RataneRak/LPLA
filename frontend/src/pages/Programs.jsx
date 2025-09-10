import React, { useState, useEffect } from "react";
import axios from "axios";
import Logo from "../components/Logo";
import "./Programs.css";

const Programs = () => {
  const [programmes, setProgrammes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgrammes = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/programmes"
        );
        setProgrammes(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des programmes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgrammes();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Chargement des programmes...</p>
      </div>
    );
  }

  return (
    <div className="programs">
      <div className="programs-hero">
        <div className="container">
          <h1>Nos Programmes</h1>
          <p>Découvrez nos formations adaptées à tous les niveaux</p>
        </div>
      </div>

      <div className="programs-content">
        <div className="container">
          {/* Collège Section */}
          <section className="program-section">
            <div className="section-header">
              <Logo size="medium" variant="icon" />
              <h2>Collège (6ème → 3ème)</h2>
              <p>
                Formation complète du collège avec un programme adapté aux
                besoins locaux
              </p>
            </div>

            <div className="programs-grid">
              <div className="program-card">
                <div className="program-header">
                  <div className="program-icon">
                    <Logo size="small" variant="icon" />
                  </div>
                  <h3>6ème - 5ème</h3>
                  <span className="program-level">Cycle d'adaptation</span>
                </div>
                <div className="program-body">
                  <p>
                    Acquisition des bases fondamentales et adaptation au
                    collège.
                  </p>
                  <ul className="program-subjects">
                    <li>Français, Mathématiques</li>
                    <li>Histoire-Géographie</li>
                    <li>Sciences de la Vie et de la Terre</li>
                    <li>Anglais, Malgache</li>
                  </ul>
                </div>
              </div>

              <div className="program-card">
                <div className="program-header">
                  <div className="program-icon">
                    <Logo size="small" variant="icon" />
                  </div>
                  <h3>4ème - 3ème</h3>
                  <span className="program-level">Cycle central</span>
                </div>
                <div className="program-body">
                  <p>
                    Approfondissement des connaissances et préparation au BEPC.
                  </p>
                  <ul className="program-subjects">
                    <li>Physique-Chimie</li>
                    <li>Éducation Civique</li>
                    <li>Arts Plastiques</li>
                    <li>Préparation BEPC</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Lycée Section */}
          <section className="program-section">
            <div className="section-header">
              <Logo size="medium" variant="icon" />
              <h2>Lycée (2nde → Terminale)</h2>
              <p>Préparation intensive aux examens officiels malgaches</p>
            </div>

            <div className="programs-grid">
              <div className="program-card">
                <div className="program-header">
                  <div className="program-icon">
                    <Logo size="small" variant="icon" />
                  </div>
                  <h3>2nde</h3>
                  <span className="program-level">Cycle de détermination</span>
                </div>
                <div className="program-body">
                  <p>Découverte des différentes filières et orientation.</p>
                  <ul className="program-subjects">
                    <li>Français, Mathématiques</li>
                    <li>Histoire-Géographie</li>
                    <li>Sciences Physiques</li>
                    <li>Langues Vivantes</li>
                  </ul>
                </div>
              </div>

              <div className="program-card">
                <div className="program-header">
                  <div className="program-icon">
                    <Logo size="small" variant="icon" />
                  </div>
                  <h3>1ère - Terminale</h3>
                  <span className="program-level">Cycle terminal</span>
                </div>
                <div className="program-body">
                  <p>Spécialisation et préparation intensive au BAC.</p>
                  <ul className="program-subjects">
                    <li>Filières : A1, A2, C, D</li>
                    <li>Philosophie</li>
                    <li>Économie</li>
                    <li>Préparation BAC</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Activités Extrascolaires */}
          <section className="extracurricular-section">
            <div className="section-header">
              <Logo size="medium" variant="icon" />
              <h2>Activités Extrascolaires</h2>
              <p>Développement personnel et épanouissement des élèves</p>
            </div>

            <div className="activities-grid">
              <div className="activity-card">
                <div className="activity-icon">⚽</div>
                <h3>Sports</h3>
                <ul>
                  <li>Football</li>
                  <li>Basketball</li>
                  <li>Athlétisme</li>
                  <li>Volleyball</li>
                </ul>
              </div>

              <div className="activity-card">
                <div className="activity-icon">🎭</div>
                <h3>Culture</h3>
                <ul>
                  <li>Théâtre</li>
                  <li>Musique</li>
                  <li>Danse traditionnelle</li>
                  <li>Poésie</li>
                </ul>
              </div>

              <div className="activity-card">
                <div className="activity-icon">📚</div>
                <h3>Éducatif</h3>
                <ul>
                  <li>Club de lecture</li>
                  <li>Débat</li>
                  <li>Journal scolaire</li>
                  <li>Orientation</li>
                </ul>
              </div>

              <div className="activity-card">
                <div className="activity-icon">🌱</div>
                <h3>Social</h3>
                <ul>
                  <li>Protection environnement</li>
                  <li>Solidarité</li>
                  <li>Citoyenneté</li>
                  <li>Bénévolat</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section informations supplémentaires */}
          <div className="programs-info">
            <div className="info-section">
              <h2>Pourquoi Choisir Notre École ?</h2>
              <div className="features-grid">
                <div className="feature">
                  <div className="feature-icon">👨‍🏫</div>
                  <h3>Enseignants Qualifiés</h3>
                  <p>
                    Notre équipe pédagogique est composée d'enseignants
                    expérimentés et dévoués.
                  </p>
                </div>
                <div className="feature">
                  <div className="feature-icon">📖</div>
                  <h3>Programme Adapté</h3>
                  <p>
                    Nos programmes sont conçus pour répondre aux besoins
                    spécifiques de nos élèves.
                  </p>
                </div>
                <div className="feature">
                  <div className="feature-icon">🏆</div>
                  <h3>Excellents Résultats</h3>
                  <p>
                    Nous maintenons un taux de réussite élevé aux examens
                    officiels.
                  </p>
                </div>
                <div className="feature">
                  <div className="feature-icon">🤝</div>
                  <h3>Suivi Personnalisé</h3>
                  <p>
                    Chaque élève bénéficie d'un suivi individuel et d'un
                    accompagnement personnalisé.
                  </p>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h2>Processus d'Inscription</h2>
              <div className="steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Prise de Contact</h3>
                    <p>
                      Contactez-nous pour obtenir des informations détaillées
                      sur nos programmes.
                    </p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Visite de l'École</h3>
                    <p>
                      Planifiez une visite pour découvrir nos installations et
                      rencontrer notre équipe.
                    </p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Dossier d'Inscription</h3>
                    <p>
                      Complétez le dossier d'inscription avec tous les documents
                      requis.
                    </p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Confirmation</h3>
                    <p>
                      Recevez la confirmation de votre inscription et
                      préparez-vous pour la rentrée.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Programs;
