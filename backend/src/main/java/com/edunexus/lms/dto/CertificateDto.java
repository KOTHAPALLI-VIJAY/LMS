package com.edunexus.lms.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class CertificateDto {
    private Long id;
    private String studentName;
    private String courseName;
    private LocalDate issueDate;
    private String certificateNumber;
}
