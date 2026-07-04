package com.edunexus.lms.controller;

import com.edunexus.lms.dto.CertificateDto;
import com.edunexus.lms.service.CertificateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/certificate")
@RequiredArgsConstructor
public class CertificateController {

    private final CertificateService certificateService;

    @PostMapping("/generate/{userId}/{courseId}")
    public ResponseEntity<CertificateDto> generateCertificate(@PathVariable Long userId, @PathVariable Long courseId) {
        return ResponseEntity.ok(certificateService.generateCertificate(userId, courseId));
    }

    @GetMapping("/user/{name}")
    public ResponseEntity<List<CertificateDto>> getUserCertificates(@PathVariable String name) {
        return ResponseEntity.ok(certificateService.getCertificatesForUser(name));
    }
}
