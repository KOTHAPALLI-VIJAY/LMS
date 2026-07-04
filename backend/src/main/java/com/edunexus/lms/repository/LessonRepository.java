package com.edunexus.lms.repository;


import com.edunexus.lms.model.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface LessonRepository 
extends JpaRepository<Lesson,Long> {


    List<Lesson> findByCourseIdAndUserId(
        Long courseId,
        Long userId
    );

}