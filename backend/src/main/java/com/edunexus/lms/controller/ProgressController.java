package com.edunexus.lms.controller;

import com.edunexus.lms.dto.ProgressUpdateDto;
import com.edunexus.lms.model.StudentProgress;
import com.edunexus.lms.service.ProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final ProgressService progressService;

    @PostMapping("/enroll/{userId}/{courseId}")
    public ResponseEntity<StudentProgress> enroll(@PathVariable Long userId, @PathVariable Long courseId) {
        return ResponseEntity.ok(progressService.enroll(userId, courseId));
    }

    @PutMapping("/update/{userId}/{courseId}")
    public ResponseEntity<StudentProgress> updateProgress(@PathVariable Long userId, @PathVariable Long courseId, @RequestBody ProgressUpdateDto request) {
        return ResponseEntity.ok(progressService.updateProgress(userId, courseId, request));
    }
}
