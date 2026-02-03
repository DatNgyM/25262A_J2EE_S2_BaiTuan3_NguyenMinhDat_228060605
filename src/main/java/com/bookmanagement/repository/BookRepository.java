package com.bookmanagement.repository;

import com.bookmanagement.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    // Tìm sách theo tên (không phân biệt hoa thường)
    List<Book> findByTitleContainingIgnoreCase(String title);

    // Tìm sách theo tác giả (không phân biệt hoa thường)
    List<Book> findByAuthorContainingIgnoreCase(String author);

    // Tìm kiếm sách theo nhiều tiêu chí
    @Query("SELECT b FROM Book b WHERE " +
           "LOWER(b.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(b.author) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Book> searchBooks(@Param("keyword") String keyword);
}
