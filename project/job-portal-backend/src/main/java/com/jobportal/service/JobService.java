package com.jobportal.service;

import com.jobportal.dto.JobRequest;
import com.jobportal.dto.JobResponse;
import com.jobportal.model.Company;
import com.jobportal.model.Job;
import com.jobportal.model.User;
import com.jobportal.repository.CompanyRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CompanyRepository companyRepository;

    public Page<JobResponse> getAllJobsWithFilters(String title, String location, String jobType, 
                                                  String experienceLevel, Pageable pageable) {
        Job.JobType jobTypeEnum = jobType != null ? Job.JobType.valueOf(jobType) : null;
        Job.ExperienceLevel expLevelEnum = experienceLevel != null ? Job.ExperienceLevel.valueOf(experienceLevel) : null;
        
        Page<Job> jobs = jobRepository.findJobsWithFilters(title, location, jobTypeEnum, expLevelEnum, pageable);
        return jobs.map(this::convertToResponse);
    }

    public List<JobResponse> getRecentJobs() {
        Pageable pageable = PageRequest.of(0, 10);
        List<Job> jobs = jobRepository.findTop10RecentJobs(pageable);
        return jobs.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    public JobResponse getJobById(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
        return convertToResponse(job);
    }

    public JobResponse createJob(JobRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = new Job();
        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setRequirements(request.getRequirements());
        job.setLocation(request.getLocation());
        job.setJobType(Job.JobType.valueOf(request.getJobType()));
        job.setExperienceLevel(Job.ExperienceLevel.valueOf(request.getExperienceLevel()));
        job.setSalaryMin(request.getSalaryMin());
        job.setSalaryMax(request.getSalaryMax());
        job.setSkills(request.getSkills());
        job.setCompanyId(request.getCompanyId());
        job.setPostedBy(user.getId());

        Job savedJob = jobRepository.save(job);
        return convertToResponse(savedJob);
    }

    public JobResponse updateJob(Long id, JobRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getPostedBy().equals(user.getId()) && !user.getRole().equals(User.Role.ADMIN)) {
            throw new RuntimeException("You don't have permission to update this job");
        }

        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setRequirements(request.getRequirements());
        job.setLocation(request.getLocation());
        job.setJobType(Job.JobType.valueOf(request.getJobType()));
        job.setExperienceLevel(Job.ExperienceLevel.valueOf(request.getExperienceLevel()));
        job.setSalaryMin(request.getSalaryMin());
        job.setSalaryMax(request.getSalaryMax());
        job.setSkills(request.getSkills());

        Job updatedJob = jobRepository.save(job);
        return convertToResponse(updatedJob);
    }

    public void deleteJob(Long id, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getPostedBy().equals(user.getId()) && !user.getRole().equals(User.Role.ADMIN)) {
            throw new RuntimeException("You don't have permission to delete this job");
        }

        job.setIsActive(false);
        jobRepository.save(job);
    }

    public List<JobResponse> getJobsByEmployer(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Job> jobs = jobRepository.findByPostedByAndIsActive(user.getId(), true);
        return jobs.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    public List<JobResponse> getJobRecommendations(String userEmail) {
        // Simple recommendation based on user skills
        // In a real application, this would be more sophisticated
        List<Job> allJobs = jobRepository.findActiveJobs(PageRequest.of(0, 20)).getContent();
        return allJobs.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    private JobResponse convertToResponse(Job job) {
        JobResponse response = new JobResponse();
        response.setId(job.getId());
        response.setTitle(job.getTitle());
        response.setDescription(job.getDescription());
        response.setRequirements(job.getRequirements());
        response.setLocation(job.getLocation());
        response.setJobType(job.getJobType().name());
        response.setExperienceLevel(job.getExperienceLevel().name());
        response.setSalaryMin(job.getSalaryMin());
        response.setSalaryMax(job.getSalaryMax());
        response.setSkills(job.getSkills());
        response.setIsActive(job.getIsActive());
        response.setCompanyId(job.getCompanyId());
        response.setPostedBy(job.getPostedBy());
        response.setCreatedAt(job.getCreatedAt());
        response.setUpdatedAt(job.getUpdatedAt());

        // Get company details
        companyRepository.findById(job.getCompanyId()).ifPresent(company -> {
            response.setCompanyName(company.getName());
            response.setCompanyLocation(company.getLocation());
        });

        // Get poster details
        userRepository.findById(job.getPostedBy()).ifPresent(user -> {
            response.setPostedByName(user.getFirstName() + " " + user.getLastName());
        });

        return response;
    }
}