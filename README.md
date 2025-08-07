# 🌍 Places Discovery

Une application web moderne de découverte et de partage de lieux exceptionnels à travers le monde. Construite avec **Symfony**, **React**, et **API Platform**.

![Places Discovery](https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=300&fit=crop&auto=format)

## ✨ Fonctionnalités

### 🏠 **Page d'accueil**
- **Grille de cartes** élégante avec les lieux découverts
- **Filtrage par catégorie** : Restaurant, Café, Hôtel, Attraction, etc.
- **Cartes interactives** avec effet hover et navigation
- **Images haute qualité** avec fallback automatique

### 📍 **Page de détails**
- **Informations complètes** : description, localisation, notes
- **Intégration Google Maps** avec coordonnées GPS
- **Partage social** natif ou copie de lien
- **Design responsive** et navigation fluide

### ➕ **Ajout de lieux**
- **Formulaire complet** avec validation côté client
- **10 catégories** différentes disponibles
- **Coordonnées GPS optionnelles**
- **Upload d'images** via URL

### 🎨 **Design moderne**
- **Interface responsive** mobile-first
- **Animations fluides** et micro-interactions
- **CSS modulaire** organisé par composants
- **Thème cohérent** avec variables CSS

## 🛠️ Technologies utilisées

### **Backend**
- ![Symfony](https://img.shields.io/badge/Symfony-7.0-000000?style=flat&logo=symfony)
- ![API Platform](https://img.shields.io/badge/API%20Platform-3.0-38A3A5?style=flat&logo=api-platform)
- ![PHP](https://img.shields.io/badge/PHP-8.4-777BB4?style=flat&logo=php)
- ![Doctrine](https://img.shields.io/badge/Doctrine-ORM-FC6A31?style=flat&logo=doctrine)

### **Frontend** 
- ![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
- ![Webpack](https://img.shields.io/badge/Webpack-Encore-8DD6F9?style=flat&logo=webpack)
- ![CSS3](https://img.shields.io/badge/CSS3-Modules-1572B6?style=flat&logo=css3)
- ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript)

### **Base de données**
- ![SQLite](https://img.shields.io/badge/SQLite-Development-003B57?style=flat&logo=sqlite)
- Compatible MySQL/PostgreSQL

## 🚀 Installation

### **Prérequis**
- PHP 8.2+
- Composer
- Node.js 18+
- Yarn ou npm

### **1. Cloner le projet**
```bash
git clone https://github.com/votre-username/places-discovery.git
cd places-discovery
```

### **2. Installation des dépendances**
```bash
# Backend - Symfony
composer install

# Frontend - React
yarn install
```

### **3. Configuration**
```bash
# Copier le fichier d'environnement
cp .env .env.local

# Éditer la base de données dans .env.local
echo 'DATABASE_URL="sqlite:///%kernel.project_dir%/var/data.db"' >> .env.local
```

### **4. Base de données**
```bash
# Créer la base de données
php bin/console doctrine:database:create

# Exécuter les migrations
php bin/console doctrine:migrations:migrate -n

# Charger les données de démonstration (optionnel)
php bin/console doctrine:fixtures:load -n
```

### **5. Compilation des assets**
```bash
# Development (avec hot reload)
yarn encore dev --watch

# Production
yarn encore production
```

### **6. Lancement du serveur**
```bash
# Serveur Symfony
symfony serve

# Ou avec PHP built-in
php -S localhost:8000 -t public/
```

🎉 **Accédez à l'application sur** `http://localhost:8000/app`

## 📁 Structure du projet

```
mon-projet-react/
├── 📂 assets/                    # Frontend React
│   ├── 📂 components/           # Composants React
│   │   ├── App.jsx              # App principale
│   │   ├── Home.jsx             # Page d'accueil  
│   │   ├── PlaceDetail.jsx      # Détails d'un lieu
│   │   ├── AddPlace.jsx         # Ajout de lieu
│   │   └── Login.jsx            # Connexion
│   ├── 📂 styles/               # CSS modulaire
│   │   ├── 📂 base/             # Reset, variables
│   │   ├── 📂 components/       # Composants UI
│   │   └── 📂 pages/            # Pages spécifiques
│   └── app.jsx                  # Point d'entrée React
├── 📂 src/                      # Backend Symfony
│   ├── 📂 Controller/           # Contrôleurs
│   ├── 📂 Entity/               # Entités Doctrine
│   │   └── Place.php            # Entité Place
│   ├── 📂 Repository/           # Repositories
│   └── 📂 DataFixtures/         # Données de test
├── 📂 config/                   # Configuration Symfony
├── 📂 public/                   # Assets publics
└── 📂 templates/                # Templates Twig
```

## 🔗 API Endpoints

### **Places**
- `GET /api/places` - Liste des lieux
- `GET /api/places/{id}` - Détail d'un lieu
- `POST /api/places` - Créer un lieu
- `PUT/PATCH /api/places/{id}` - Modifier un lieu
- `DELETE /api/places/{id}` - Supprimer un lieu

### **Filtres disponibles**
- `GET /api/places?category=restaurant` - Par catégorie
- `GET /api/places?city=Paris` - Par ville

### **Format de réponse**
```json
[
  {
    "id": 1,
    "name": "Café des Arts",
    "description": "Un café cosy avec une terrasse ensoleillée...",
    "city": "Paris",
    "country": "France", 
    "category": "cafe",
    "imageUrl": "https://images.unsplash.com/...",
    "rating": "4.5",
    "latitude": "48.8566",
    "longitude": "2.3522",
    "discoveredBy": "Sophie Martin",
    "createdAt": "2024-01-15T10:30:00+00:00"
  }
]
```

## 🎨 Catégories disponibles

| Icône | Catégorie | Description |
|-------|-----------|-------------|
| 🍽️ | `restaurant` | Restaurants et gastronomie |
| ☕ | `cafe` | Cafés et coffee shops |
| 🏨 | `hotel` | Hôtels et hébergements |
| 🎯 | `attraction` | Attractions touristiques |
| 🏛️ | `museum` | Musées et galeries |
| 🌳 | `park` | Parcs et jardins |
| 🏖️ | `beach` | Plages et côtes |
| 🛍️ | `shopping` | Shopping et commerces |
| 🌙 | `nightlife` | Vie nocturne |
| 🔹 | `other` | Autres lieux |

## 🧩 Fonctionnalités avancées

### **Interface utilisateur**
- **Responsive design** : Mobile, tablette, desktop
- **Loading states** : Spinners et états de chargement
- **Error handling** : Gestion d'erreurs élégante
- **Infinite scroll** : Pagination automatique (à venir)

### **Performance**
- **Images optimisées** : Lazy loading et fallback
- **Bundle splitting** : Code splitting automatique
- **CSS minifié** : Production optimisée
- **Cache API** : Réduction des requêtes

### **SEO & Accessibilité**
- **Meta tags** dynamiques
- **Alt text** sur toutes les images
- **Navigation clavier** complète
- **Contraste** WCAG AA

## 🔧 Développement

### **Scripts disponibles**
```bash
# Frontend
yarn encore dev              # Build development
yarn encore dev --watch      # Build avec hot reload
yarn encore production       # Build production

# Backend  
php bin/console cache:clear  # Vider le cache
php bin/console debug:router # Voir les routes
symfony serve                # Serveur de développement
```

### **Ajout d'une nouvelle page**
1. Créer le composant dans `assets/components/`
2. Ajouter la route dans `App.jsx`
3. Créer les styles dans `assets/styles/pages/`
4. Importer les styles dans `app.css`

### **Modification de l'entité Place**
```bash
# Après modification de src/Entity/Place.php
php bin/console make:migration
php bin/console doctrine:migrations:migrate
```

## 🧪 Tests

```bash
# Tests backend (à venir)
php bin/phpunit

# Tests frontend (à venir)  
yarn test
```

## 📦 Déploiement

### **Build de production**
```bash
# Optimiser les assets
yarn encore production

# Optimiser Symfony  
composer install --no-dev --optimize-autoloader
php bin/console cache:clear --env=prod
```

### **Variables d'environnement**
```env
# .env.prod
APP_ENV=prod
DATABASE_URL="mysql://user:pass@host:3306/db_name"
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment participer :

1. **Fork** le projet
2. **Créer** une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. **Commit** vos changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. **Push** sur la branche (`git push origin feature/nouvelle-fonctionnalite`) 
5. **Ouvrir** une Pull Request

### **Guidelines de contribution**
- Code PSR-12 pour PHP
- ESLint + Prettier pour JavaScript
- Tests pour les nouvelles fonctionnalités
- Documentation mise à jour

## 🐛 Problèmes connus

- [ ] Pagination côté client uniquement
- [ ] Upload d'images local non implémenté  
- [ ] Authentification utilisateur basique
- [ ] Mode hors ligne non supporté

## 📋 Roadmap

- [ ] **v1.1** - Authentification complète
- [ ] **v1.2** - Upload d'images local
- [ ] **v1.3** - Système de favoris
- [ ] **v1.4** - Commentaires et avis
- [ ] **v2.0** - Application mobile (React Native)

## 📄 License

Ce projet est sous licence [MIT](LICENSE). Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Votre Nom**
- GitHub: [@votre-username](https://github.com/votre-username)
- Email: votre.email@example.com

## 🙏 Remerciements

- [Unsplash](https://unsplash.com) pour les images de qualité
- [Symfony](https://symfony.com) pour le framework backend
- [React](https://react.dev) pour la bibliothèque frontend  
- [API Platform](https://api-platform.com) pour l'API REST

---

⭐ **N'oubliez pas de mettre une étoile si ce projet vous a été utile !**