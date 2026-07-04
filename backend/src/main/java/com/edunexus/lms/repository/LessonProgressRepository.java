package com.edunexus.lms.repository;


import com.edunexus.lms.model.LessonProgress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface LessonProgressRepository 
extends JpaRepository<LessonProgress,Long>{


List<LessonProgress>
findByUserIdAndCourseId(
Long userId,
Long courseId
);


}