package com.edunexus.lms.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "instructor_courses")
@Data
@EqualsAndHashCode(callSuper = true)
public class InstructorLedCourse extends Course {

    @Override
    public boolean isCompleted(StudentProgress progress) {
        return progress != null && progress.getAttendancePercentage() >= 75.0 && progress.isAssignmentsCompleted();
    }
}
