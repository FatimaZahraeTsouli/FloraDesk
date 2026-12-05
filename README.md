# FloraDesk

## 1. Description du projet

**FloraDesk** est une application web destinée à la gestion d'une pépinière. Elle permet de gérer facilement un inventaire de plantes, de suivre les quantités disponibles et de consulter les conditions météorologiques afin d'obtenir des conseils d'entretien adaptés.

L'objectif du projet est de faciliter la gestion quotidienne d'une pépinière grâce à une interface simple, intuitive et interactive.

## 2. Fonctionnalités principales

### Gestion des plantes
- Afficher la liste des plantes disponibles.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Afficher les détails : nom, nom scientifique, catégorie, exposition, arrosage, quantité et prix.

### Recherche, filtrage et tri
- Rechercher une plante par son nom.
- Rechercher une plante par son nom scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes selon différents critères.
- Afficher un message lorsqu'aucun résultat n'est trouvé.

### Gestion du stock
- Afficher la quantité disponible pour chaque plante.
- Signaler les plantes dont le stock est critique.

### Météo et conseils d'entretien
- Rechercher les conditions météorologiques d'une ville.
- Afficher la température ressentie, le vent et les précipitations.
- Fournir des conseils d'entretien selon les conditions météorologiques.

### Gestion des messages
- Afficher des messages de confirmation après les opérations.
- Afficher des messages d'erreur en cas d'échec.
- Informer l'utilisateur lorsque la liste est vide ou lorsqu'aucune plante n'est trouvée.

## 3. Technologies utilisées

- **HTML5** : structure des pages.
- **CSS3** : mise en forme.
- **Tailwind CSS** : création du design et gestion des styles.
- **JavaScript (ES6+)** : logique de l'application et interactions.
- **Fetch API** : récupération des données.
- **Open-Meteo API** : données météorologiques et recherche des villes.
- **JSON** : stockage initial des données des plantes.

## 4. Captures d'écran
- captures d'écran de page Dashboard
  
![](/assets/images/dashboard%20(4).png)
![](/assets/images/dashboard%20(3).png)
![](/assets/images/dashboard%20(5).png)
![](/assets/images/dashboard%20(2).png)

- captures d'écran de page météo

![](/assets/images/meteo%20(3).png)
![](/assets/images/meteo%20(2).png)
![](/assets/images/meteo.png)

## 5. Instructions de lancement

1. Cloner le projet :
```bash
git clone https://github.com/FatimaZahraeTsouli/FloraDesk.git
```

2. Accéder au dossier :
```bash
cd FloraDesk
```

3. Installer les dépendances :
```bash
npm install
```

4. Lancer Tailwind CSS :
```bash
npm run dev
```

5. Ouvrir `index.html` avec Live Server.
6. ouvrir `meteo.html` avec Live Server.

## 6. Structure du projet

```text
FloraDesk/
│
├── assets/
│   ├── images/
│   └── css/
│       └── style.css
│
├── src/
│   ├── calculs.js
│   ├── input.css
│   ├── main.js
│   ├── plants.js
│   ├── search.js
│   ├── validation.js
│   └── weather.js
│
├── index.html
├── meteo.html
├── plants.json
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```