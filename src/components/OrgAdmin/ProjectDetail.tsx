import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Users, 
  Calendar, 
  DollarSign, 
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Download,
  Play,
  Pause,
  Settings
} from 'lucide-react';
import GlassCard from '../GlassCard';
import { Project, Application } from '../../types';

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'settings'>('overview');

  // Mock project data - in real app, fetch by ID
  const project: Project = {
    id: projectId || '1',
    organizationId: 'org-1',
    title: 'Small Business Support Grant',
    description: 'Financial support for small businesses affected by economic challenges. This program aims to provide immediate relief to businesses struggling with operational costs, helping them maintain employment and continue serving their communities.',
    type: 'grant',
    totalAmount: 200000000,
    maxApplicants: 500,
    applicationDeadline: '2024-02-15T23:59:59Z',
    status: 'active',
    applicationFormFields: [
      { id: '1', type: 'text', label: 'Business Name', required: true, placeholder: 'Enter your business name' },
      { id: '2', type: 'email', label: 'Business Email', required: true, placeholder: 'business@example.com' },
      { id: '3', type: 'phone', label: 'Phone Number', required: true, placeholder: '+234 800 000 0000' },
      { id: '4', type: 'select', label: 'Business Sector', required: true, options: ['Retail', 'Manufacturing', 'Services', 'Technology', 'Agriculture', 'Other'] },
      { id: '5', type: 'number', label: 'Number of Employees', required: true, placeholder: '0' },
      { id: '6', type: 'textarea', label: 'Business Description', required: true, placeholder: 'Describe your business and how you plan to use the grant' },
      { id: '7', type: 'file', label: 'Business Registration', required: true },
      { id: '8', type: 'file', label: 'Financial Statements', required: true },
    ],
    createdAt: '2024-01-10T10:00:00Z',
    applications: [
      { 
        id: '1', 
        projectId: '1', 
        applicantData: {
          businessName: 'TechStart Solutions',
          businessEmail: 'info@techstart.ng',
          phoneNumber: '+234 803 123 4567',
          businessSector: 'Technology',
          employees: 15,
          description: 'Software development company focusing on fintech solutions'
        }, 
        status: 'approved', 
        submittedAt: '2024-01-15T10:00:00Z',
        reviewedAt: '2024-01-18T14:30:00Z',
        reviewNotes: 'Strong business model with clear growth potential. Approved for maximum grant amount.',
        accountDetails: {
          accountNumber: '1234567890',
          bankName: 'GT Bank',
          accountName: 'TechStart Solutions Ltd'
        }
      },
      { 
        id: '2', 
        projectId: '1', 
        applicantData: {
          businessName: 'Green Farms Co',
          businessEmail: 'contact@greenfarms.ng',
          phoneNumber: '+234 802 987 6543',
          businessSector: 'Agriculture',
          employees: 8,
          description: 'Organic farming and produce distribution'
        }, 
        status: 'under_review', 
        submittedAt: '2024-01-16T11:20:00Z'
      },
      { 
        id: '3', 
        projectId: '1', 
        applicantData: {
          businessName: 'Craft Corner',
          businessEmail: 'hello@craftcorner.ng',
          phoneNumber: '+234 801 555 1234',
          businessSector: 'Retail',
          employees: 3,
          description: 'Handmade crafts and artisanal products'
        }, 
        status: 'submitted', 
        submittedAt: '2024-01-17T09:45:00Z'
      }
    ],
  };

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400';
      case 'draft': return 'bg-slate-500/20 text-slate-400';
      case 'paused': return 'bg-yellow-500/20 text-yellow-400';
      case 'completed': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getApplicationStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'approved': return 'bg-emerald-500/20 text-emerald-400';
      case 'rejected': return 'bg-red-500/20 text-red-400';
      case 'under_review': return 'bg-yellow-500/20 text-yellow-400';
      case 'submitted': return 'bg-blue-500/20 text-blue-400';
      case 'paid': return 'bg-purple-500/20 text-purple-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getApplicationStatusIcon = (status: Application['status']) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      case 'under_review': return <Clock className="h-4 w-4" />;
      case 'submitted': return <FileText className="h-4 w-4" />;
      case 'paid': return <DollarSign className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const handleStatusChange = (newStatus: Project['status']) => {
    console.log('Changing project status to:', newStatus);
    // Implement status change logic
  };

  const handleApplicationAction = (applicationId: string, action: 'approve' | 'reject' | 'pay') => {
    console.log(`${action} application:`, applicationId);
    // Implement application action logic
  };

  const stats = [
    {
      label: 'Total Applications',
      value: project.applications?.length || 0,
      icon: Users,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      label: 'Approved',
      value: project.applications?.filter(app => app.status === 'approved').length || 0,
      icon: CheckCircle,
      color: 'from-emerald-500 to-green-500'
    },
    {
      label: 'Under Review',
      value: project.applications?.filter(app => app.status === 'under_review').length || 0,
      icon: Clock,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      label: 'Pending',
      value: project.applications?.filter(app => app.status === 'submitted').length || 0,
      icon: FileText,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/projects')}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">{project.title}</h1>
            <p className="text-slate-400">Project Details & Management</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-colors">
            <Edit className="h-4 w-4" />
            <span>Edit Project</span>
          </button>
          
          {project.status === 'draft' && (
            <button
              onClick={() => handleStatusChange('active')}
              className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors"
            >
              <Play className="h-4 w-4" />
              <span>Publish</span>
            </button>
          )}
          
          {project.status === 'active' && (
            <button
              onClick={() => handleStatusChange('paused')}
              className="flex items-center space-x-2 px-4 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 rounded-lg transition-colors"
            >
              <Pause className="h-4 w-4" />
              <span>Pause</span>
            </button>
          )}
          
          {project.status === 'paused' && (
            <button
              onClick={() => handleStatusChange('active')}
              className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors"
            >
              <Play className="h-4 w-4" />
              <span>Resume</span>
            </button>
          )}
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center space-x-4">
        <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
          {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
        </span>
        <span className="text-slate-400">•</span>
        <span className="text-slate-400 capitalize">{project.type}</span>
        <span className="text-slate-400">•</span>
        <span className="text-emerald-400 font-medium">₦{project.totalAmount.toLocaleString()}</span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <GlassCard key={index} className="p-6" hover>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
              </div>
              <div className={`h-12 w-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Tabs */}
      <GlassCard className="p-4">
        <div className="flex space-x-1">
          {[
            { key: 'overview', label: 'Overview', icon: Eye },
            { key: 'applications', label: 'Applications', icon: Users },
            { key: 'settings', label: 'Settings', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Project Information</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-400">Description</p>
                <p className="text-white">{project.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-400">Type</p>
                  <p className="text-white capitalize">{project.type}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Total Amount</p>
                  <p className="text-emerald-400 font-medium">₦{project.totalAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Max Applicants</p>
                  <p className="text-white">{project.maxApplicants}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Application Deadline</p>
                  <p className="text-white">{new Date(project.applicationDeadline).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Created</p>
                  <p className="text-white">{new Date(project.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Status</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Application Form Fields</h3>
            <div className="space-y-3">
              {project.applicationFormFields.map((field) => (
                <div key={field.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <FileText className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{field.label}</p>
                      <p className="text-slate-400 text-sm capitalize">{field.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {field.required && (
                      <span className="px-2 py-1 bg-red-500/20 text-red-400 rounded text-xs">Required</span>
                    )}
                    <span className={`px-2 py-1 rounded text-xs ${
                      field.type === 'file' ? 'bg-purple-500/20 text-purple-400' :
                      field.type === 'select' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-slate-500/20 text-slate-400'
                    }`}>
                      {field.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {activeTab === 'applications' && (
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Applications ({project.applications?.length || 0})</h3>
            <button className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors">
              <Download className="h-4 w-4" />
              <span>Export All</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {project.applications?.map((application) => (
              <div key={application.id} className="p-6 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">
                        {application.applicantData.businessName || 'Business Name'}
                      </h4>
                      <p className="text-slate-400 text-sm">
                        {application.applicantData.businessEmail || 'Email'}
                      </p>
                      <p className="text-slate-400 text-sm">
                        {application.applicantData.businessSector || 'Sector'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getApplicationStatusColor(application.status)}`}>
                      {application.status.replace('_', ' ').charAt(0).toUpperCase() + application.status.replace('_', ' ').slice(1)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-slate-400">Submitted</p>
                    <p className="text-white">{new Date(application.submittedAt).toLocaleDateString()}</p>
                  </div>
                  {application.reviewedAt && (
                    <div>
                      <p className="text-sm text-slate-400">Reviewed</p>
                      <p className="text-white">{new Date(application.reviewedAt).toLocaleDateString()}</p>
                    </div>
                  )}
                  {application.reviewNotes && (
                    <div>
                      <p className="text-sm text-slate-400">Review Notes</p>
                      <p className="text-white text-sm">{application.reviewNotes}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-1 px-3 py-2 bg-slate-600/50 hover:bg-slate-600/70 text-slate-300 rounded-lg transition-colors">
                      <Eye className="h-4 w-4" />
                      <span>View Details</span>
                    </button>
                    
                    {application.status === 'submitted' && (
                      <>
                        <button
                          onClick={() => handleApplicationAction(application.id, 'approve')}
                          className="flex items-center space-x-1 px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors"
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleApplicationAction(application.id, 'reject')}
                          className="flex items-center space-x-1 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                        >
                          <XCircle className="h-4 w-4" />
                          <span>Reject</span>
                        </button>
                      </>
                    )}
                    
                    {application.status === 'approved' && (
                      <button
                        onClick={() => handleApplicationAction(application.id, 'pay')}
                        className="flex items-center space-x-1 px-3 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors"
                      >
                        <DollarSign className="h-4 w-4" />
                        <span>Process Payment</span>
                      </button>
                    )}
                  </div>
                  
                  {application.accountDetails && (
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Bank Details</p>
                      <p className="text-white text-sm">{application.accountDetails.bankName}</p>
                      <p className="text-slate-400 text-xs">{application.accountDetails.accountNumber}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {activeTab === 'settings' && (
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Project Settings</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium text-white mb-3">Danger Zone</h4>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-red-400 font-medium">Delete Project</p>
                    <p className="text-red-400/70 text-sm">This action cannot be undone. All applications and data will be permanently deleted.</p>
                  </div>
                  <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors">
                    Delete Project
                  </button>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default ProjectDetail;

