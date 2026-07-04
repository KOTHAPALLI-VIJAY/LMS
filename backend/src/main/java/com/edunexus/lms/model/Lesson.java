package com.edunexus.lms.model;


import jakarta.persistence.*;
import lombok.Data;


@Entity
@Data
public class Lesson {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String title;


    private boolean completed = false;


    @ManyToOne
    private Course course;


    @ManyToOne
    private User user;

}