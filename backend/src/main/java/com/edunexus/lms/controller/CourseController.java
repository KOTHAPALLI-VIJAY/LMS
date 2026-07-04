package com.edunexus.lms.controller;

import com.edunexus.lms.dto.CourseDto;
import com.edunexus.lms.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @GetMapping
    public ResponseEntity<List<CourseDto>> getAllCourses(@RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(courseService.getAllCourses(userId));
    }
}
