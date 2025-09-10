import React from "react";
import "./Logo.css";

const Logo = ({ size = "medium", variant = "full", className = "" }) => {
  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "logo-small";
      case "large":
        return "logo-large";
      case "xlarge":
        return "logo-xlarge";
      default:
        return "logo-medium";
    }
  };

  return (
    <div className={`logo ${getSizeClasses()} ${className}`}>
      <svg viewBox="0 0 200 200" className="logo-svg">
        {/* Cercle de fond */}
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="#1E3A8A"
          stroke="#ffffff"
          strokeWidth="2"
        />

        {/* Flamme principale */}
        <path d="M100 30 L85 80 L100 90 L115 80 Z" fill="#FACC15" />

        {/* Flamme intérieure */}
        <path d="M100 35 L90 75 L100 85 L110 75 Z" fill="#FEF3C7" />

        {/* Base de la flamme (rouge/orangé) */}
        <path d="M100 80 L90 95 L100 100 L110 95 Z" fill="#DC2626" />

        {/* Texte "LPLA" */}
        <text
          x="100"
          y="130"
          textAnchor="middle"
          className="logo-text-main"
          fill="#ffffff"
        >
          LPLA
        </text>

        {/* Texte "ÉDUCATION" */}
        <text
          x="100"
          y="150"
          textAnchor="middle"
          className="logo-text-sub"
          fill="#FACC15"
        >
          ÉDUCATION
        </text>

        {/* Texte "EFFORTS" */}
        <text
          x="100"
          y="165"
          textAnchor="middle"
          className="logo-text-sub"
          fill="#FACC15"
        >
          EFFORTS
        </text>

        {/* Texte "SUCCÈS" */}
        <text
          x="100"
          y="180"
          textAnchor="middle"
          className="logo-text-sub"
          fill="#FACC15"
        >
          SUCCÈS
        </text>
      </svg>

      {variant === "full" && (
        <div className="logo-text">
          <h2 className="logo-title">Lycée Privé La Lumière</h2>
          <p className="logo-subtitle">Ambatolampy</p>
        </div>
      )}
    </div>
  );
};

export default Logo;
