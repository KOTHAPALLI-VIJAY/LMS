package com.edunexus.lms.repository;

import com.edunexus.lms.model.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {
    List<Certificate> findByStudentName(String studentName);
}
