# Digital Books : plateforme e-commerce de livres numériques avec IA

Projet de TP ESIEE (module gestion de projet). La plateforme propose un catalogue de livres
numériques, des abonnements, des commandes, des rubriques, une recherche intelligente (RAG) et
un agent de suivi des commandes.

## Structure du dépôt

```
site_e-commerce/
├── backend/    API REST Spring Boot 3 (Java 21, base H2 en mémoire)
└── frontend/   Application React (Vite)
```

| Partie   | Techno                         | Port par défaut | Détails                                  |
|----------|--------------------------------|-----------------|------------------------------------------|
| Backend  | Spring Boot 3.5, JPA, H2       | 8080            | [backend/README.md](backend/README.md)   |
| Frontend | React 19, Vite 6               | 5173            | [frontend/README.md](frontend/README.md) |

## Démarrage rapide

Prérequis : **JDK 21 ou plus** et **Node.js 20 ou plus**. Maven n'est pas nécessaire (wrapper fourni).

1. Lancer l'API (terminal 1) :
   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run
   ```
2. Lancer le frontend (terminal 2) :
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
3. Ouvrir http://localhost:5173

## Avancement des fonctionnalités

- [x] Catalogue de livres (liste, détail, ajout, filtre par rubrique)
- [x] Maquette IHM complète du TP2 dans le frontend (tous les écrans, voir frontend/README.md)
- [x] Recherche simulée (`/api/search`, plein texte) en attendant le vrai RAG
- [ ] Comptes utilisateurs et authentification
- [ ] Abonnements
- [ ] Panier et commandes
- [ ] Recherche RAG réelle (embeddings + LLM)
- [ ] Agent IA de suivi des commandes
