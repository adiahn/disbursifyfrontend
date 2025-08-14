import React, { useState } from 'react';
import { Users, Search, Filter, Eye, Check, X, Clock, FileText } from 'lucide-react';
import GlassCard from '../GlassCard';
import { Application } from '../../types';

const Applications: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'paid'>('all');
  const [selectedProject, setSelectedProject] = useState<string>('all');

  const mockApplications: (Application & { 
    projectTitle: string; 
    applicantName: string; 
    applicantEmail: string;
    requestedAmount: number;
  })[] = [
    {
      id: '1',
      projectId: 'proj-1',
      projectTitle: 'Small Business Support Grant',
              applicantName: 'Abubakar Suleiman',
              applicantEmail: 'abubakar.suleiman@email.com',
      requestedAmount: 500000,
      applicantData: {
        fullName: 'Abubakar Suleiman',
                  email: 'abubakar.suleiman@email.com',
        phone: '+234-803-123-4567',
        businessName: 'Suleiman Enterprises',
        businessType: 'Retail',
        yearsInBusiness: '3',
        requestedAmount: 500000,
      },
      status: 'submitted',
      submittedAt: '2024-01-15T10:30:00Z',
    },
    {
      id: '2',
      projectId: 'proj-1',
      projectTitle: 'Small Business Support Grant',
      applicantName: 'Jane Smith',
      applicantEmail: 'jane.smith@email.com',
      requestedAmount: 750000,
      applicantData: {
        fullName: 'Jane Smith',
        email: 'jane.smith@email.com',
        phone: '+234-805-987-6543',
        businessName: 'Smith Fashion House',
        businessType: 'Fashion',
        yearsInBusiness: '5',
        requestedAmount: 750000,
      },
      status: 'under_review',
      submittedAt: '2024-01-14T14:20:00Z',
      reviewedAt: '2024-01-16T09:00:00Z',
    },
    {
      id: '3',
      projectId: 'proj-2',
      projectTitle: 'Youth Employment Scheme',
      applicantName: 'Michael Johnson',
      applicantEmail: 'michael.j@email.com',
      requestedAmount: 300000,
      applicantData: {
        fullName: 'Michael Johnson',
        email: 'michael.j@email.com',
        phone: '+234-807-456-7890',
        age: '24',
        education: 'University Graduate',
        businessIdea: 'Tech Startup',
        requestedAmount: 300000,
      },
      status: 'approved',
      submittedAt: '2024-01-12T16:45:00Z',
      reviewedAt: '2024-01-14T11:30:00Z',
      accountDetails: {
        accountNumber: '1234567890',
        bankName: 'First Bank',
        accountName: 'Michael Johnson',
      },
    },
    {
      id: '4',
      projectId: 'proj-1',
      projectTitle: 'Small Business Support Grant',
      applicantName: 'Sarah Wilson',
      applicantEmail: 'sarah.w@email.com',
      requestedAmount: 1000000,
      applicantData: {
        fullName: 'Sarah Wilson',
        email: 'sarah.w@email.com',
        phone: '+234-809-123-4567',
        businessName: 'Wilson Catering',
        businessType: 'Food Service',
        yearsInBusiness: '2',
        requestedAmount: 1000000,
      },
      status: 'rejected',
      submittedAt: '2024-01-10T11:15:00Z',
      reviewedAt: '2024-01-13T15:20:00Z',
      reviewNotes: 'Insufficient business documentation provided.',
    },
  ];

  const projects = [
    { id: 'all', title: 'All Projects' },
    { id: 'proj-1', title: 'Small Business Support Grant' },
    { id: 'proj-2', title: 'Youth Employment Scheme' },
    { id: 'proj-3', title: 'Agricultural Development Fund' },
  ];

  const filteredApplications = mockApplications.filter(app => {
    const matchesSearch = app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicantEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.projectTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesProject = selectedProject === 'all' || app.projectId === selectedProject;
    return matchesSearch && matchesStatus && matchesProject;
  });

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-500/20 text-blue-400';
      case 'under_review':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'approved':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'rejected':
        return 'bg-red-500/20 text-red-400';
      case 'paid':
        return 'bg-purple-500/20 text-purple-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const handleApprove = (applicationId: string) => {
    console.log('Approving application:', applicationId);
    // Implement approval logic
  };

  const handleReject = (applicationId: string) => {
    console.log('Rejecting application:', applicationId);
    // Implement rejection logic
  };

  const handleViewDetails = (applicationId: string) => {
    console.log('Viewing application details:', applicationId);
    // Implement view details logic
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Applications</h1>
        <p className="text-slate-400">Review and manage project applications</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', count: mockApplications.length, color: 'from-slate-500 to-slate-600' },
          { label: 'Submitted', count: mockApplications.filter(a => a.status === 'submitted').length, color: 'from-blue-500 to-cyan-500' },
          { label: 'Under Review', count: mockApplications.filter(a => a.status === 'under_review').length, color: 'from-yellow-500 to-orange-500' },
          { label: 'Approved', count: mockApplications.filter(a => a.status === 'approved').length, color: 'from-emerald-500 to-green-500' },
          { label: 'Rejected', count: mockApplications.filter(a => a.status === 'rejected').length, color: 'from-red-500 to-pink-500' },
        ].map((stat, index) => (
          <GlassCard key={index} className="p-4">
            <div className="text-center">
              <div className={`h-8 w-8 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                <span className="text-white font-bold text-sm">{stat.count}</span>
              </div>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Filters */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-slate-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
              >
                <option value="all">All Status</option>
                <option value="submitted">Submitted</option>
                <option value="under_review">Under Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="paid">Paid</option>
              </select>
            </div>

            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
            >
              {projects.map(project => (
                <option key={project.id} value={project.id}>{project.title}</option>
              ))}
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Applications List */}
      <GlassCard className="p-6">
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <div key={application.id} className="p-6 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{application.applicantName}</h3>
                    <p className="text-slate-400">{application.applicantEmail}</p>
                    <p className="text-sm text-slate-400">{application.projectTitle}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                    {application.status.replace('_', ' ').charAt(0).toUpperCase() + application.status.replace('_', ' ').slice(1)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-400">Requested Amount</p>
                  <p className="text-emerald-400 font-medium">₦{application.requestedAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Submitted</p>
                  <p className="text-white">{new Date(application.submittedAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Last Updated</p>
                  <p className="text-white">
                    {application.reviewedAt 
                      ? new Date(application.reviewedAt).toLocaleDateString()
                      : 'Not reviewed'
                    }
                  </p>
                </div>
              </div>

              {application.reviewNotes && (
                <div className="mb-4 p-3 bg-slate-600/30 rounded-lg">
                  <p className="text-sm text-slate-400 mb-1">Review Notes:</p>
                  <p className="text-white text-sm">{application.reviewNotes}</p>
                </div>
              )}

              {application.accountDetails && (
                <div className="mb-4 p-3 bg-emerald-500/10 rounded-lg">
                  <p className="text-sm text-emerald-400 mb-2">Bank Details:</p>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-slate-400">Account:</span>
                      <span className="text-white ml-2">{application.accountDetails.accountNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Bank:</span>
                      <span className="text-white ml-2">{application.accountDetails.bankName}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Name:</span>
                      <span className="text-white ml-2">{application.accountDetails.accountName}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleViewDetails(application.id)}
                  className="flex items-center space-x-2 px-4 py-2 bg-slate-600/50 hover:bg-slate-600/70 text-slate-300 rounded-lg transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Details</span>
                </button>

                <div className="flex items-center space-x-2">
                  {application.status === 'submitted' && (
                    <>
                      <button
                        onClick={() => handleReject(application.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                      >
                        <X className="h-4 w-4" />
                        <span>Reject</span>
                      </button>
                      <button
                        onClick={() => handleApprove(application.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors"
                      >
                        <Check className="h-4 w-4" />
                        <span>Approve</span>
                      </button>
                    </>
                  )}

                  {application.status === 'approved' && (
                    <button className="flex items-center space-x-2 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors">
                      <FileText className="h-4 w-4" />
                      <span>Process Payment</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Applications Found</h3>
            <p className="text-slate-400">
              {searchTerm || filterStatus !== 'all' || selectedProject !== 'all'
                ? 'No applications match your current filters.'
                : 'No applications have been submitted yet.'
              }
            </p>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default Applications;