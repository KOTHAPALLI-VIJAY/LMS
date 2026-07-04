package com.edunexus.lms.dto;

import lombok.Data;

@Data
public class AuthRequest {
    private String email;
    private String password;
}
