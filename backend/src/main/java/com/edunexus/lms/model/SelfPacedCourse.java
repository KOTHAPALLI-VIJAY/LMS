package com.edunexus.lms.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "self_paced_courses")
@Data
@EqualsAndHashCode(callSuper = true)
public class SelfPacedCourse extends Course {

    @Override
    public boolean isCompleted(StudentProgress progress) {
        return progress != null && progress.getWatchedPercentage() >= 90.0;
    }
}
