package com.edunexus.lms.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "certification_courses")
@Data
@EqualsAndHashCode(callSuper = true)
public class CertificationCourse extends Course {

    @Override
    public boolean isCompleted(StudentProgress progress) {
        return progress != null && progress.isExamAttempted() && progress.getExamScore() >= 70.0;
    }
}
