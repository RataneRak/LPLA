import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  });
  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/contact-info"
        );
        setContactInfo(response.data);
      } catch (error) {
        console.error(
          "Erreur lors du chargement des informations de contact:",
          error
        );
      }
    };

    fetchContactInfo();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact",
        formData
      );
      setSuccess(true);
      setFormData({
        nom: "",
        email: "",
        telephone: "",
        sujet: "",
        message: "",
      });
    } catch (error) {
      setError("Erreur lors de l'envoi du message. Veuillez réessayer.");
      console.error("Erreur:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact">
      <div className="contact-hero">
        <div className="container">
          <h1>Contactez-Nous</h1>
          <p>Nous sommes là pour répondre à toutes vos questions</p>
        </div>
      </div>

      <div className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Formulaire de contact */}
            <div className="contact-form-section">
              <h2>Envoyez-nous un message</h2>

              {success && (
                <div className="alert alert-success">
                  ✅ Votre message a été envoyé avec succès ! Nous vous
                  répondrons bientôt.
                </div>
              )}

              {error && <div className="alert alert-error">❌ {error}</div>}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="nom">Nom complet *</label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom complet"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre.email@exemple.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telephone">Téléphone</label>
                  <input
                    type="tel"
                    id="telephone"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="+261 XX XX XX XX"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="sujet">Sujet</label>
                  <select
                    id="sujet"
                    name="sujet"
                    value={formData.sujet}
                    onChange={handleChange}
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="inscription">Inscription</option>
                    <option value="information">Demande d'information</option>
                    <option value="programme">
                      Question sur les programmes
                    </option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Votre message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-large"
                  disabled={loading}
                >
                  {loading ? "Envoi en cours..." : "Envoyer le message"}
                </button>
              </form>
            </div>

            {/* Informations de contact */}
            <div className="contact-info-section">
              <h2>Nos Coordonnées</h2>

              {contactInfo && (
                <div className="contact-info">
                  <div className="info-item">
                    <div className="info-icon">📍</div>
                    <div className="info-content">
                      <h3>Adresse</h3>
                      <p>{contactInfo.adresse}</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">📞</div>
                    <div className="info-content">
                      <h3>Téléphone</h3>
                      <p>{contactInfo.telephone}</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">✉️</div>
                    <div className="info-content">
                      <h3>Email</h3>
                      <p>{contactInfo.email}</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">🕒</div>
                    <div className="info-content">
                      <h3>Horaires d'ouverture</h3>
                      <p>{contactInfo.heuresOuverture}</p>
                      <p>{contactInfo.heuresOuvertureWeekend}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Social Media & WhatsApp */}
              <div className="social-contact">
                <h3>Contactez-nous via</h3>
                <div className="social-buttons">
                  <a
                    href="https://wa.me/261XXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn whatsapp"
                  >
                    <span className="social-icon">📱</span>
                    WhatsApp
                  </a>
                  <a
                    href="https://facebook.com/lyceelumiereambatolampy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn facebook"
                  >
                    <span className="social-icon">📘</span>
                    Facebook
                  </a>
                </div>
              </div>

              <div className="contact-map">
                <h3>Notre Localisation</h3>
                <div className="map-container">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d47.5!3d-19.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI0JzAwLjAiUyA0N8KwMzAnMDAuMCJF!5e0!3m2!1sfr!2smg!4v1234567890123!5m2!1sfr!2smg"
                    width="100%"
                    height="300"
                    style={{ border: 0, borderRadius: "10px" }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation Lycée Privé La Lumière Ambatolampy"
                  ></iframe>
                  <p className="map-info">
                    <strong>Adresse :</strong> Ambatolampy, Madagascar
                    <br />
                    <strong>Zone :</strong> Centre-ville, près de la mairie
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
