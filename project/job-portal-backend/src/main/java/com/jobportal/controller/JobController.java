package com.jobportal.controller;

import com.jobportal.dto.JobRequest;
import com.jobportal.dto.JobResponse;
import com.jobportal.service.JobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/jobs")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
@Tag(name = "Jobs", description = "Job management APIs")
public class JobController {

    @Autowired
    private JobService jobService;

    @GetMapping
    @Operation(summary = "Get all jobs with pagination and filters")
    public ResponseEntity<Page<JobResponse>> getAllJobs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) String experienceLevel) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<JobResponse> jobs = jobService.getAllJobsWithFilters(title, location, jobType, experienceLevel, pageable);
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/recent")
    @Operation(summary = "Get recent jobs")
    public ResponseEntity<List<JobResponse>> getRecentJobs() {
        List<JobResponse> jobs = jobService.getRecentJobs();
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get job by ID")
    public ResponseEntity<JobResponse> getJobById(@PathVariable Long id) {
        JobResponse job = jobService.getJobById(id);
        return ResponseEntity.ok(job);
    }

    @PostMapping
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('ADMIN')")
    @Operation(summary = "Create a new job")
    public ResponseEntity<JobResponse> createJob(@Valid @RequestBody JobRequest request, Authentication auth) {
        JobResponse job = jobService.createJob(request, auth.getName());
        return ResponseEntity.ok(job);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('ADMIN')")
    @Operation(summary = "Update a job")
    public ResponseEntity<JobResponse> updateJob(@PathVariable Long id, @Valid @RequestBody JobRequest request, Authentication auth) {
        JobResponse job = jobService.updateJob(id, request, auth.getName());
        return ResponseEntity.ok(job);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('ADMIN')")
    @Operation(summary = "Delete a job")
    public ResponseEntity<?> deleteJob(@PathVariable Long id, Authentication auth) {
        jobService.deleteJob(id, auth.getName());
        return ResponseEntity.ok().body("{\"message\": \"Job deleted successfully\"}");
    }

    @GetMapping("/my-jobs")
    @PreAuthorize("hasRole('EMPLOYER')")
    @Operation(summary = "Get jobs posted by current employer")
    public ResponseEntity<List<JobResponse>> getMyJobs(Authentication auth) {
        List<JobResponse> jobs = jobService.getJobsByEmployer(auth.getName());
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/recommendations")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    @Operation(summary = "Get job recommendations for current user")
    public ResponseEntity<List<JobResponse>> getJobRecommendations(Authentication auth) {
        List<JobResponse> jobs = jobService.getJobRecommendations(auth.getName());
        return ResponseEntity.ok(jobs);
    }
}