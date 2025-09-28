package com.jobportal.repository;

import com.jobportal.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    
    List<JobApplication> findByApplicantId(Long applicantId);
    
    List<JobApplication> findByJobId(Long jobId);
    
    Optional<JobApplication> findByJobIdAndApplicantId(Long jobId, Long applicantId);
    
    @Query("SELECT ja FROM JobApplication ja JOIN Job j ON ja.jobId = j.id WHERE j.postedBy = :employerId")
    List<JobApplication> findApplicationsForEmployer(Long employerId);
    
    @Query("SELECT COUNT(ja) FROM JobApplication ja WHERE ja.status = :status")
    long countByStatus(JobApplication.ApplicationStatus status);
    
    @Query("SELECT COUNT(ja) FROM JobApplication ja")
    long countAllApplications();
    
    @Query("SELECT ja FROM JobApplication ja WHERE ja.jobId IN " +
           "(SELECT j.id FROM Job j WHERE j.postedBy = :employerId)")
    List<JobApplication> findByEmployerId(Long employerId);
}