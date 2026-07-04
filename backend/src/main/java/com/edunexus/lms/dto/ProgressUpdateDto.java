package com.edunexus.lms.dto;

import lombok.Data;

@Data
public class ProgressUpdateDto {
    private Double watchedPercentage;
    private Double attendancePercentage;
    private Boolean assignmentsCompleted;
    private Boolean examAttempted;
    private Double examScore;
}
