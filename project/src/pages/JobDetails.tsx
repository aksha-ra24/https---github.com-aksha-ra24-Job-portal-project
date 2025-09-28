import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Briefcase, Clock, DollarSign, Building, Users, Calendar, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

interface Job {
  id: number;
  title: string;
  description: string;
  requirements: string;
  companyName: string;
  companyLocation: string;
  location: string;
  jobType: string;
  experienceLevel: string;
  salaryMin?: number;
  salaryMax?: number;
  skills: string;
  createdAt: string;
  postedByName: string;
}

// Mock data for when backend is not available
const mockJob: Job = {
  id: 1,
  title: "Senior Software Engineer",
  description: "We are looking for a Senior Software Engineer to join our dynamic team. You will be responsible for designing, developing, and maintaining scalable web applications using modern technologies. This role offers the opportunity to work on cutting-edge projects and collaborate with a talented team of engineers.\n\nAs a Senior Software Engineer, you will:\n• Lead the development of complex software solutions\n• Mentor junior developers and provide technical guidance\n• Participate in architectural decisions and code reviews\n• Work closely with product managers and designers\n• Ensure code quality and best practices are maintained",
  requirements: "• Bachelor's degree in Computer Science or related field\n• 5+ years of experience in software development\n• Proficiency in Java, Spring Boot, and React\n• Strong knowledge of database technologies (MySQL, PostgreSQL)\n• Experience with cloud platforms (AWS, Azure, or GCP)\n• Excellent problem-solving and communication skills\n• Experience with Agile development methodologies\n• Knowledge of microservices architecture is a plus",
  companyName: "TechCorp Solutions",
  companyLocation: "San Francisco, CA",
  location: "San Francisco, CA",
  jobType: "FULL_TIME",
  experienceLevel: "SENIOR",
  salaryMin: 120000,
  salaryMax: 180000,
  skills: "Java,Spring Boot,React,MySQL,AWS",
  createdAt: "2024-01-15T10:00:00Z",
  postedByName: "John Employer"
};

const JobDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await axios.get(`/jobs/${id}`);
      setJob(response.data);
    } catch (error) {
      console.log('Backend not available, using mock data');
      setJob(mockJob);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'JOB_SEEKER') {
      alert('Only job seekers can apply for jobs');
      return;
    }

    setApplying(true);
    try {
      await axios.post('/applications', {
        jobId: parseInt(id!),
        coverLetter
      });
      setApplied(true);
      setShowApplicationForm(false);
      alert('Application submitted successfully!');
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to submit application. Please try again.');
    } finally {
      setApplying(false);
    }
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-6"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Job Not Found</h1>
          <p className="text-gray-600 mb-8">The job you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/jobs')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Browse All Jobs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Jobs
        </button>

        {/* Job Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{job.title}</h1>
              <div className="flex items-center mb-4">
                <Building className="h-6 w-6 text-blue-600 mr-2" />
                <span className="text-xl text-blue-600 font-medium">{job.companyName}</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Briefcase className="h-5 w-5 mr-2" />
                  <span>{formatJobType(job.jobType)}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-2" />
                  <span>{formatExperienceLevel(job.experienceLevel)}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span>{getTimeAgo(job.createdAt)}</span>
                </div>
              </div>

              <div className="flex items-center mb-6">
                <DollarSign className="h-6 w-6 text-green-600 mr-2" />
                <span className="text-xl font-semibold text-green-600">
                  {formatSalary(job.salaryMin, job.salaryMax)}
                </span>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.split(',').map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
                    >
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <div className="lg:ml-8 mt-6 lg:mt-0">
              {user?.role === 'JOB_SEEKER' && !applied && (
                <button
                  onClick={() => setShowApplicationForm(true)}
                  className="w-full lg:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Apply Now
                </button>
              )}
              {applied && (
                <div className="bg-green-100 text-green-800 px-6 py-3 rounded-lg font-medium">
                  Application Submitted
                </div>
              )}
              {!user && (
                <button
                  onClick={() => navigate('/login')}
                  className="w-full lg:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Login to Apply
                </button>
              )}
              {user?.role !== 'JOB_SEEKER' && user && (
                <div className="bg-gray-100 text-gray-600 px-6 py-3 rounded-lg font-medium">
                  Only job seekers can apply
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Application Form Modal */}
        {showApplicationForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Apply for {job.title}</h2>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cover Letter
                  </label>
                  <textarea
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={handleApply}
                    disabled={applying}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-medium transition-colors"
                  >
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <button
                    onClick={() => setShowApplicationForm(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Job Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Description */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
              <div className="prose max-w-none">
                {job.description.split('\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Requirements */}
            {job.requirements && (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                <div className="prose max-w-none">
                  {job.requirements.split('\n').map((requirement, index) => (
                    <p key={index} className="text-gray-700 mb-2 leading-relaxed">
                      {requirement}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-500">Company</span>
                  <p className="text-gray-900">{job.companyName}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Location</span>
                  <p className="text-gray-900">{job.companyLocation}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Posted by</span>
                  <p className="text-gray-900">{job.postedByName}</p>
                </div>
              </div>
            </div>

            {/* Job Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Summary</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-500">Job Type</span>
                  <p className="text-gray-900">{formatJobType(job.jobType)}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Experience Level</span>
                  <p className="text-gray-900">{formatExperienceLevel(job.experienceLevel)}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Salary Range</span>
                  <p className="text-gray-900">{formatSalary(job.salaryMin, job.salaryMax)}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Posted</span>
                  <p className="text-gray-900">{getTimeAgo(job.createdAt)}</p>
                </div>
              </div>
            </div>

            {/* Application Tips */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Application Tips</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Tailor your cover letter to this specific role</li>
                <li>• Highlight relevant experience and skills</li>
                <li>• Research the company beforehand</li>
                <li>• Be specific about your achievements</li>
                <li>• Proofread your application carefully</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;