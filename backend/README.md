# Backend : API Spring Boot

API REST de Digital Books. Spring Boot 3.5, Java 21, Spring Data JPA et base **H2 en mémoire**
(les données sont recréées à chaque démarrage).

## Lancer

```powershell
.\mvnw.cmd spring-boot:run
```

Sous macOS/Linux : `./mvnw spring-boot:run`. L'API écoute sur http://localhost:8080.

## Tester

```powershell
.\mvnw.cmd test
```

## Endpoints

| Méthode | URL                          | Description                                  |
|---------|------------------------------|----------------------------------------------|
| GET     | `/api/books`                 | Liste des livres (`?category=Informatique`)  |
| GET     | `/api/books/{id}`            | Détail d'un livre                            |
| POST    | `/api/books`                 | Ajouter un livre (JSON)                      |
| GET     | `/api/search?q=...`          | Recherche simulée (RAG à venir)              |
| GET     | `/actuator/health`           | État de l'application                        |

Console H2 : http://localhost:8080/h2-console
(JDBC URL `jdbc:h2:mem:digitalbooks`, utilisateur `sa`, mot de passe vide).

## Organisation du code

```
src/main/java/fr/esiee/digitalbooks/
├── catalog/   entité Book, repository, contrôleur /api/books
├── search/    recherche (simulée pour l'instant, futur RAG)
└── config/    CORS pour le frontend, données de démonstration
```

Chaque nouveau domaine (abonnements, commandes, agent…) aura son propre package.
L'origine autorisée pour le CORS se règle dans `application.properties` (`app.cors.allowed-origins`).
