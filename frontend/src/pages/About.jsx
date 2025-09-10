import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './About.css';

const About = () => {
  const [ecoleInfo, setEcoleInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEcoleInfo = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/ecole');
        setEcoleInfo(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement des informations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEcoleInfo();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="about">
      <div className="about-hero">
        <div className="container">
          <h1>À Propos de Notre École</h1>
          <p>Découvrez l'histoire et les valeurs du Lycée Privé La Lumière Ambatolampy</p>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          {/* Section principale */}
          <section className="about-main">
            <div className="about-text">
              <h2>Notre Histoire</h2>
              <p>{ecoleInfo?.description}</p>
              <p>
                Fondé avec la vision de fournir une éducation de qualité à la communauté d'Ambatolampy, 
                le Lycée Privé La Lumière s'est imposé comme un établissement de référence dans la région. 
                Depuis notre création, nous nous efforçons de former des citoyens responsables et éduqués.
              </p>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span>🏫</span>
                <p>Notre École</p>
              </div>
            </div>
          </section>

          {/* Mission et Vision */}
          <section className="mission-vision">
            <div className="mission-card">
              <div className="card-icon">🎯</div>
              <h2>Notre Mission</h2>
              <p>{ecoleInfo?.mission}</p>
              <ul>
                <li>Offrir une éducation de qualité accessible à tous</li>
                <li>Développer les compétences intellectuelles et sociales</li>
                <li>Préparer les élèves aux défis de demain</li>
                <li>Inculquer des valeurs morales et éthiques</li>
              </ul>
            </div>

            <div className="vision-card">
              <div className="card-icon">👁️</div>
              <h2>Notre Vision</h2>
              <p>{ecoleInfo?.vision}</p>
              <ul>
                <li>Devenir le leader de l'éducation dans la région</li>
                <li>Former des leaders de demain</li>
                <li>Contribuer au développement de Madagascar</li>
                <li>Maintenir l'excellence académique</li>
              </ul>
            </div>
          </section>

          {/* Valeurs */}
          <section className="values">
            <h2>Nos Valeurs</h2>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">📚</div>
                <h3>Excellence</h3>
                <p>Nous nous efforçons d'atteindre les plus hauts standards dans tous nos programmes éducatifs.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🤝</div>
                <h3>Respect</h3>
                <p>Nous cultivons un environnement de respect mutuel entre élèves, enseignants et parents.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">💡</div>
                <h3>Innovation</h3>
                <p>Nous adoptons des méthodes pédagogiques modernes et innovantes pour l'apprentissage.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🌟</div>
                <h3>Intégrité</h3>
                <p>Nous maintenons les plus hauts standards d'honnêteté et d'éthique dans toutes nos actions.</p>
              </div>
            </div>
          </section>

          {/* Équipe */}
          <section className="team">
            <h2>Notre Équipe</h2>
            <div className="team-stats">
              <div className="stat">
                <h3>25+</h3>
                <p>Enseignants Qualifiés</p>
              </div>
              <div className="stat">
                <h3>500+</h3>
                <p>Élèves Inscrits</p>
              </div>
              <div className="stat">
                <h3>95%</h3>
                <p>Taux de Réussite</p>
              </div>
              <div className="stat">
                <h3>10+</h3>
                <p>Années d'Expérience</p>
              </div>
            </div>
            
            <div className="team-description">
              <p>
                Notre équipe pédagogique est composée d'enseignants expérimentés et passionnés, 
                dédiés à l'épanouissement de chaque élève. Ils travaillent ensemble pour créer 
                un environnement d'apprentissage stimulant et bienveillant.
              </p>
            </div>
          </section>

          {/* Installations */}
          <section className="facilities">
            <h2>Nos Installations</h2>
            <div className="facilities-grid">
              <div className="facility">
                <div className="facility-icon">🏫</div>
                <h3>Salles de Classe Modernes</h3>
                <p>Des salles équipées et adaptées à l'apprentissage moderne.</p>
              </div>
              <div className="facility">
                <div className="facility-icon">📚</div>
                <h3>Bibliothèque</h3>
                <p>Une bibliothèque bien fournie pour encourager la lecture et la recherche.</p>
              </div>
              <div className="facility">
                <div className="facility-icon">🏃</div>
                <h3>Cour de Récréation</h3>
                <p>Un espace de détente et de sport pour les élèves.</p>
              </div>
              <div className="facility">
                <div className="facility-icon">💻</div>
                <h3>Salle Informatique</h3>
                <p>Équipement informatique moderne pour l'apprentissage numérique.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
