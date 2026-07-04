package com.edunexus.lms.repository;

import com.edunexus.lms.model.StudentProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface StudentProgressRepository extends JpaRepository<StudentProgress, Long> {
    Optional<StudentProgress> findByUserIdAndCourseId(Long userId, Long courseId);
    List<StudentProgress> findByUserId(Long userId);
}
