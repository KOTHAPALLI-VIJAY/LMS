package com.edunexus.lms.service;


import com.edunexus.lms.repository.LessonRepository;
import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class LessonService {


private final LessonRepository repo;


public void completeLesson(Long id){

    var lesson =
    repo.findById(id).get();


    lesson.setCompleted(
        !lesson.isCompleted()
    );


    repo.save(lesson);

}

}