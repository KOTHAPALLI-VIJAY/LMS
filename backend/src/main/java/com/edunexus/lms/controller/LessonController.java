package com.edunexus.lms.controller;


import com.edunexus.lms.repository.LessonRepository;
import com.edunexus.lms.service.LessonService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/lessons")
@RequiredArgsConstructor
public class LessonController {


private final LessonRepository repo;

private final LessonService service;



@GetMapping("/{courseId}/{userId}")
public Object getLessons(
@PathVariable Long courseId,
@PathVariable Long userId
){

return repo.findByCourseIdAndUserId(
courseId,userId
);

}



@PutMapping("/{lessonId}")
public void update(
@PathVariable Long lessonId
){

service.completeLesson(lessonId);

}

}