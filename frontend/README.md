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
├── api.js    appels à l'API (catalogue, recherche)
├── App.jsx   page principale : recherche + catalogue
└── App.css   styles
```
