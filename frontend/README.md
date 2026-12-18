# Frontend : application React

Interface de Digital Books, construite avec React 19 et Vite 6.

## Lancer

```powershell
npm install
npm run dev
```

L'application est servie sur http://localhost:5173. En développement, Vite redirige les appels
`/api/*` vers le backend sur http://localhost:8080 (voir `vite.config.js`) : il faut donc que
l'API tourne en même temps.

## Autres commandes

| Commande          | Rôle                                   |
|-------------------|----------------------------------------|
| `npm run build`   | Build de production dans `dist/`       |
| `npm run preview` | Sert le build localement               |
| `npm run lint`    | Vérification ESLint                    |

Pour viser une autre URL d'API (par exemple en production), définir `VITE_API_URL`
dans un fichier `.env`.

## Organisation du code

```
src/
├── api.js          appels à l'API (catalogue, fiche, ajout de livre, recherche)
├── demo.js         données de démonstration (commandes, abonnements) en attendant leur API
├── App.jsx         navigation par ancre (#catalogue, #livre/3...) et état global (panier, session)
├── App.css         styles
├── components/     Header, BookCard
└── pages/          un écran par cas d'utilisation du dossier d'analyse (TP2)
```

## Écrans (maquette IHM du TP2)

| Ancre | Écran | Cas d'utilisation | Données |
|---|---|---|---|
| `#accueil` | Présentation et nouveautés | UC1, UC3 | API `/api/books` |
| `#catalogue/Roman` | Catalogue par rubrique | UC2 | API `/api/books?category=` |
| `#livre/2` | Fiche d'un livre | UC4 | API `/api/books/{id}` |
| `#recherche` | Recherche par titre, auteur, catégorie | UC5 | API `/api/books` (filtre côté client) |
| `#assistant` | Assistant de recherche IA | UC6 | API `/api/search` (RAG simulé) |
| `#connexion` | Connexion, création de compte | UC7, UC8 | simulé |
| `#abonnement` | Abonnement professionnel | UC9 | simulé |
| `#panier` | Panier, remise de 10 %, paiement | UC10 à UC12 | panier en mémoire |
| `#commandes` | Suivi des commandes | UC13 | `demo.js` |
| `#admin` | Livres, rubriques, nouveautés, commandes, abonnements | UC14 à UC20 | API `POST /api/books` + `demo.js` |

Pour ouvrir l'administration : `#connexion` puis « Connexion administrateur (démo) », ou directement `#admin`.
