package com.jobportal.service;

import com.jobportal.dto.ApplicationRequest;
import com.jobportal.dto.ApplicationResponse;
import com.jobportal.model.Job;
import com.jobportal.model.JobApplication;
import com.jobportal.model.User;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.repository.CompanyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    @Autowired
    private JobApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CompanyRepository companyRepository;

    public ApplicationResponse applyForJob(ApplicationRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getIsActive()) {
            throw new RuntimeException("Job is no longer active");
        }

        // Check if user already applied
        if (applicationRepository.findByJobIdAndApplicantId(request.getJobId(), user.getId()).isPresent()) {
            throw new RuntimeException("You have already applied for this job");
        }

        JobApplication application = new JobApplication();
        application.setJobId(request.getJobId());
        application.setApplicantId(user.getId());
        application.setCoverLetter(request.getCoverLetter());
        application.setResumeUrl(request.getResumeUrl());

        JobApplication savedApplication = applicationRepository.save(application);
        return convertToResponse(savedApplication);
    }

    public List<ApplicationResponse> getApplicationsByJobSeeker(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<JobApplication> applications = applicationRepository.findByApplicantId(user.getId());
        return applications.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    public List<ApplicationResponse> getApplicationsForJob(Long jobId, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getPostedBy().equals(user.getId()) && !user.getRole().equals(User.Role.ADMIN)) {
            throw new RuntimeException("You don't have permission to view these applications");
        }

        List<JobApplication> applications = applicationRepository.findByJobId(jobId);
        return applications.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    public List<ApplicationResponse> getApplicationsForEmployer(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<JobApplication> applications = applicationRepository.findByEmployerId(user.getId());
        return applications.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    public ApplicationResponse updateApplicationStatus(Long id, String status, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        JobApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        Job job = jobRepository.findById(application.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getPostedBy().equals(user.getId()) && !user.getRole().equals(User.Role.ADMIN)) {
            throw new RuntimeException("You don't have permission to update this application");
        }

        application.setStatus(JobApplication.ApplicationStatus.valueOf(status));
        JobApplication updatedApplication = applicationRepository.save(application);
        return convertToResponse(updatedApplication);
    }

    public ApplicationResponse getApplicationById(Long id, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        JobApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        // Check if user has permission to view this application
        if (!application.getApplicantId().equals(user.getId()) && !user.getRole().equals(User.Role.ADMIN)) {
            Job job = jobRepository.findById(application.getJobId())
                    .orElseThrow(() -> new RuntimeException("Job not found"));
            if (!job.getPostedBy().equals(user.getId())) {
                throw new RuntimeException("You don't have permission to view this application");
            }
        }

        return convertToResponse(application);
    }

    private ApplicationResponse convertToResponse(JobApplication application) {
        ApplicationResponse response = new ApplicationResponse();
        response.setId(application.getId());
        response.setJobId(application.getJobId());
        response.setApplicantId(application.getApplicantId());
        response.setCoverLetter(application.getCoverLetter());
        response.setResumeUrl(application.getResumeUrl());
        response.setStatus(application.getStatus().name());
        response.setAppliedAt(application.getAppliedAt());
        response.setUpdatedAt(application.getUpdatedAt());

        // Get job details
        jobRepository.findById(application.getJobId()).ifPresent(job -> {
            response.setJobTitle(job.getTitle());
            // Get company name
            companyRepository.findById(job.getCompanyId()).ifPresent(company -> {
                response.setCompanyName(company.getName());
            });
        });

        // Get applicant details
        userRepository.findById(application.getApplicantId()).ifPresent(user -> {
            response.setApplicantName(user.getFirstName() + " " + user.getLastName());
            response.setApplicantEmail(user.getEmail());
        });

        return response;
    }
}