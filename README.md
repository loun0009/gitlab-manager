README du projet — gitlab-manager

Ce dépôt contient une application mobile créée avec Expo (React Native + Expo Router) qui permet de consulter et gérer des projets GitLab via l'API GitLab.



Installation
------------

1. Installer les dépendances

```powershell
npm install
```



Exécution
---------

1. Lancer le serveur de développement

```powershell
npx expo start
```

2. Options d'exécution

- Ouvrir dans un émulateur Android (Android Studio)
- Ouvrir dans un simulateur iOS (Xcode) — macOS uniquement
- Ouvrir dans Expo Go sur un appareil physique

Scripts utiles (depuis la racine du projet)

- npm run start — démarre Expo (alias npx expo start)
- npm run android — lance l'app sur un appareil Android connecté ou un émulateur
- npm run ios — lance l'app sur un simulateur iOS (macOS uniquement)
- npm run web — lance la version web (React Native for Web)
- npm run lint — exécute ESLint

Configuration OAuth GitLab
-------------------------

L'application utilise OAuth (PKCE) pour s'authentifier auprès de GitLab. Avant d'utiliser l'authentification, créez une application OAuth sur votre instance GitLab :

1. Dans GitLab : Settings → Applications
2. Définissez un nom, une redirection (redirect URI) et choisissez les scopes requis (par ex. api, read_user)
3. Pour Expo en développement, utilisez un redirect URI selon expo-auth-session / expo-router (par ex. exp://... ou votre scheme configuré)

Variables et configuration locale
- Si vous avez des variables d'environnement (client id, base url GitLab), configurez-les dans un fichier local ou via le gestionnaire de secrets de votre système. Le projet actuel lit la configuration depuis le code (rechercher `expo-constants` / `expo-auth-session` usages).

Structure du projet (aperçu)
---------------------------

La structure principale du projet est :

- app/ — pages et routing (file-based routing)
- src/ — composants, hooks, providers et services
  - src/component — composants UI (Login, ProjectsList, ProjectItem, ProjectDetails, Pagination, Title...)
  - src/hook — hooks personnalisés (useProjects, useProjectDetails)
  - src/provider — providers (AuthProvider, UserProvider)
  - src/services — appels API (authentication.js, projects.jsx)
- assets/ — images, polices
- android/ios — dossiers natifs (builds Android / iOS)
- package.json — dépendances et scripts

