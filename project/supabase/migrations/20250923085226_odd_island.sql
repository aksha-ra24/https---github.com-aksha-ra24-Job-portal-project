-- Sample data for Job Portal

-- Insert sample users (passwords are encoded for 'password123')
INSERT INTO users (email, password, first_name, last_name, phone, role) VALUES
('admin@jobportal.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Admin', 'User', '+1234567890', 'ADMIN'),
('employer1@company.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'John', 'Employer', '+1234567891', 'EMPLOYER'),
('employer2@techcorp.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Sarah', 'Manager', '+1234567892', 'EMPLOYER'),
('seeker1@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Alice', 'Johnson', '+1234567893', 'JOB_SEEKER'),
('seeker2@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Bob', 'Smith', '+1234567894', 'JOB_SEEKER'),
('seeker3@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Carol', 'Davis', '+1234567895', 'JOB_SEEKER');

-- Insert sample companies
INSERT INTO companies (name, description, website, location, industry, company_size, created_by) VALUES
('TechCorp Solutions', 'Leading technology solutions provider specializing in cloud computing and AI.', 'https://techcorp.com', 'San Francisco, CA', 'Technology', '1000-5000', 2),
('InnovateLabs', 'Innovative startup focused on mobile app development and user experience.', 'https://innovatelabs.com', 'Austin, TX', 'Technology', '50-200', 2),
('DataDriven Inc', 'Data analytics and business intelligence company serving Fortune 500 clients.', 'https://datadriven.com', 'New York, NY', 'Analytics', '200-1000', 3),
('CloudFirst Technologies', 'Cloud infrastructure and DevOps solutions for modern enterprises.', 'https://cloudfirst.com', 'Seattle, WA', 'Cloud Services', '100-500', 2),
('AI Innovations', 'Artificial Intelligence and Machine Learning research and development.', 'https://aiinnovations.com', 'Boston, MA', 'AI/ML', '50-200', 3);

-- Insert sample jobs
INSERT INTO jobs (title, description, requirements, location, job_type, experience_level, salary_min, salary_max, skills, company_id, posted_by) VALUES
('Senior Software Engineer', 'We are looking for a Senior Software Engineer to join our dynamic team. You will be responsible for designing, developing, and maintaining scalable web applications using modern technologies.', 'Bachelor''s degree in Computer Science or related field. 5+ years of experience in software development. Proficiency in Java, Spring Boot, React, and database technologies.', 'San Francisco, CA', 'FULL_TIME', 'SENIOR', 120000.00, 180000.00, 'Java,Spring Boot,React,MySQL,AWS', 1, 2),
('Frontend Developer', 'Join our frontend team to create amazing user experiences. You will work with React, TypeScript, and modern CSS frameworks to build responsive web applications.', '3+ years of frontend development experience. Strong knowledge of React, TypeScript, HTML5, CSS3. Experience with responsive design and cross-browser compatibility.', 'Austin, TX', 'FULL_TIME', 'MID', 80000.00, 120000.00, 'React,TypeScript,HTML5,CSS3,JavaScript', 2, 2),
('Data Scientist', 'Analyze complex datasets to derive actionable insights for business decisions. Work with machine learning algorithms and statistical models.', 'Master''s degree in Data Science, Statistics, or related field. 4+ years of experience with Python, R, SQL. Experience with machine learning frameworks.', 'New York, NY', 'FULL_TIME', 'SENIOR', 130000.00, 200000.00, 'Python,R,SQL,Machine Learning,Statistics', 3, 3),
('DevOps Engineer', 'Manage cloud infrastructure and CI/CD pipelines. Ensure high availability and scalability of our applications.', 'Bachelor''s degree in Engineering or related field. 3+ years of DevOps experience. Proficiency in AWS, Docker, Kubernetes, Jenkins.', 'Seattle, WA', 'FULL_TIME', 'MID', 100000.00, 150000.00, 'AWS,Docker,Kubernetes,Jenkins,Linux', 4, 2),
('Junior Java Developer', 'Entry-level position for recent graduates. Learn and grow with our experienced development team while working on real-world projects.', 'Bachelor''s degree in Computer Science. 0-2 years of experience. Basic knowledge of Java, Spring Framework, and databases.', 'San Francisco, CA', 'FULL_TIME', 'ENTRY', 70000.00, 90000.00, 'Java,Spring Framework,MySQL,Git', 1, 2),
('Machine Learning Engineer', 'Design and implement ML models for production systems. Work with large datasets and cutting-edge AI technologies.', 'Master''s degree in Computer Science or AI. 3+ years of ML experience. Proficiency in Python, TensorFlow, PyTorch, and cloud platforms.', 'Boston, MA', 'FULL_TIME', 'SENIOR', 140000.00, 220000.00, 'Python,TensorFlow,PyTorch,AWS,Machine Learning', 5, 3),
('Full Stack Developer Intern', 'Summer internship program for students. Work on real projects while learning from experienced developers.', 'Currently pursuing Computer Science degree. Basic knowledge of web technologies. Eager to learn and grow.', 'Austin, TX', 'INTERNSHIP', 'ENTRY', 25.00, 35.00, 'JavaScript,HTML,CSS,React,Node.js', 2, 2),
('Product Manager', 'Lead product development initiatives and work closely with engineering teams to deliver innovative solutions.', 'MBA or equivalent experience. 5+ years of product management experience. Strong analytical and communication skills.', 'San Francisco, CA', 'FULL_TIME', 'SENIOR', 150000.00, 250000.00, 'Product Management,Analytics,Strategy,Communication', 1, 2);

-- Insert sample user profiles
INSERT INTO user_profiles (user_id, bio, skills, experience_years, education, linkedin_url, github_url) VALUES
(4, 'Passionate software developer with 3 years of experience in full-stack development. Love working with modern technologies and solving complex problems.', 'JavaScript,React,Node.js,Python,SQL', 3, 'Bachelor of Science in Computer Science', 'https://linkedin.com/in/alicejohnson', 'https://github.com/alicejohnson'),
(5, 'Experienced backend developer specializing in Java and Spring Boot. Strong background in system design and database optimization.', 'Java,Spring Boot,MySQL,AWS,Docker', 5, 'Master of Science in Software Engineering', 'https://linkedin.com/in/bobsmith', 'https://github.com/bobsmith'),
(6, 'Frontend developer with a keen eye for design and user experience. Experienced in creating responsive and accessible web applications.', 'React,TypeScript,CSS3,Figma,JavaScript', 2, 'Bachelor of Arts in Web Design', 'https://linkedin.com/in/caroldavis', 'https://github.com/caroldavis');

-- Insert sample job applications
INSERT INTO job_applications (job_id, applicant_id, cover_letter, status) VALUES
(1, 4, 'I am very interested in the Senior Software Engineer position. My experience with React and backend technologies makes me a great fit for this role.', 'APPLIED'),
(1, 5, 'With my 5 years of Java and Spring Boot experience, I believe I can contribute significantly to your team.', 'REVIEWED'),
(2, 4, 'As a frontend developer, I am excited about the opportunity to work with React and TypeScript at InnovateLabs.', 'SHORTLISTED'),
(2, 6, 'My passion for frontend development and user experience design aligns perfectly with this role.', 'APPLIED'),
(3, 5, 'Although my background is in backend development, I have been expanding my skills in data science and would love to transition into this field.', 'APPLIED'),
(4, 5, 'My experience with AWS and containerization technologies makes me well-suited for this DevOps Engineer position.', 'REVIEWED'),
(5, 4, 'I am interested in mentoring junior developers while continuing to grow my own skills.', 'APPLIED'),
(7, 4, 'I would love to contribute to your internship program and learn from experienced developers.', 'HIRED');