const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'lycee_lumiere'
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à MySQL:', err);
  } else {
    console.log('Connecté à MySQL');
  }
});

// Routes
app.get('/api/health', (req, res) => {
  res.json({ message: 'Serveur du Lycée Privé La Lumière Ambatolampy - OK' });
});

// Route pour récupérer les informations de l'école
app.get('/api/ecole', (req, res) => {
  const ecoleInfo = {
    nom: 'LYCÉE PRIVÉ LA LUMIÈRE AMBATOLAMPY',
    adresse: 'Ambatolampy, Madagascar',
    telephone: '+261 XX XX XX XX',
    email: 'contact@lyceelumiere.mg',
    description: 'Établissement d\'enseignement privé offrant une éducation de qualité à Ambatolampy.',
    mission: 'Former les jeunes générations avec excellence et valeurs humaines.',
    vision: 'Devenir un établissement de référence dans l\'éducation à Madagascar.'
  };
  res.json(ecoleInfo);
});

// Route pour récupérer les programmes/formations
app.get('/api/programmes', (req, res) => {
  const programmes = [
    {
      id: 1,
      nom: 'Enseignement Général',
      niveau: 'Collège et Lycée',
      description: 'Formation complète en enseignement général du collège au lycée.',
      duree: '6 ans'
    },
    {
      id: 2,
      nom: 'Préparation aux Examens',
      niveau: 'BEPC et BAC',
      description: 'Préparation intensive aux examens officiels malgaches.',
      duree: '1 an'
    },
    {
      id: 3,
      nom: 'Cours de Soutien',
      niveau: 'Tous niveaux',
      description: 'Cours de soutien scolaire pour tous les niveaux.',
      duree: 'Flexible'
    }
  ];
  res.json(programmes);
});

// Route pour récupérer les actualités
app.get('/api/actualites', (req, res) => {
  const actualites = [
    {
      id: 1,
      titre: 'Rentrée Scolaire 2024-2025',
      contenu: 'Les inscriptions pour l\'année scolaire 2024-2025 sont ouvertes.',
      date: '2024-01-15',
      image: '/images/rentree.jpg'
    },
    {
      id: 2,
      titre: 'Résultats Excellents aux Examens',
      contenu: 'Félicitations à nos élèves pour leurs excellents résultats aux examens officiels.',
      date: '2024-01-10',
      image: '/images/reussite.jpg'
    },
    {
      id: 3,
      titre: 'Nouveaux Equipements',
      contenu: 'Le lycée s\'est doté de nouveaux équipements pédagogiques modernes.',
      date: '2024-01-05',
      image: '/images/equipements.jpg'
    }
  ];
  res.json(actualites);
});

// Route pour envoyer un message de contact
app.post('/api/contact', (req, res) => {
  const { nom, email, telephone, sujet, message } = req.body;
  
  if (!nom || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: 'Nom, email et message sont requis' 
    });
  }

  // Ici on pourrait sauvegarder en base de données
  const contactData = {
    nom,
    email,
    telephone: telephone || '',
    sujet: sujet || 'Demande d\'information',
    message,
    date: new Date().toISOString()
  };

  console.log('Nouveau message de contact:', contactData);
  
  res.json({ 
    success: true, 
    message: 'Votre message a été envoyé avec succès. Nous vous répondrons bientôt.' 
  });
});

// Route pour récupérer les informations de contact
app.get('/api/contact-info', (req, res) => {
  const contactInfo = {
    adresse: 'Ambatolampy, Madagascar',
    telephone: '+261 XX XX XX XX',
    email: 'contact@lyceelumiere.mg',
    heuresOuverture: 'Lundi - Vendredi: 8h00 - 17h00',
    heuresOuvertureWeekend: 'Samedi: 8h00 - 12h00'
  };
  res.json(contactInfo);
});

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Erreur interne du serveur' 
  });
});

// Route 404
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route non trouvée' 
  });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`API disponible sur http://localhost:${PORT}/api`);
});
