package com.edunexus.lms.controller;


import com.edunexus.lms.model.LessonProgress;
import com.edunexus.lms.repository.LessonProgressRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/lesson-progress")
public class LessonProgressController {


private final LessonProgressRepository repo;



@GetMapping("/{userId}/{courseId}")
public List<LessonProgress> get(
@PathVariable Long userId,
@PathVariable Long courseId
){

return repo.findByUserIdAndCourseId(
userId,
courseId
);

}




@PostMapping
public List<LessonProgress> save(
@RequestBody List<LessonProgress> data
){


return repo.saveAll(data);


}



}
