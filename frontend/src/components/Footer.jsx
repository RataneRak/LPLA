import React from "react";
import Logo from "./Logo";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <Logo size="medium" variant="full" />
          <p>Excellence en éducation depuis des années</p>
        </div>

        <div className="footer-section">
          <h4>Liens Rapides</h4>
          <ul>
            <li>
              <a href="/">Accueil</a>
            </li>
            <li>
              <a href="/about">À Propos</a>
            </li>
            <li>
              <a href="/programs">Programmes</a>
            </li>
            <li>
              <a href="/news">Actualités</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>📍 Ambatolampy, Madagascar</p>
          <p>📞 +261 XX XX XX XX</p>
          <p>✉️ contact@lyceelumiere.mg</p>
        </div>

        <div className="footer-section">
          <h4>Horaires</h4>
          <p>Lundi - Vendredi: 8h00 - 17h00</p>
          <p>Samedi: 8h00 - 12h00</p>
          <p>Dimanche: Fermé</p>
        </div>

        <div className="footer-section">
          <h4>Réseaux Sociaux</h4>
          <div className="social-links">
            <a
              href="https://facebook.com/lyceelumiereambatolampy"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link facebook"
            >
              📘 Facebook
            </a>
            <a
              href="https://wa.me/261XXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link whatsapp"
            >
              📱 WhatsApp
            </a>
            <a
              href="mailto:contact@lyceelumiere.mg"
              className="social-link email"
            >
              ✉️ Email
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2024 Lycée Privé La Lumière Ambatolampy. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
