import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Filter, Briefcase, Clock, DollarSign } from 'lucide-react';
import axios from 'axios';

interface Job {
  id: number;
  title: string;
  description: string;
  companyName: string;
  location: string;
  jobType: string;
  experienceLevel: string;
  salaryMin?: number;
  salaryMax?: number;
  skills: string;
  createdAt: string;
}

// Mock data for when backend is not available
const mockJobs: Job[] = [
  {
    id: 1,
    title: "Senior Software Engineer",
    description: "We are looking for a Senior Software Engineer to join our dynamic team. You will be responsible for designing, developing, and maintaining scalable web applications using modern technologies.",
    companyName: "TechCorp Solutions",
    location: "San Francisco, CA",
    jobType: "FULL_TIME",
    experienceLevel: "SENIOR",
    salaryMin: 120000,
    salaryMax: 180000,
    skills: "Java,Spring Boot,React,MySQL,AWS",
    createdAt: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    title: "Frontend Developer",
    description: "Join our frontend team to create amazing user experiences. You will work with React, TypeScript, and modern CSS frameworks to build responsive web applications.",
    companyName: "InnovateLabs",
    location: "Austin, TX",
    jobType: "FULL_TIME",
    experienceLevel: "MID",
    salaryMin: 80000,
    salaryMax: 120000,
    skills: "React,TypeScript,HTML5,CSS3,JavaScript",
    createdAt: "2024-01-14T15:30:00Z"
  },
  {
    id: 3,
    title: "Data Scientist",
    description: "Analyze complex datasets to derive actionable insights for business decisions. Work with machine learning algorithms and statistical models.",
    companyName: "DataDriven Inc",
    location: "New York, NY",
    jobType: "FULL_TIME",
    experienceLevel: "SENIOR",
    salaryMin: 130000,
    salaryMax: 200000,
    skills: "Python,R,SQL,Machine Learning,Statistics",
    createdAt: "2024-01-13T09:15:00Z"
  },
  {
    id: 4,
    title: "DevOps Engineer",
    description: "Manage cloud infrastructure and CI/CD pipelines. Ensure high availability and scalability of our applications.",
    companyName: "CloudFirst Technologies",
    location: "Seattle, WA",
    jobType: "FULL_TIME",
    experienceLevel: "MID",
    salaryMin: 100000,
    salaryMax: 150000,
    skills: "AWS,Docker,Kubernetes,Jenkins,Linux",
    createdAt: "2024-01-12T14:20:00Z"
  },
  {
    id: 5,
    title: "Junior Java Developer",
    description: "Entry-level position for recent graduates. Learn and grow with our experienced development team while working on real-world projects.",
    companyName: "TechCorp Solutions",
    location: "San Francisco, CA",
    jobType: "FULL_TIME",
    experienceLevel: "ENTRY",
    salaryMin: 70000,
    salaryMax: 90000,
    skills: "Java,Spring Framework,MySQL,Git",
    createdAt: "2024-01-11T11:45:00Z"
  },
  {
    id: 6,
    title: "Machine Learning Engineer",
    description: "Design and implement ML models for production systems. Work with large datasets and cutting-edge AI technologies.",
    companyName: "AI Innovations",
    location: "Boston, MA",
    jobType: "FULL_TIME",
    experienceLevel: "SENIOR",
    salaryMin: 140000,
    salaryMax: 220000,
    skills: "Python,TensorFlow,PyTorch,AWS,Machine Learning",
    createdAt: "2024-01-10T16:30:00Z"
  }
];

