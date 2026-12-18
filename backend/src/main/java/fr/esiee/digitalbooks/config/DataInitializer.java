package fr.esiee.digitalbooks.config;

import fr.esiee.digitalbooks.catalog.Book;
import fr.esiee.digitalbooks.catalog.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

/**
 * Jeu de donnees de demonstration charge au demarrage (base H2 en memoire).
 * Les rubriques sont celles de l'appel d'offre : Poesie, Roman, Education, Culture.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final BookRepository books;

    public DataInitializer(BookRepository books) {
        this.books = books;
    }

    @Override
    public void run(String... args) {
        if (books.count() > 0) {
            return;
        }
        books.saveAll(List.of(
                new Book("Le Petit Prince", "Antoine de Saint-Exupéry", "Roman",
                        "Un conte poétique et philosophique : un aviateur rencontre un petit prince venu d'une autre planète.",
                        new BigDecimal("6.99")),
                new Book("Nuit sur le fleuve", "Amina Diallo", "Roman",
                        "Un roman court sur l'exil : une nuit, un passeur et deux voyageurs qui fuient leur pays.",
                        new BigDecimal("16.50")),
                new Book("Les Fleurs du mal", "Charles Baudelaire", "Poésie",
                        "Le recueil majeur de Baudelaire : spleen, idéal, beauté et modernité.",
                        new BigDecimal("5.90")),
                new Book("Alcools", "Guillaume Apollinaire", "Poésie",
                        "Poèmes sur la ville, l'amour et le temps qui passe, sans ponctuation.",
                        new BigDecimal("6.50")),
                new Book("Clean Code", "Robert C. Martin", "Éducation",
                        "Les bonnes pratiques pour écrire un code lisible et maintenable.",
                        new BigDecimal("29.90")),
                new Book("Gestion de projet agile", "Véronique Messager", "Éducation",
                        "Méthodes agiles et pilotage de projet, avec cas pratiques.",
                        new BigDecimal("24.00")),
                new Book("Sapiens", "Yuval Noah Harari", "Culture",
                        "Une brève histoire de l'humanité, de la préhistoire à nos jours.",
                        new BigDecimal("14.50")),
                new Book("Histoire du livre imprimé", "Jean Moreau", "Culture",
                        "De Gutenberg au livre numérique : cinq siècles d'édition en Europe.",
                        new BigDecimal("24.00"))));
    }
}
