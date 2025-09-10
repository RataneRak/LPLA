import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './News.css';

const News = () => {
  const [actualites, setActualites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActualites = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/actualites');
        setActualites(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement des actualités:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActualites();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Chargement des actualités...</p>
      </div>
    );
  }

  return (
    <div className="news">
      <div className="news-hero">
        <div className="container">
          <h1>Actualités</h1>
          <p>Restez informé des dernières nouvelles de notre école</p>
        </div>
      </div>

      <div className="news-content">
        <div className="container">
          <div className="news-grid">
            {actualites.map((actualite) => (
              <article key={actualite.id} className="news-card">
                <div className="news-image">
                  <div className="news-placeholder">
                    <span>📰</span>
                  </div>
                </div>
                
                <div className="news-content-card">
                  <div className="news-meta">
                    <span className="news-date">
                      {new Date(actualite.date).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  
                  <h2 className="news-title">{actualite.titre}</h2>
                  
                  <p className="news-excerpt">{actualite.contenu}</p>
                  
                  <div className="news-actions">
                    <button className="btn btn-outline">Lire la suite</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Section événements à venir */}
          <div className="events-section">
            <h2>Événements à Venir</h2>
            <div className="events-grid">
              <div className="event-card">
                <div className="event-date">
                  <span className="day">15</span>
                  <span className="month">Mars</span>
                </div>
                <div className="event-content">
                  <h3>Journée Portes Ouvertes</h3>
                  <p>Venez découvrir notre école et nos programmes lors de notre journée portes ouvertes.</p>
                  <span className="event-time">9h00 - 16h00</span>
                </div>
              </div>
              
              <div className="event-card">
                <div className="event-date">
                  <span className="day">20</span>
                  <span className="month">Mars</span>
                </div>
                <div className="event-content">
                  <h3>Réunion Parents-Professeurs</h3>
                  <p>Rencontre avec les enseignants pour discuter du progrès de votre enfant.</p>
                  <span className="event-time">14h00 - 17h00</span>
                </div>
              </div>
              
              <div className="event-card">
                <div className="event-date">
                  <span className="day">25</span>
                  <span className="month">Mars</span>
                </div>
                <div className="event-content">
                  <h3>Examens Blancs</h3>
                  <p>Session d'examens blancs pour préparer les élèves aux examens officiels.</p>
                  <span className="event-time">8h00 - 12h00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="newsletter-section">
            <div className="newsletter-content">
              <h2>Restez Informé</h2>
              <p>Abonnez-vous à notre newsletter pour recevoir les dernières actualités et événements.</p>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Votre adresse email" 
                  className="newsletter-input"
                />
                <button type="submit" className="btn btn-primary">
                  S'abonner
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
