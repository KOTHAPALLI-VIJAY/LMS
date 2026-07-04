package com.edunexus.lms.service;

import com.edunexus.lms.dto.ProgressUpdateDto;
import com.edunexus.lms.model.Course;
import com.edunexus.lms.model.StudentProgress;
import com.edunexus.lms.model.User;
import com.edunexus.lms.repository.CourseRepository;
import com.edunexus.lms.repository.StudentProgressRepository;
import com.edunexus.lms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProgressService {

    private final StudentProgressRepository progressRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public StudentProgress enroll(Long userId, Long courseId) {
        if (progressRepository.findByUserIdAndCourseId(userId, courseId).isPresent()) {
            throw new RuntimeException("Already enrolled in this course");
        }

        User user = userRepository.findById(userId).orElseThrow();
        Course course = courseRepository.findById(courseId).orElseThrow();

        StudentProgress progress = new StudentProgress();
        progress.setUser(user);
        progress.setCourse(course);
        return progressRepository.save(progress);
    }

    public StudentProgress updateProgress(Long userId, Long courseId, ProgressUpdateDto update) {
        StudentProgress progress = progressRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Not enrolled in this course"));

        if (update.getWatchedPercentage() != null) progress.setWatchedPercentage(update.getWatchedPercentage());
        if (update.getAttendancePercentage() != null) progress.setAttendancePercentage(update.getAttendancePercentage());
        if (update.getAssignmentsCompleted() != null) progress.setAssignmentsCompleted(update.getAssignmentsCompleted());
        if (update.getExamAttempted() != null) progress.setExamAttempted(update.getExamAttempted());
        if (update.getExamScore() != null) progress.setExamScore(update.getExamScore());

        // Check Polymorphic completion logic
        Course course = progress.getCourse();
        if (course.isCompleted(progress)) {
            progress.setCompleted(true);
        }

        return progressRepository.save(progress);
    }
}
