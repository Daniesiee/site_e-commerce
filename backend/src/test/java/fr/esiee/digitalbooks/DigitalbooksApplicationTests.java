package fr.esiee.digitalbooks;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class DigitalbooksApplicationTests {

    @Autowired
    private MockMvc mvc;

    @Test
    void listsSeededBooks() throws Exception {
        mvc.perform(get("/api/books"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4));
    }

    @Test
    void searchReturnsMatchingBooks() throws Exception {
        mvc.perform(get("/api/search").param("q", "prince"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.sources[0].title").value("Le Petit Prince"));
    }
}
