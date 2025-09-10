-- Script de création de la base de données pour le Lycée Privé La Lumière Ambatolampy

CREATE DATABASE IF NOT EXISTS lycee_lumiere;
USE lycee_lumiere;

-- Table des messages de contact
CREATE TABLE IF NOT EXISTS messages_contact (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telephone VARCHAR(20),
    sujet VARCHAR(200),
    message TEXT NOT NULL,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    lu BOOLEAN DEFAULT FALSE
);

-- Table des actualités
CREATE TABLE IF NOT EXISTS actualites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(200) NOT NULL,
    contenu TEXT NOT NULL,
    image VARCHAR(255),
    date_publication DATE NOT NULL,
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des programmes
CREATE TABLE IF NOT EXISTS programmes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    niveau VARCHAR(50) NOT NULL,
    description TEXT,
    duree VARCHAR(50),
    actif BOOLEAN DEFAULT TRUE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des informations de l'école
CREATE TABLE IF NOT EXISTS ecole_info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(200) NOT NULL,
    adresse TEXT,
    telephone VARCHAR(20),
    email VARCHAR(100),
    description TEXT,
    mission TEXT,
    vision TEXT,
    date_mise_a_jour TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertion des données initiales
INSERT INTO ecole_info (nom, adresse, telephone, email, description, mission, vision) VALUES
('LYCÉE PRIVÉ LA LUMIÈRE AMBATOLAMPY', 'Ambatolampy, Madagascar', '+261 XX XX XX XX', 'contact@lyceelumiere.mg', 
'Établissement d\'enseignement privé offrant une éducation de qualité à Ambatolampy.',
'Former les jeunes générations avec excellence et valeurs humaines.',
'Devenir un établissement de référence dans l\'éducation à Madagascar.');

INSERT INTO programmes (nom, niveau, description, duree) VALUES
('Enseignement Général', 'Collège et Lycée', 'Formation complète en enseignement général du collège au lycée.', '6 ans'),
('Préparation aux Examens', 'BEPC et BAC', 'Préparation intensive aux examens officiels malgaches.', '1 an'),
('Cours de Soutien', 'Tous niveaux', 'Cours de soutien scolaire pour tous les niveaux.', 'Flexible');

INSERT INTO actualites (titre, contenu, image, date_publication) VALUES
('Rentrée Scolaire 2024-2025', 'Les inscriptions pour l\'année scolaire 2024-2025 sont ouvertes.', '/images/rentree.jpg', '2024-01-15'),
('Résultats Excellents aux Examens', 'Félicitations à nos élèves pour leurs excellents résultats aux examens officiels.', '/images/reussite.jpg', '2024-01-10'),
('Nouveaux Equipements', 'Le lycée s\'est doté de nouveaux équipements pédagogiques modernes.', '/images/equipements.jpg', '2024-01-05');
