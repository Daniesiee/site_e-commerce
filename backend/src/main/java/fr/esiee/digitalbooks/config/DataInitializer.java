package fr.esiee.digitalbooks.config;

import fr.esiee.digitalbooks.catalog.Book;
import fr.esiee.digitalbooks.catalog.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

/** Jeu de donnees de demonstration charge au demarrage (base H2 en memoire). */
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
                new Book("Clean Code", "Robert C. Martin", "Informatique",
                        "Les bonnes pratiques pour ecrire un code lisible et maintenable.", new BigDecimal("29.90")),
                new Book("Le Petit Prince", "Antoine de Saint-Exupery", "Litterature",
                        "Un conte poetique et philosophique.", new BigDecimal("6.99")),
                new Book("Sapiens", "Yuval Noah Harari", "Histoire",
                        "Une breve histoire de l'humanite.", new BigDecimal("14.50")),
                new Book("Gestion de projet agile", "Veronique Messager", "Management",
                        "Methodes agiles et pilotage de projet.", new BigDecimal("24.00"))));
    }
}
