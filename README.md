# Site Vitrine - Lycée Privé La Lumière Ambatolampy

## Description
Site vitrine moderne pour le Lycée Privé La Lumière Ambatolampy, développé avec React, Node.js et MySQL.

## Technologies Utilisées

### Frontend
- **React 19** - Framework JavaScript moderne
- **Vite** - Build tool rapide
- **React Router** - Navigation entre pages
- **Axios** - Requêtes HTTP
- **CSS3** - Styles modernes avec gradients et animations

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MySQL2** - Driver MySQL
- **CORS** - Gestion des requêtes cross-origin
- **dotenv** - Gestion des variables d'environnement

## Structure du Projet

```
LPLA/
├── frontend/                 # Application React
│   ├── src/
│   │   ├── components/       # Composants réutilisables
│   │   │   ├── Navbar.jsx
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   ├── pages/           # Pages de l'application
│   │   │   ├── Home.jsx
│   │   │   ├── Home.css
│   │   │   ├── About.jsx
│   │   │   ├── About.css
│   │   │   ├── Programs.jsx
│   │   │   ├── Programs.css
│   │   │   ├── News.jsx
│   │   │   ├── News.css
│   │   │   ├── Contact.jsx
│   │   │   └── Contact.css
│   │   ├── App.jsx          # Composant principal
│   │   └── main.jsx         # Point d'entrée
│   ├── package.json
│   └── vite.config.js
├── backend/                 # API Node.js
│   ├── server.js           # Serveur principal
│   ├── database.sql        # Schéma de base de données
│   ├── package.json
│   └── config.env         # Configuration (à copier en .env)
└── README.md
```

## Installation et Configuration

### Prérequis
- Node.js 20+ (recommandé)
- MySQL 8.0+
- npm ou yarn

### 1. Installation des dépendances

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd backend
npm install
```

### 2. Configuration de la base de données

1. Créer une base de données MySQL :
```sql
CREATE DATABASE lycee_lumiere;
```

2. Exécuter le script SQL :
```bash
mysql -u root -p lycee_lumiere < backend/database.sql
```

### 3. Configuration des variables d'environnement

#### Backend
Copier le fichier de configuration :
```bash
cp backend/config.env backend/.env
```

Modifier les valeurs dans `backend/.env` selon votre configuration MySQL :
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=lycee_lumiere
PORT=5000
```

#### Frontend
Copier le fichier de configuration :
```bash
cp frontend/config.env frontend/.env
```

## Démarrage de l'application

### 1. Démarrer le backend
```bash
cd backend
npm run dev
```
Le serveur sera accessible sur http://localhost:5000

### 2. Démarrer le frontend
```bash
cd frontend
npm run dev
```
L'application sera accessible sur http://localhost:5173

## Fonctionnalités

### Pages disponibles
- **Accueil** (`/`) - Page d'accueil avec présentation de l'école
- **À Propos** (`/about`) - Histoire, mission, vision et valeurs
- **Programmes** (`/programs`) - Formations proposées
- **Actualités** (`/news`) - Dernières nouvelles et événements
- **Contact** (`/contact`) - Formulaire de contact et informations

### API Endpoints
- `GET /api/health` - Vérification de l'état du serveur
- `GET /api/ecole` - Informations sur l'école
- `GET /api/programmes` - Liste des programmes
- `GET /api/actualites` - Actualités
- `POST /api/contact` - Envoi de message de contact
- `GET /api/contact-info` - Informations de contact

## Personnalisation

### Modification des données
Les données sont actuellement codées en dur dans le serveur. Pour les rendre dynamiques :

1. Modifier les routes dans `backend/server.js`
2. Utiliser les tables MySQL créées par `database.sql`
3. Implémenter les requêtes SQL appropriées

### Modification du design
- Les styles CSS sont organisés par page
- Utilisation de CSS Grid et Flexbox pour la mise en page
- Couleurs principales : #1e3c72 (bleu), #ffd700 (doré)

## Déploiement

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```
Uploader le dossier `dist` généré.

### Backend (Heroku/Railway)
1. Configurer les variables d'environnement
2. Déployer le code
3. Configurer la base de données MySQL

## Support

Pour toute question ou problème :
- Email : contact@lyceelumiere.mg
- Téléphone : +261 XX XX XX XX

## Licence

© 2024 Lycée Privé La Lumière Ambatolampy. Tous droits réservés.
