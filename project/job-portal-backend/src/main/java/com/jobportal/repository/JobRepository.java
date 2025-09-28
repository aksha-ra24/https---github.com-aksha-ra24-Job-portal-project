package com.jobportal.repository;

import com.jobportal.model.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    
    @Query("SELECT j FROM Job j WHERE j.isActive = true ORDER BY j.createdAt DESC")
    Page<Job> findActiveJobs(Pageable pageable);
    
    @Query("SELECT j FROM Job j WHERE j.isActive = true ORDER BY j.createdAt DESC")
    List<Job> findTop10RecentJobs(Pageable pageable);
    
    List<Job> findByCompanyIdAndIsActive(Long companyId, Boolean isActive);
    
    List<Job> findByPostedByAndIsActive(Long postedBy, Boolean isActive);
    
    @Query("SELECT j FROM Job j WHERE j.isActive = true AND " +
           "(:title IS NULL OR LOWER(j.title) LIKE LOWER(CONCAT('%', :title, '%'))) AND " +
           "(:location IS NULL OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:jobType IS NULL OR j.jobType = :jobType) AND " +
           "(:experienceLevel IS NULL OR j.experienceLevel = :experienceLevel)")
    Page<Job> findJobsWithFilters(@Param("title") String title,
                                  @Param("location") String location,
                                  @Param("jobType") Job.JobType jobType,
                                  @Param("experienceLevel") Job.ExperienceLevel experienceLevel,
                                  Pageable pageable);
    
    @Query("SELECT j FROM Job j WHERE j.isActive = true AND " +
           "LOWER(j.skills) LIKE LOWER(CONCAT('%', :skill, '%'))")
    List<Job> findJobsBySkill(@Param("skill") String skill);
    
    @Query("SELECT COUNT(j) FROM Job j WHERE j.isActive = true")
    long countActiveJobs();
}