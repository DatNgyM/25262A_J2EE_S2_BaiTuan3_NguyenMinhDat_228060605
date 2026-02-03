package com.bookmanagement.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "books")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Tên sách không được để trống")
    @Size(min = 1, max = 200, message = "Tên sách phải từ 1 đến 200 ký tự")
    @Column(nullable = false, length = 200)
    private String title;

    @NotBlank(message = "Tác giả không được để trống")
    @Size(min = 1, max = 100, message = "Tên tác giả phải từ 1 đến 100 ký tự")
    @Column(nullable = false, length = 100)
    private String author;
}