const Jobs: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: searchParams.get('location') || '',
    jobType: '',
    experienceLevel: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('title', filters.search);
      if (filters.location) params.append('location', filters.location);
      if (filters.jobType) params.append('jobType', filters.jobType);
      if (filters.experienceLevel) params.append('experienceLevel', filters.experienceLevel);

      const response = await axios.get(`/jobs?${params.toString()}`);
      setJobs(response.data.content || response.data);
    } catch (error) {
      console.log('Backend not available, using mock data');
      // Filter mock data based on search criteria
      let filteredJobs = mockJobs;
      
      if (filters.search) {
        filteredJobs = filteredJobs.filter(job => 
          job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          job.companyName.toLowerCase().includes(filters.search.toLowerCase())
        );
      }
      
      if (filters.location) {
        filteredJobs = filteredJobs.filter(job => 
          job.location.toLowerCase().includes(filters.location.toLowerCase())
        );
      }
      
      if (filters.jobType) {
        filteredJobs = filteredJobs.filter(job => job.jobType === filters.jobType);
      }
      
      if (filters.experienceLevel) {
        filteredJobs = filteredJobs.filter(job => job.experienceLevel === filters.experienceLevel);
      }
      
      setJobs(filteredJobs);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return 'Salary not specified';
    if (min && max) return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    if (min) return `From $${min.toLocaleString()}`;
    return `Up to $${max?.toLocaleString()}`;
  };

  const formatJobType = (type: string) => {
    return type.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatExperienceLevel = (level: string) => {
    return level.charAt(0).toUpperCase() + level.slice(1).toLowerCase();
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Your Perfect Job</h1>
          <p className="text-lg text-gray-600">Discover opportunities that match your skills and interests</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                <select
                  value={filters.jobType}
                  onChange={(e) => handleFilterChange('jobType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Types</option>
                  <option value="FULL_TIME">Full Time</option>
                  <option value="PART_TIME">Part Time</option>
                  <option value="CONTRACT">Contract</option>
                  <option value="INTERNSHIP">Internship</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                <select
                  value={filters.experienceLevel}
                  onChange={(e) => handleFilterChange('experienceLevel', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Levels</option>
                  <option value="ENTRY">Entry Level</option>
                  <option value="MID">Mid Level</option>
                  <option value="SENIOR">Senior Level</option>
                  <option value="EXECUTIVE">Executive</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Job Listings */}
          <div className="flex-1">
            {loading ? (
              <div className="space-y-6">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
                    <div className="h-20 bg-gray-200 rounded mb-4"></div>
                    <div className="flex gap-2">
                      <div className="h-6 bg-gray-200 rounded w-20"></div>
                      <div className="h-6 bg-gray-200 rounded w-24"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <p className="text-gray-600">
                    {jobs.length} job{jobs.length !== 1 ? 's' : ''} found
                  </p>
                </div>

                {jobs.map((job) => (
                  <div key={job.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                        <p className="text-lg text-blue-600 font-medium mb-2">{job.companyName}</p>
                        
                        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-1" />
                            {formatJobType(job.jobType)}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {getTimeAgo(job.createdAt)}
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4 line-clamp-3">{job.description}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {job.skills.split(',').slice(0, 5).map((skill, index) => (
                            <span
                              key={index}
                              className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-0.5 rounded"
                            >
                              {skill.trim()}
                            </span>
                          ))}
                          {job.skills.split(',').length > 5 && (
                            <span className="text-gray-500 text-xs">
                              +{job.skills.split(',').length - 5} more
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                              {formatExperienceLevel(job.experienceLevel)}
                            </span>
                            <div className="flex items-center text-green-600 font-medium">
                              <DollarSign className="h-4 w-4 mr-1" />
                              {formatSalary(job.salaryMin, job.salaryMax)}
                            </div>
                          </div>
                          <Link
                            to={`/jobs/${job.id}`}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {jobs.length === 0 && (
                  <div className="text-center py-12">
                    <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                    <p className="text-gray-600">Try adjusting your search criteria or filters</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Search Tips</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-medium mr-3 mt-0.5">1</span>
                  Use specific keywords related to your desired role
                </li>
                <li className="flex items-start">
                  <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-medium mr-3 mt-0.5">2</span>
                  Filter by location to find opportunities near you
                </li>
                <li className="flex items-start">
                  <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-medium mr-3 mt-0.5">3</span>
                  Set up job alerts to get notified of new postings
                </li>
                <li className="flex items-start">
                  <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-medium mr-3 mt-0.5">4</span>
                  Tailor your application to each job posting
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;