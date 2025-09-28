# Job Portal - Full Stack Application

A comprehensive job portal application built with Java Spring Boot backend and React TypeScript frontend, featuring user authentication, job management, and application tracking.

## 🚀 Features

### Backend (Java Spring Boot)
- **User Management**: Registration, login with JWT authentication
- **Role-based Access Control**: Job Seekers, Employers, and Admins
- **Job Management**: CRUD operations for job postings
- **Application System**: Apply for jobs and track applications
- **Company Management**: Company profiles and information
- **Search & Filters**: Advanced job search capabilities
- **API Documentation**: Swagger/OpenAPI integration
- **Email Notifications**: Spring Mail integration
- **Security**: Spring Security with JWT tokens

### Frontend (React TypeScript)
- **Modern UI**: Clean, responsive design with TailwindCSS
- **Authentication**: Login/Register with role-based routing
- **Job Browsing**: Advanced search and filtering
- **Dashboard**: Role-specific dashboards for all user types
- **Admin Panel**: Comprehensive admin interface with analytics
- **Real-time Updates**: Dynamic data fetching and updates
- **Mobile Responsive**: Optimized for all device sizes

## 🛠 Technology Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Database**: MySQL 8.0
- **Security**: Spring Security + JWT
- **ORM**: Spring Data JPA + Hibernate
- **Documentation**: SpringDoc OpenAPI 3
- **Build Tool**: Maven
- **Java Version**: 17

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📋 Prerequisites

### For Backend
- Java 17 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

### For Frontend
- Node.js 16 or higher
- npm or yarn

## 🚀 Getting Started

### 1. Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE job_portal_db;
```

2. Update database credentials in `job-portal-backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd job-portal-backend
```

2. Install dependencies and run:
```bash
# Using Maven
mvn spring-boot:run

# Or using Maven wrapper
./mvnw spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

1. Navigate to the frontend directory (root of this project):
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📚 API Documentation

Once the backend is running, access the Swagger UI at:
- http://localhost:8080/api/swagger-ui/index.html

## 🔑 Test Credentials

The application includes sample data with these test accounts:

**Admin:**
- Email: admin@jobportal.com
- Password: password123

**Employer:**
- Email: employer1@company.com
- Password: password123

**Job Seeker:**
- Email: seeker1@email.com
- Password: password123

## 📱 Key Features Walkthrough

### For Job Seekers
1. **Browse Jobs**: Search and filter job listings
2. **Apply for Jobs**: Submit applications with cover letters
3. **Track Applications**: Monitor application status
4. **Dashboard**: View applied jobs and recommendations

### For Employers
1. **Post Jobs**: Create detailed job listings
2. **Manage Applications**: Review and update application status
3. **Company Profile**: Manage company information
4. **Dashboard**: Track job performance and applicants

### For Admins
1. **User Management**: View and manage all users
2. **Job Oversight**: Monitor and manage job postings
3. **Analytics**: Platform statistics and insights
4. **System Control**: Activate/deactivate users and jobs

## 🌐 API Endpoints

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

## 🚀 Deployment

### Backend Deployment (Render/Heroku)

1. **Using Docker:**
```bash
# Build Docker image
docker build -t job-portal-backend .

# Run container
docker run -p 8080:8080 \
  -e DB_USERNAME=your_db_username \
  -e DB_PASSWORD=your_db_password \
  -e JWT_SECRET=your_jwt_secret \
  job-portal-backend
```

2. **Environment Variables for Production:**
```bash
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
JWT_SECRET=your_jwt_secret_key
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

### Frontend Deployment (Vercel/Netlify)

1. **Build the project:**
```bash
npm run build
```

2. **Environment Variables:**
```bash
REACT_APP_API_URL=https://your-backend-url.com/api
```

3. **Deploy to Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

## 📁 Project Structure

```
job-portal/
├── job-portal-backend/          # Spring Boot backend
│   ├── src/main/java/com/jobportal/
│   │   ├── controller/          # REST controllers
│   │   ├── dto/                # Data Transfer Objects
│   │   ├── model/              # JPA entities
│   │   ├── repository/         # Data repositories
│   │   ├── security/           # Security configuration
│   │   └── service/            # Business logic
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   ├── schema.sql          # Database schema
│   │   └── data.sql            # Sample data
│   ├── Dockerfile
│   └── pom.xml
├── src/                        # React frontend
│   ├── components/             # Reusable components
│   ├── contexts/              # React contexts
│   ├── pages/                 # Page components
│   └── App.tsx
├── package.json
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [API Documentation](http://localhost:8080/api/swagger-ui/index.html)
2. Review the sample data in `data.sql`
3. Ensure all environment variables are properly set
4. Verify database connection and credentials

## 🎯 Future Enhancements

- [ ] Real-time notifications
- [ ] Advanced job recommendation algorithm
- [ ] Video interview integration
- [ ] Resume parsing and matching
- [ ] Social media integration
- [ ] Mobile app development
- [ ] Advanced analytics and reporting