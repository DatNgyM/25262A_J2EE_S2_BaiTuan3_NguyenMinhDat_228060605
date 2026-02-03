package com.bookmanagement.config;

import com.bookmanagement.model.Book;
import com.bookmanagement.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private BookRepository bookRepository;

    @Override
    public void run(String... args) throws Exception {
        // Kiểm tra nếu database đã có dữ liệu thì không thêm nữa
        if (bookRepository.count() == 0) {
            initializeSampleData();
        }
    }

    private void initializeSampleData() {
        List<Book> sampleBooks = Arrays.asList(
            createBook("Clean Code", "Robert C. Martin"),
            createBook("Effective Java", "Joshua Bloch"),
            createBook("Design Patterns", "Erich Gamma"),
            createBook("Spring in Action", "Craig Walls"),
            createBook("Head First Java", "Kathy Sierra"),
            createBook("Java: The Complete Reference", "Herbert Schildt"),
            createBook("Đắc Nhân Tâm", "Dale Carnegie"),
            createBook("Nhà Giả Kim", "Paulo Coelho"),
            createBook("Sapiens", "Yuval Noah Harari"),
            createBook("Tư Duy Nhanh Và Chậm", "Daniel Kahneman")
        );

        bookRepository.saveAll(sampleBooks);
        System.out.println("✅ Sample data initialized successfully! Added " + sampleBooks.size() + " books.");
    }

    private Book createBook(String title, String author) {
        Book book = new Book();
        book.setTitle(title);
        book.setAuthor(author);
        return book;
    }
}
