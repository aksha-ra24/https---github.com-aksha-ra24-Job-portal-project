package com.jobportal.controller;

import com.jobportal.dto.ApplicationRequest;
import com.jobportal.dto.ApplicationResponse;
import com.jobportal.service.ApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
@Tag(name = "Applications", description = "Job application management APIs")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping
    @PreAuthorize("hasRole('JOB_SEEKER')")
    @Operation(summary = "Apply for a job")
    public ResponseEntity<?> applyForJob(@Valid @RequestBody ApplicationRequest request, Authentication auth) {
        try {
            ApplicationResponse application = applicationService.applyForJob(request, auth.getName());
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("{\"error\": \"" + e.getMessage() + "\"}");
        }
    }

    @GetMapping("/my-applications")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    @Operation(summary = "Get applications by current job seeker")
    public ResponseEntity<List<ApplicationResponse>> getMyApplications(Authentication auth) {
        List<ApplicationResponse> applications = applicationService.getApplicationsByJobSeeker(auth.getName());
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('ADMIN')")
    @Operation(summary = "Get applications for a specific job")
    public ResponseEntity<List<ApplicationResponse>> getApplicationsForJob(@PathVariable Long jobId, Authentication auth) {
        List<ApplicationResponse> applications = applicationService.getApplicationsForJob(jobId, auth.getName());
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/employer")
    @PreAuthorize("hasRole('EMPLOYER')")
    @Operation(summary = "Get all applications for current employer's jobs")
    public ResponseEntity<List<ApplicationResponse>> getApplicationsForEmployer(Authentication auth) {
        List<ApplicationResponse> applications = applicationService.getApplicationsForEmployer(auth.getName());
        return ResponseEntity.ok(applications);
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('ADMIN')")
    @Operation(summary = "Update application status")
    public ResponseEntity<ApplicationResponse> updateApplicationStatus(
            @PathVariable Long id, 
            @RequestParam String status, 
            Authentication auth) {
        ApplicationResponse application = applicationService.updateApplicationStatus(id, status, auth.getName());
        return ResponseEntity.ok(application);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get application by ID")
    public ResponseEntity<ApplicationResponse> getApplicationById(@PathVariable Long id, Authentication auth) {
        ApplicationResponse application = applicationService.getApplicationById(id, auth.getName());
        return ResponseEntity.ok(application);
    }
}