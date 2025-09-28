package com.jobportal.repository;

import com.jobportal.model.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    
    List<Company> findByCreatedBy(Long createdBy);
    
    List<Company> findByIndustry(String industry);
    
    @Query("SELECT c FROM Company c WHERE LOWER(c.name) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<Company> findByNameContainingIgnoreCase(String name);
    
    @Query("SELECT c FROM Company c WHERE LOWER(c.location) LIKE LOWER(CONCAT('%', :location, '%'))")
    List<Company> findByLocationContainingIgnoreCase(String location);
    
    @Query("SELECT COUNT(c) FROM Company c")
    long countAllCompanies();
}