# Job Portal Backend - Spring Boot

A comprehensive job portal backend built with Spring Boot, featuring user authentication, job management, and application tracking.

## Features

- **User Management**: Registration, login with JWT authentication
- **Role-based Access**: Job Seekers, Employers, and Admins
- **Job Management**: CRUD operations for job postings
- **Application System**: Apply for jobs and track applications
- **Company Management**: Company profiles and information
- **Search & Filters**: Advanced job search capabilities
- **API Documentation**: Swagger/OpenAPI integration

## Technology Stack

- **Framework**: Spring Boot 3.2.0
- **Database**: MySQL 8.0
- **Security**: Spring Security + JWT
- **ORM**: Spring Data JPA + Hibernate
- **Documentation**: SpringDoc OpenAPI 3
- **Build Tool**: Maven
- **Java Version**: 17

## Prerequisites

- Java 17 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

## Setup Instructions

### 1. Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE job_portal_db;
```

2. Update database credentials in `src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Run the Application

1. Clone the repository
2. Navigate to the backend directory
3. Run the application:

```bash
# Using Maven
mvn spring-boot:run

# Or using Maven wrapper
./mvnw spring-boot:run
```

The application will start on `http://localhost:8080`

### 3. API Documentation

Once the application is running, access the Swagger UI at:
- http://localhost:8080/api/swagger-ui/index.html

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/recent` - Get recent jobs
- `GET /api/jobs/{id}` - Get job by ID
- `POST /api/jobs` - Create new job (Employer/Admin)
- `PUT /api/jobs/{id}` - Update job (Employer/Admin)
- `DELETE /api/jobs/{id}` - Delete job (Employer/Admin)

### Applications
- `POST /api/applications` - Apply for job (Job Seeker)
- `GET /api/applications/my-applications` - Get user's applications
- `GET /api/applications/job/{jobId}` - Get applications for job
- `PUT /api/applications/{id}/status` - Update application status

## Sample Data

The application includes sample data with:
- 6 users (Admin, Employers, Job Seekers)
- 5 companies
- 8 job postings
- Sample applications

### Test Credentials

**Admin:**
- Email: admin@jobportal.com
- Password: password123

**Employer:**
- Email: employer1@company.com
- Password: password123

**Job Seeker:**
- Email: seeker1@email.com
- Password: password123

## Environment Variables

For production deployment, set these environment variables:

```bash
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
JWT_SECRET=your_jwt_secret_key
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

## Docker Deployment

Build and run with Docker:

```bash
# Build image
docker build -t job-portal-backend .

# Run container
docker run -p 8080:8080 \
  -e DB_USERNAME=root \
  -e DB_PASSWORD=password \
  -e JWT_SECRET=mySecretKey \
  job-portal-backend
```

## Deployment on Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `mvn clean package -DskipTests`
4. Set start command: `java -jar target/job-portal-backend-0.0.1-SNAPSHOT.jar`
5. Add environment variables in Render dashboard

## Project Structure

```
src/
├── main/
│   ├── java/com/jobportal/
│   │   ├── controller/     # REST controllers
│   │   ├── dto/           # Data Transfer Objects
│   │   ├── model/         # JPA entities
│   │   ├── repository/    # Data repositories
│   │   ├── security/      # Security configuration
│   │   └── service/       # Business logic
│   └── resources/
│       ├── application.properties
│       ├── schema.sql     # Database schema
│       └── data.sql       # Sample data
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.