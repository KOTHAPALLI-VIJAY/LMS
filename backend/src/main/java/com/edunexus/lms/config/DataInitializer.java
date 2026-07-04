package com.edunexus.lms.config;

import com.edunexus.lms.model.CertificationCourse;
import com.edunexus.lms.model.InstructorLedCourse;
import com.edunexus.lms.model.SelfPacedCourse;
import com.edunexus.lms.repository.CourseRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;


@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {


    private final CourseRepository courseRepository;


    @Override
    public void run(String... args) throws Exception {


        if(courseRepository.count() == 0) {


            SelfPacedCourse c1 = new SelfPacedCourse();

            c1.setTitle("Java Basics");
            c1.setDescription("Learn Java from scratch. Great for beginners.");
            c1.setInstructor("John Doe");
            c1.setDuration("10 hours");

            courseRepository.save(c1);



            InstructorLedCourse c2 = new InstructorLedCourse();

            c2.setTitle("Advanced Spring Boot");
            c2.setDescription("Deep dive into Spring architecture and microservices.");
            c2.setInstructor("Jane Smith");
            c2.setDuration("4 weeks");

            courseRepository.save(c2);



            CertificationCourse c3 = new CertificationCourse();

            c3.setTitle("AWS Cloud Practitioner");
            c3.setDescription("Prepare for AWS Certification with practice exams.");
            c3.setInstructor("Amazon");
            c3.setDuration("20 hours");

            courseRepository.save(c3);



            SelfPacedCourse c4 = new SelfPacedCourse();

            c4.setTitle("React Frontend Mastery");
            c4.setDescription("Master React, hooks, and modern frontend development.");
            c4.setInstructor("Sarah Lee");
            c4.setDuration("15 hours");

            courseRepository.save(c4);



            InstructorLedCourse c5 = new InstructorLedCourse();

            c5.setTitle("System Design Bootcamp");
            c5.setDescription("Learn how to design scalable backend architectures.");
            c5.setInstructor("Alex Chen");
            c5.setDuration("8 weeks");

            courseRepository.save(c5);



            CertificationCourse c6 = new CertificationCourse();

            c6.setTitle("Google Cloud Architect");
            c6.setDescription("Professional certification path for Google Cloud.");
            c6.setInstructor("Google");
            c6.setDuration("40 hours");

            courseRepository.save(c6);

        }

    }
}