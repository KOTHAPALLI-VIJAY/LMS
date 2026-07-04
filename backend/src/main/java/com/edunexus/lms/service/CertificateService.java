package com.edunexus.lms.service;

import com.edunexus.lms.dto.CertificateDto;
import com.edunexus.lms.exception.IncompleteCourseException;
import com.edunexus.lms.model.Certificate;
import com.edunexus.lms.model.Course;
import com.edunexus.lms.model.StudentProgress;
import com.edunexus.lms.repository.CertificateRepository;
import com.edunexus.lms.repository.StudentProgressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CertificateService {

    private final CertificateRepository certificateRepository;
    private final StudentProgressRepository progressRepository;

    public CertificateDto generateCertificate(Long userId, Long courseId) {
        StudentProgress progress = progressRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Not enrolled in this course"));

        Course course = progress.getCourse();

        // Polymorphism check
        if (!course.isCompleted(progress)) {
            throw new IncompleteCourseException("Course requirements are not completed");
        }

        Certificate cert = new Certificate();
        cert.setStudentName(progress.getUser().getName());
        cert.setCourseName(course.getTitle());
        cert.setIssueDate(LocalDate.now());
        cert.setCertificateNumber(UUID.randomUUID().toString());

        Certificate saved = certificateRepository.save(cert);
        
        CertificateDto dto = new CertificateDto();
        dto.setId(saved.getCertificateId());
        dto.setStudentName(saved.getStudentName());
        dto.setCourseName(saved.getCourseName());
        dto.setIssueDate(saved.getIssueDate());
        dto.setCertificateNumber(saved.getCertificateNumber());
        return dto;
    }

    public List<CertificateDto> getCertificatesForUser(String name) {
        return certificateRepository.findByStudentName(name).stream().map(c -> {
            CertificateDto dto = new CertificateDto();
            dto.setId(c.getCertificateId());
            dto.setStudentName(c.getStudentName());
            dto.setCourseName(c.getCourseName());
            dto.setIssueDate(c.getIssueDate());
            dto.setCertificateNumber(c.getCertificateNumber());
            return dto;
        }).collect(Collectors.toList());
    }
}
