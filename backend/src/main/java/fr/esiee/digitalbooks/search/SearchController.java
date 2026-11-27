package fr.esiee.digitalbooks.search;

import fr.esiee.digitalbooks.catalog.Book;
import fr.esiee.digitalbooks.catalog.BookRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Recherche "RAG" simulee : pour l'instant une recherche plein texte sur le catalogue.
 * A remplacer plus tard par une vraie recherche semantique (embeddings + LLM).
 */
@RestController
@RequestMapping("/api/search")
public class SearchController {

    private final BookRepository books;

    public SearchController(BookRepository books) {
        this.books = books;
    }

    public record SearchResponse(String query, String answer, List<Book> sources) {
    }

    @GetMapping
    public SearchResponse search(@RequestParam("q") String query) {
        List<Book> results = books
                .findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
                        query, query, query);
        String answer = results.isEmpty()
                ? "Aucun livre ne correspond a votre recherche."
                : results.size() + " livre(s) correspondent a \"" + query + "\" (reponse simulee, RAG a venir).";
        return new SearchResponse(query, answer, results);
    }
}
