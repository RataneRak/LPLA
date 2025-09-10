import React, { useState, useEffect } from "react";
import axios from "axios";
import Logo from "../components/Logo";
import "./Home.css";

const Home = () => {
  const [ecoleInfo, setEcoleInfo] = useState(null);
  const [actualites, setActualites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ecoleResponse, actualitesResponse] = await Promise.all([
          axios.get("http://localhost:5000/api/ecole"),
          axios.get("http://localhost:5000/api/actualites"),
        ]);
        setEcoleInfo(ecoleResponse.data);
        setActualites(actualitesResponse.data.slice(0, 3)); // Afficher seulement les 3 dernières
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-logo">
            <Logo size="xlarge" variant="icon" />
          </div>
          <div className="hero-text">
            <h1>Éducation, Efforts, Succès</h1>
            <p className="hero-subtitle">
              Le Lycée Privé La Lumière Ambatolampy vous accompagne vers
              l'excellence académique et personnelle
            </p>
            <div className="hero-buttons">
              <a href="/programs" className="btn btn-primary">
                Nos Programmes
              </a>
              <a href="/contact" className="btn btn-secondary">
                Nous Contacter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="logo-watermark logo-watermark-large">
          <Logo size="xlarge" variant="icon" />
        </div>
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>À Propos de Notre École</h2>
              <p>{ecoleInfo?.description}</p>
              <div className="mission-vision">
                <div className="mission">
                  <h3>🎯 Notre Mission</h3>
                  <p>{ecoleInfo?.mission}</p>
                </div>
                <div className="vision">
                  <h3>👁️ Notre Vision</h3>
                  <p>{ecoleInfo?.vision}</p>
                </div>
              </div>
            </div>
            <div className="about-stats">
              <div className="stat">
                <h3>500+</h3>
                <p>Élèves</p>
              </div>
              <div className="stat">
                <h3>25+</h3>
                <p>Enseignants</p>
              </div>
              <div className="stat">
                <h3>95%</h3>
                <p>Réussite</p>
              </div>
              <div className="stat">
                <h3>10+</h3>
                <p>Années d'expérience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="programs-preview">
        <div className="container">
          <h2>Nos Programmes</h2>
          <div className="programs-grid">
            <div className="program-card">
              <div className="program-icon">
                <Logo size="small" variant="icon" />
              </div>
              <h3>Enseignement Général</h3>
              <p>
                Formation complète du collège au lycée avec un programme adapté
                aux besoins locaux.
              </p>
              <a href="/programs" className="program-link">
                En savoir plus →
              </a>
            </div>
            <div className="program-card">
              <div className="program-icon">
                <Logo size="small" variant="icon" />
              </div>
              <h3>Préparation aux Examens</h3>
              <p>
                Préparation intensive aux examens officiels malgaches (BEPC et
                BAC).
              </p>
              <a href="/programs" className="program-link">
                En savoir plus →
              </a>
            </div>
            <div className="program-card">
              <div className="program-icon">
                <Logo size="small" variant="icon" />
              </div>
              <h3>Cours de Soutien</h3>
              <p>
                Cours de soutien scolaire personnalisés pour tous les niveaux.
              </p>
              <a href="/programs" className="program-link">
                En savoir plus →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="news-section">
        <div className="container">
          <h2>Dernières Actualités</h2>
          <div className="news-grid">
            {actualites.map((actualite) => (
              <div key={actualite.id} className="news-card">
                <div className="news-image">
                  <div className="news-placeholder">
                    <span>📰</span>
                  </div>
                </div>
                <div className="news-content">
                  <h3>{actualite.titre}</h3>
                  <p>{actualite.contenu}</p>
                  <span className="news-date">
                    {new Date(actualite.date).toLocaleDateString("fr-FR")}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="news-more">
            <a href="/news" className="btn btn-outline">
              Voir toutes les actualités
            </a>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Prêt à nous rejoindre ?</h2>
            <p>
              Contactez-nous dès aujourd'hui pour plus d'informations sur nos
              programmes et nos inscriptions.
            </p>
            <a href="/contact" className="btn btn-primary btn-large">
              Nous Contacter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
