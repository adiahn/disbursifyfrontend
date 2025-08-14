import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, FolderOpen, Users, Calendar, DollarSign, Play, Pause, Edit, Trash2 } from 'lucide-react';
import GlassCard from '../GlassCard';
import { Project } from '../../types';

const Projects: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'active' | 'paused' | 'completed'>('all');
  const navigate = useNavigate();

  const mockProjects: Project[] = [
    {
      id: '1',
      organizationId: 'org-1',
      title: 'Small Business Support Grant',
      description: 'Financial support for small businesses affected by economic challenges',
      type: 'grant',
      totalAmount: 200000000,
      maxApplicants: 500,
      applicationDeadline: '2024-02-15T23:59:59Z',
      status: 'active',
      applicationFormFields: [],
      createdAt: '2024-01-10T10:00:00Z',
      applications: [
        { id: '1', projectId: '1', applicantData: {}, status: 'submitted', submittedAt: '2024-01-15T10:00:00Z' },
        { id: '2', projectId: '1', applicantData: {}, status: 'approved', submittedAt: '2024-01-14T10:00:00Z' },
      ],
    },
    {
      id: '2',
      organizationId: 'org-1',
      title: 'Youth Employment Scheme',
      description: 'Loan program to support youth entrepreneurship initiatives',
      type: 'loan',
      totalAmount: 150000000,
      maxApplicants: 300,
      applicationDeadline: '2024-02-20T23:59:59Z',
      status: 'active',
      applicationFormFields: [],
      createdAt: '2024-01-08T14:30:00Z',
      applications: [
        { id: '3', projectId: '2', applicantData: {}, status: 'under_review', submittedAt: '2024-01-16T10:00:00Z' },
      ],
    },
    {
      id: '3',
      organizationId: 'org-1',
      title: 'COVID Relief Package',
      description: 'Emergency palliative support for affected households',
      type: 'palliative',
      totalAmount: 100000000,
      maxApplicants: 1000,
      applicationDeadline: '2024-01-31T23:59:59Z',
      status: 'completed',
      applicationFormFields: [],
      createdAt: '2024-01-05T09:00:00Z',
      applications: [],
    },
    {
      id: '4',
      organizationId: 'org-1',
      title: 'Agricultural Development Fund',
      description: 'Support for farmers and agricultural cooperatives',
      type: 'grant',
      totalAmount: 300000000,
      maxApplicants: 200,
      applicationDeadline: '2024-03-01T23:59:59Z',
      status: 'draft',
      applicationFormFields: [],
      createdAt: '2024-01-18T16:00:00Z',
      applications: [],
    },
  ];

  const filteredProjects = mockProjects.filter(project => 
    filterStatus === 'all' || project.status === filterStatus
  );

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'draft':
        return 'bg-slate-500/20 text-slate-400';
      case 'paused':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'completed':
        return 'bg-blue-500/20 text-blue-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getTypeColor = (type: Project['type']) => {
    switch (type) {
      case 'grant':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'loan':
        return 'bg-blue-500/20 text-blue-400';
      case 'palliative':
        return 'bg-purple-500/20 text-purple-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const handleStatusChange = (projectId: string, newStatus: Project['status']) => {
    console.log('Changing project status:', projectId, newStatus);
    // Implement status change logic
  };

  const handleDeleteProject = (projectId: string) => {
    console.log('Deleting project:', projectId);
    // Implement delete logic
  };

  const handleProjectClick = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-slate-400">Manage your grant, loan, and palliative programs</p>
        </div>
        <Link
          to="/projects/create"
          className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium"
        >
          <Plus className="h-5 w-5" />
          <span>New Project</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <GlassCard className="p-4">
        <div className="flex space-x-1">
          {[
            { key: 'all', label: 'All Projects' },
            { key: 'active', label: 'Active' },
            { key: 'draft', label: 'Draft' },
            { key: 'paused', label: 'Paused' },
            { key: 'completed', label: 'Completed' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterStatus(tab.key as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === tab.key
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <GlassCard 
            key={project.id} 
            className="p-6 cursor-pointer group" 
            hover
            onClick={() => handleProjectClick(project.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <FolderOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{project.description}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(project.type)}`}>
                  {project.type.charAt(0).toUpperCase() + project.type.slice(1)}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-emerald-400" />
                <div>
                  <p className="text-xs text-slate-400">Total Amount</p>
                  <p className="text-white font-medium">₦{project.totalAmount.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-blue-400" />
                <div>
                  <p className="text-xs text-slate-400">Applications</p>
                  <p className="text-white font-medium">{project.applications?.length || 0}/{project.maxApplicants}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-purple-400" />
                <div>
                  <p className="text-xs text-slate-400">Deadline</p>
                  <p className="text-white font-medium">{new Date(project.applicationDeadline).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <FolderOpen className="h-4 w-4 text-cyan-400" />
                <div>
                  <p className="text-xs text-slate-400">Created</p>
                  <p className="text-white font-medium">{new Date(project.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Application Progress</span>
                <span className="text-white">
                  {Math.round(((project.applications?.length || 0) / project.maxApplicants) * 100)}%
                </span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(((project.applications?.length || 0) / project.maxApplicants) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {project.status === 'draft' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(project.id, 'active');
                    }}
                    className="flex items-center space-x-1 px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded text-sm transition-colors"
                  >
                    <Play className="h-3 w-3" />
                    <span>Publish</span>
                  </button>
                )}
                
                {project.status === 'active' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(project.id, 'paused');
                    }}
                    className="flex items-center space-x-1 px-3 py-1 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 rounded text-sm transition-colors"
                  >
                    <Pause className="h-3 w-3" />
                    <span>Pause</span>
                  </button>
                )}
                
                {project.status === 'paused' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(project.id, 'active');
                    }}
                    className="flex items-center space-x-1 px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded text-sm transition-colors"
                  >
                    <Play className="h-3 w-3" />
                    <span>Resume</span>
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    // Navigate to edit page or open edit modal
                  }}
                  className="p-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteProject(project.id);
                  }}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <GlassCard className="p-12 text-center">
          <FolderOpen className="h-16 w-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Projects Found</h3>
          <p className="text-slate-400 mb-6">
            {filterStatus === 'all' 
              ? "You haven't created any projects yet. Start by creating your first project."
              : `No ${filterStatus} projects found. Try changing the filter or create a new project.`
            }
          </p>
          <Link
            to="/projects/create"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-200 font-medium"
          >
            <Plus className="h-5 w-5" />
            <span>Create Your First Project</span>
          </Link>
        </GlassCard>
      )}
    </div>
  );
};

export default Projects;