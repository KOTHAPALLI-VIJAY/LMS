package com.edunexus.lms.dto;

import lombok.Data;

@Data
public class CourseDto {
    private Long id;
    private String title;
    private String description;
    private String instructor;
    private String duration;
    private String type; // e.g. "SelfPaced", "InstructorLed", "Certification"
    
    // Progress fields if user is enrolled
    private boolean enrolled;
    private double progressPercentage; // aggregated progress to show on UI
    private boolean isCompleted;
    
    // Granular progress fields
    private Double watchedPercentage;
    private Double attendancePercentage;
    private Boolean assignmentsCompleted;
    private Boolean examAttempted;
    private Double examScore;
}
