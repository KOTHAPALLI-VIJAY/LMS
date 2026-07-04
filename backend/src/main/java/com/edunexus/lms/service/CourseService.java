package com.edunexus.lms.service;

import com.edunexus.lms.dto.CourseDto;
import com.edunexus.lms.model.*;
import com.edunexus.lms.repository.CourseRepository;
import com.edunexus.lms.repository.StudentProgressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;
    private final StudentProgressRepository progressRepository;

    public List<CourseDto> getAllCourses(Long userId) {
        return courseRepository.findAll().stream().map(course -> {
            CourseDto dto = new CourseDto();
            dto.setId(course.getId());
            dto.setTitle(course.getTitle());
            dto.setDescription(course.getDescription());
            dto.setInstructor(course.getInstructor());
            dto.setDuration(course.getDuration());
            
            if (course instanceof SelfPacedCourse) dto.setType("SelfPaced");
            else if (course instanceof InstructorLedCourse) dto.setType("InstructorLed");
            else if (course instanceof CertificationCourse) dto.setType("Certification");

            if (userId != null) {
                progressRepository.findByUserIdAndCourseId(userId, course.getId()).ifPresent(progress -> {
                    dto.setEnrolled(true);
                    dto.setCompleted(progress.isCompleted());
                    
                    dto.setWatchedPercentage(progress.getWatchedPercentage());
                    dto.setAttendancePercentage(progress.getAttendancePercentage());
                    dto.setAssignmentsCompleted(progress.isAssignmentsCompleted());
                    dto.setExamAttempted(progress.isExamAttempted());
                    dto.setExamScore(progress.getExamScore());
                    
                    if (course instanceof SelfPacedCourse) {
                        dto.setProgressPercentage(progress.getWatchedPercentage());
                    } else if (course instanceof InstructorLedCourse) {
                        dto.setProgressPercentage(progress.getAttendancePercentage());
                    } else if (course instanceof CertificationCourse) {
                        dto.setProgressPercentage(progress.getExamScore());
                    }
                });
            }
            return dto;
        }).collect(Collectors.toList());
    }
}
