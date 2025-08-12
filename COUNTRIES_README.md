# 🌍 Liste des Pays au Nord de l'Équateur

Ce projet contient une base de données complète de tous les pays situés dans l'hémisphère nord, avec une interface web interactive pour les explorer.

## 📊 Contenu

### Base de Données
- **Total : 150+ pays** au nord de l'équateur
- **Informations incluses :**
  - Nom du pays (en français)
  - Code ISO du pays
  - Coordonnées géographiques (latitude/longitude)
  - Région géographique
  - Sous-région

### Régions Couvertes
- **Europe** : 39 pays
- **Asie** : 49 pays  
- **Afrique** : 54 pays
- **Amériques** : 23 pays
- **Océanie** : 12 pays

## 🚀 Fonctionnalités

### Interface Web Interactive
- **Recherche** : Par nom de pays ou code ISO
- **Filtrage** : Par région géographique
- **Tri** : Par nom, région ou latitude
- **Statistiques** : Comptage par région
- **Design responsive** : Compatible mobile et desktop

### Fonctions Utilitaires
- `getCountriesByRegion()` : Filtrer par région
- `getCountriesBySubregion()` : Filtrer par sous-région
- `getTotalCountriesCount()` : Nombre total de pays
- `getRegionStatistics()` : Statistiques par région

## 🛠️ Technologies Utilisées

- **TypeScript** : Typage statique
- **React** : Interface utilisateur
- **Tailwind CSS** : Styling moderne
- **Vite** : Build tool rapide

## 📁 Structure des Fichiers

```
src/
├── data/
│   └── countriesNorthOfEquator.ts    # Base de données des pays
├── components/
│   └── CountriesList.tsx             # Composant principal
└── App.tsx                           # Route /countries
```

## 🎯 Utilisation

### Accès à l'Interface
Naviguez vers `/countries` dans votre application pour accéder à la liste interactive.

### Import des Données
```typescript
import { 
  countriesNorthOfEquator, 
  Country,
  getCountriesByRegion,
  getTotalCountriesCount 
} from './data/countriesNorthOfEquator';
```

### Exemple d'Utilisation
```typescript
// Obtenir tous les pays d'Europe
const europeanCountries = getCountriesByRegion('Europe');

// Compter le total
const total = getTotalCountriesCount();

// Filtrer par latitude positive (nord de l'équateur)
const northernCountries = countriesNorthOfEquator.filter(
  country => country.latitude > 0
);
```

## 🌐 Cas Particuliers

### Pays à Cheval sur l'Équateur
Certains pays comme l'**Indonésie** ou le **Kenya** ont des territoires qui s'étendent de part et d'autre de l'équateur. Dans ce cas, ils sont inclus car leur centre géographique principal se trouve au nord.

### Micro-États
Tous les micro-États et territoires dépendants sont inclus s'ils répondent aux critères géographiques.

## 🔍 Critères d'Inclusion

Un pays est considéré "au nord de l'équateur" si :
1. **Latitude > 0°** (hémisphère nord)
2. **Reconnu internationalement** comme État souverain
3. **Centre géographique** principal au nord de l'équateur

## 📈 Évolutions Futures

- [ ] Ajout de cartes interactives
- [ ] Informations démographiques
- [ ] Données économiques
- [ ] Export en différents formats
- [ ] API REST pour les données

## 🤝 Contribution

Ce projet est ouvert aux contributions pour :
- Ajouter de nouveaux pays manquants
- Corriger les coordonnées géographiques
- Améliorer l'interface utilisateur
- Ajouter de nouvelles fonctionnalités

---

*Dernière mise à jour : Décembre 2024*
*Données géographiques basées sur les standards internationaux*