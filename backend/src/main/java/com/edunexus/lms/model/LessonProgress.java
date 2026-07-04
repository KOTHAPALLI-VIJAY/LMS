package com.edunexus.lms.model;


import jakarta.persistence.*;
import lombok.Data;


@Entity
@Data
public class LessonProgress {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


private String lessonName;


private boolean completed;



@ManyToOne
private Course course;


@ManyToOne
private User user;


}