# Morpion en Ligne - Application Vue.js

Application web de Morpion (Tic-Tac-Toe) en temps réel utilisant Vue.js, Vue Router, Axios et WebSockets.

## Prérequis

- Node.js version 18 ou supérieure
- npm ou yarn


1. **Installer les dépendances**
```bash
npm install
```

2. **Lancer l'application en mode développement**
```bash
npm run dev
```

3. **Accéder à l'application**
Ouvrez votre navigateur à l'adresse : `http://localhost:5173`

## Structure du Projet
```
Morpion/
├── src/
│   ├── assets/
│   │   └── main.css          # Styles globaux
│   ├── services/
│   │   └── api.js            # Services API et WebSocket
│   ├── views/
│   │   ├── HomeView.vue      # Menu principal
│   │   ├── ProfilView.vue    # Édition du profil
│   │   ├── CreerPartieView.vue      # Création de partie
│   │   ├── RejoindrePartieView.vue  # Rejoindre une partie
│   │   └── PartieView.vue    # Jeu en cours
│   ├── router/
│   │   └── index.js          # Configuration des routes
│   ├── App.vue               # Composant principal
│   └── main.js               # Point d'entrée
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Fonctionnalités

### 1. Menu Principal
- Créer une nouvelle partie
- Rejoindre une partie existante
- Éditer son profil

### 2. Gestion du Profil
- Modifier son nom
- Modifier son email
- Configurer son API Key

### 3. Création de Partie
- Créer une nouvelle partie
- Obtenir un code de partie à partager
- Attendre qu'un adversaire rejoigne

### 4. Rejoindre une Partie
- Entrer le code d'une partie
- Rejoindre automatiquement la partie

### 5. Jeu en Temps Réel
- **Indicateur visuel du tour** : affichage clair de qui doit jouer
- **Mise à jour en temps réel** via WebSockets
- **Détection automatique de fin de partie** (victoire ou match nul)
- **Grille interactive** : cliquez sur une case pour jouer
- **Symboles** : X et O avec couleurs distinctives

### 6. Fin de Partie
- Affichage du résultat (Victoire, Défaite, Match Nul)
- Grille finale
- Retour au menu principal

## Configuration de l'API Key

Votre API Key par défaut est : **2R),-RB)bQhk**

Pour créer une nouvelle API Key :

1. Utilisez Postman ou un outil similaire
2. Effectuez une requête POST sur : `https://morpion-api.edu.netlor.fr/api/apikeys`
3. Body JSON :
```json
{
  "name": "votre-nom",
  "email": "votre-email@example.com"
}
```
4. Copiez la clé retournée
5. Mettez-la à jour dans votre profil

## API Endpoints

- **Base URL** : `https://morpion-api.edu.netlor.fr/api`
- **WebSocket** : `wss://morpion-api.edu.netlor.fr/websockets`

### Routes utilisées :
- `POST /apikeys` - Créer une API Key
- `POST /games` - Créer une partie
- `POST /games/:id/join` - Rejoindre une partie
- `GET /games/:id` - Récupérer les détails d'une partie
- `POST /games/:id/move` - Jouer un coup

## 🎨 Personnalisation

Les styles sont définis dans `src/assets/main.css`. Vous pouvez personnaliser :
- Les couleurs du thème
- Les animations
- La taille de la grille
- Les effets visuels

## 📱 Responsive

L'application est entièrement responsive et s'adapte aux écrans mobiles, tablettes et ordinateurs.


```bash
# Développement
npm run dev

# Build pour production
npm run build

# Aperçu du build
npm run preview

# Linter
npm run lint
```

## 🐛 Débogage

Les logs WebSocket et API sont affichés dans la console du navigateur (F12).

## 📝 Notes Importantes

1. **WebSockets** : La connexion WebSocket permet les mises à jour en temps réel sans recharger la page
2. **LocalStorage** : L'API Key et le profil sont stockés localement
3. **Tour de jeu** : L'API détermine aléatoirement qui commence
4. **Indicateur visuel** : L'indicateur de tour change de couleur et pulse quand c'est votre tour

## 🎓 Contexte Académique

Ce projet a été développé dans le cadre du module **"Développement Web Client Avancé"** à l'IUT Charlemagne - Université de Lorraine.

**Enseignant** : Cyril Rouyer

## 📄 Licence

Projet à usage éducatif.
