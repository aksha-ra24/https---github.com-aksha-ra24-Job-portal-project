import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Briefcase, Users, FileText, TrendingUp, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import axios from 'axios';

interface Job {
  id: number;
  title: string;
  companyName: string;
  location: string;
  jobType: string;
  createdAt: string;
}

interface Application {
  id: number;
  jobTitle: string;
  companyName: string;
  status: string;
  appliedAt: string;
}

// Mock data for when backend is not available
const mockJobSeekerApplications: Application[] = [
  {
    id: 1,
    jobTitle: "Senior Software Engineer",
    companyName: "TechCorp Solutions",
    status: "APPLIED",
    appliedAt: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    jobTitle: "Frontend Developer",
    companyName: "InnovateLabs",
    status: "REVIEWED",
    appliedAt: "2024-01-14T15:30:00Z"
  }
];

const mockEmployerJobs: Job[] = [
  {
    id: 1,
    title: "Senior Software Engineer",
    companyName: "TechCorp Solutions",
    location: "San Francisco, CA",
    jobType: "FULL_TIME",
    createdAt: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    title: "Junior Java Developer",
    companyName: "TechCorp Solutions",
    location: "San Francisco, CA",
    jobType: "FULL_TIME",
    createdAt: "2024-01-11T11:45:00Z"
  }
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalApplications: 0,
    totalJobs: 0,
    pendingApplications: 0,
    activeJobs: 0
  });

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      if (user?.role === 'JOB_SEEKER') {
        const response = await axios.get('/applications/my-applications');
        setApplications(response.data);
        setStats(prev => ({
          ...prev,
          totalApplications: response.data.length,
          pendingApplications: response.data.filter((app: Application) => app.status === 'APPLIED').length
        }));
      } else if (user?.role === 'EMPLOYER') {
        const jobsResponse = await axios.get('/jobs/my-jobs');
        const applicationsResponse = await axios.get('/applications/employer');
        setJobs(jobsResponse.data);
        setApplications(applicationsResponse.data);
        setStats({
          totalJobs: jobsResponse.data.length,
          activeJobs: jobsResponse.data.filter((job: Job) => job.jobType).length,
          totalApplications: applicationsResponse.data.length,
          pendingApplications: applicationsResponse.data.filter((app: Application) => app.status === 'APPLIED').length
        });
      }
    } catch (error) {
      console.log('Backend not available, using mock data');
      if (user?.role === 'JOB_SEEKER') {
        setApplications(mockJobSeekerApplications);
        setStats(prev => ({
          ...prev,
          totalApplications: mockJobSeekerApplications.length,
          pendingApplications: mockJobSeekerApplications.filter(app => app.status === 'APPLIED').length
        }));
      } else if (user?.role === 'EMPLOYER') {
        setJobs(mockEmployerJobs);
        setApplications([]);
        setStats({
          totalJobs: mockEmployerJobs.length,
          activeJobs: mockEmployerJobs.length,
          totalApplications: 5,
          pendingApplications: 3
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPLIED':
        return 'bg-blue-100 text-blue-800';
      case 'REVIEWED':
        return 'bg-yellow-100 text-yellow-800';
      case 'SHORTLISTED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      case 'HIRED':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatJobType = (type: string) => {
    return type.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-lg text-gray-600 mt-2">
            {user?.role === 'JOB_SEEKER' && 'Track your job applications and discover new opportunities'}
            {user?.role === 'EMPLOYER' && 'Manage your job postings and review applications'}
            {user?.role === 'ADMIN' && 'Monitor platform activity and manage users'}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {user?.role === 'JOB_SEEKER' && (
            <>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full p-3">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Total Applications</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalApplications}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-yellow-100 rounded-full p-3">
                    <TrendingUp className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Pending</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.pendingApplications}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-3">
                    <Briefcase className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Job Matches</p>
                    <p className="text-2xl font-bold text-gray-900">12</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-purple-100 rounded-full p-3">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Profile Views</p>
                    <p className="text-2xl font-bold text-gray-900">48</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {user?.role === 'EMPLOYER' && (
            <>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full p-3">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Active Jobs</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.activeJobs}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-3">
                    <FileText className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Applications</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalApplications}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-yellow-100 rounded-full p-3">
                    <TrendingUp className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Pending Review</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.pendingApplications}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="bg-purple-100 rounded-full p-3">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Job Views</p>
                    <p className="text-2xl font-bold text-gray-900">324</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Job Seeker: Recent Applications */}
          {user?.role === 'JOB_SEEKER' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {applications.slice(0, 5).map((application) => (
                  <div key={application.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{application.jobTitle}</h3>
                        <p className="text-sm text-gray-600">{application.companyName}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Applied on {formatDate(application.appliedAt)}
                        </p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(application.status)}`}>
                        {application.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
                {applications.length === 0 && (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No applications yet</p>
                    <p className="text-sm text-gray-500">Start applying to jobs to see them here</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Employer: Posted Jobs */}
          {user?.role === 'EMPLOYER' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Your Job Postings</h2>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center">
                  <Plus className="h-4 w-4 mr-2" />
                  Post Job
                </button>
              </div>
              <div className="space-y-4">
                {jobs.slice(0, 5).map((job) => (
                  <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{job.title}</h3>
                        <p className="text-sm text-gray-600">{job.location}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Posted on {formatDate(job.createdAt)}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                          {formatJobType(job.jobType)}
                        </span>
                        <div className="flex space-x-1">
                          <button className="p-1 text-gray-400 hover:text-blue-600">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-green-600">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {jobs.length === 0 && (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No job postings yet</p>
                    <p className="text-sm text-gray-500">Create your first job posting to attract candidates</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Recent Activity / Recommendations */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              {user?.role === 'JOB_SEEKER' ? 'Recommended Jobs' : 'Recent Applications'}
            </h2>
            <div className="space-y-4">
              {user?.role === 'JOB_SEEKER' ? (
                <>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900">Frontend Developer</h3>
                    <p className="text-sm text-gray-600">InnovateLabs</p>
                    <p className="text-sm text-green-600 font-medium">95% match</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900">Full Stack Engineer</h3>
                    <p className="text-sm text-gray-600">StartupCo</p>
                    <p className="text-sm text-green-600 font-medium">88% match</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900">Alice Johnson</h3>
                    <p className="text-sm text-gray-600">Applied for Senior Software Engineer</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900">Bob Smith</h3>
                    <p className="text-sm text-gray-600">Applied for Junior Java Developer</p>
                    <p className="text-xs text-gray-500">5 hours ago</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;