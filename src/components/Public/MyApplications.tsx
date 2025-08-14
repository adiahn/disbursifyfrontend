import React, { useState } from 'react';
import { FileText, Clock, CheckCircle, XCircle, Eye, Download } from 'lucide-react';
import GlassCard from '../GlassCard';
import { Application } from '../../types';

const MyApplications: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'paid'>('all');

  const mockApplications: (Application & { 
    projectTitle: string; 
    organizationName: string;
    requestedAmount: number;
  })[] = [
    {
      id: '1',
      projectId: 'proj-1',
      projectTitle: 'Small Business Support Grant',
      organizationName: 'Lagos State Government',
      requestedAmount: 1500000,
      applicantData: {
        fullName: 'Abubakar Suleiman',
        email: 'abubakar.suleiman@email.com',
        phone: '+234-803-123-4567',
        businessName: 'Suleiman Enterprises',
        businessType: 'Retail',
        yearsInBusiness: '3',
        requestedAmount: 1500000,
      },
      status: 'under_review',
      submittedAt: '2024-01-15T10:30:00Z',
      reviewedAt: '2024-01-16T09:00:00Z',
    },
    {
      id: '2',
      projectId: 'proj-2',
      projectTitle: 'Youth Employment Scheme',
      organizationName: 'Federal Ministry of Youth',
      requestedAmount: 750000,
      applicantData: {
        fullName: 'Usman Ibrahim',
        email: 'usman.ibrahim@email.com',
        phone: '+234-803-123-4567',
        age: '28',
        education: 'University Graduate',
        businessIdea: 'E-commerce Platform',
        requestedAmount: 750000,
      },
      status: 'approved',
      submittedAt: '2024-01-10T14:20:00Z',
      reviewedAt: '2024-01-12T11:30:00Z',
              accountDetails: {
          accountNumber: '1234567890',
          bankName: 'First Bank',
          accountName: 'Usman Ibrahim',
        },
    },
    {
      id: '3',
      projectId: 'proj-3',
      projectTitle: 'Emergency Relief Package',
      organizationName: 'Red Cross Nigeria',
      requestedAmount: 50000,
      applicantData: {
        fullName: 'Fatima Hassan',
        email: 'fatima.hassan@email.com',
        phone: '+234-803-123-4567',
        householdSize: '4',
        monthlyIncome: '80000',
        requestedAmount: 50000,
      },
      status: 'paid',
      submittedAt: '2024-01-08T16:45:00Z',
      reviewedAt: '2024-01-09T10:15:00Z',
      disbursementId: 'DISB_001',
    },
    {
      id: '4',
      projectId: 'proj-4',
      projectTitle: 'Agricultural Development Fund',
      organizationName: 'CBN Development Finance',
      requestedAmount: 2000000,
      applicantData: {
        fullName: 'Musa Abdullahi',
        email: 'musa.abdullahi@email.com',
        phone: '+234-803-123-4567',
        farmSize: '5 hectares',
        cropType: 'Rice',
        yearsOfExperience: '8',
        requestedAmount: 2000000,
      },
      status: 'rejected',
      submittedAt: '2024-01-05T11:15:00Z',
      reviewedAt: '2024-01-07T15:20:00Z',
      reviewNotes: 'Insufficient documentation provided for farm ownership verification.',
    },
    {
      id: '5',
      projectId: 'proj-5',
      projectTitle: 'Digital Skills Training Grant',
      organizationName: 'TechCorp Foundation',
      requestedAmount: 150000,
      applicantData: {
        fullName: 'Aisha Ahmad',
        email: 'aisha.ahmad@email.com',
        phone: '+234-803-123-4567',
        currentSkillLevel: 'Beginner',
        desiredCourse: 'Web Development',
        requestedAmount: 150000,
      },
      status: 'submitted',
      submittedAt: '2024-01-20T09:30:00Z',
    },
  ];

  const filteredApplications = mockApplications.filter(app => 
    filterStatus === 'all' || app.status === filterStatus
  );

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

  const getStatusIcon = (status: Application['status']) => {
    switch (status) {
      case 'submitted':
        return FileText;
      case 'under_review':
        return Clock;
      case 'approved':
        return CheckCircle;
      case 'rejected':
        return XCircle;
      case 'paid':
        return CheckCircle;
      default:
        return FileText;
    }
  };

  const handleViewDetails = (applicationId: string) => {
    console.log('Viewing application details:', applicationId);
    // Implement view details logic
  };

  const handleDownloadReceipt = (applicationId: string) => {
    console.log('Downloading receipt for application:', applicationId);
    // Implement download receipt logic
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">My Applications</h1>
        <p className="text-slate-400">Track the status of your submitted applications</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', count: mockApplications.length, color: 'from-slate-500 to-slate-600' },
          { label: 'Submitted', count: mockApplications.filter(a => a.status === 'submitted').length, color: 'from-blue-500 to-cyan-500' },
          { label: 'Under Review', count: mockApplications.filter(a => a.status === 'under_review').length, color: 'from-yellow-500 to-orange-500' },
          { label: 'Approved', count: mockApplications.filter(a => a.status === 'approved').length, color: 'from-emerald-500 to-green-500' },
          { label: 'Paid', count: mockApplications.filter(a => a.status === 'paid').length, color: 'from-purple-500 to-pink-500' },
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

      {/* Filter Tabs */}
      <GlassCard className="p-4">
        <div className="flex space-x-1 overflow-x-auto">
          {[
            { key: 'all', label: 'All Applications' },
            { key: 'submitted', label: 'Submitted' },
            { key: 'under_review', label: 'Under Review' },
            { key: 'approved', label: 'Approved' },
            { key: 'rejected', label: 'Rejected' },
            { key: 'paid', label: 'Paid' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterStatus(tab.key as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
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

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => {
          const StatusIcon = getStatusIcon(application.status);
          
          return (
            <GlassCard key={application.id} className="p-6" hover>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <StatusIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{application.projectTitle}</h3>
                    <p className="text-slate-400 text-sm">{application.organizationName}</p>
                    <p className="text-emerald-400 text-sm font-medium">₦{application.requestedAmount.toLocaleString()}</p>
                  </div>
                </div>
                
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                  {application.status.replace('_', ' ').charAt(0).toUpperCase() + application.status.replace('_', ' ').slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
                <div>
                  <p className="text-sm text-slate-400">Application ID</p>
                  <p className="text-white font-mono text-sm">{application.id.toUpperCase()}</p>
                </div>
              </div>

              {/* Status-specific information */}
              {application.status === 'approved' && application.accountDetails && (
                <div className="mb-4 p-3 bg-emerald-500/10 rounded-lg">
                  <p className="text-emerald-400 text-sm font-medium mb-2">✓ Application Approved - Payment Processing</p>
                  <p className="text-slate-300 text-sm">
                    Your application has been approved. Payment will be processed to your registered bank account.
                  </p>
                </div>
              )}

              {application.status === 'paid' && (
                <div className="mb-4 p-3 bg-purple-500/10 rounded-lg">
                  <p className="text-purple-400 text-sm font-medium mb-2">✓ Payment Completed</p>
                  <p className="text-slate-300 text-sm">
                    Payment of ₦{application.requestedAmount.toLocaleString()} has been successfully disbursed to your account.
                  </p>
                  {application.disbursementId && (
                    <p className="text-slate-400 text-xs mt-1">
                      Transaction ID: {application.disbursementId}
                    </p>
                  )}
                </div>
              )}

              {application.status === 'rejected' && application.reviewNotes && (
                <div className="mb-4 p-3 bg-red-500/10 rounded-lg">
                  <p className="text-red-400 text-sm font-medium mb-2">Application Rejected</p>
                  <p className="text-slate-300 text-sm">{application.reviewNotes}</p>
                </div>
              )}

              {application.status === 'under_review' && (
                <div className="mb-4 p-3 bg-yellow-500/10 rounded-lg">
                  <p className="text-yellow-400 text-sm font-medium mb-2">Under Review</p>
                  <p className="text-slate-300 text-sm">
                    Your application is currently being reviewed. You will be notified once a decision is made.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-400">
                  Submitted {new Date(application.submittedAt).toLocaleDateString()}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleViewDetails(application.id)}
                    className="flex items-center space-x-1 px-3 py-2 bg-slate-600/50 hover:bg-slate-600/70 text-slate-300 rounded-lg transition-colors text-sm"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  
                  {application.status === 'paid' && (
                    <button
                      onClick={() => handleDownloadReceipt(application.id)}
                      className="flex items-center space-x-1 px-3 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors text-sm"
                    >
                      <Download className="h-4 w-4" />
                      <span>Receipt</span>
                    </button>
                  )}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {filteredApplications.length === 0 && (
        <GlassCard className="p-12 text-center">
          <FileText className="h-16 w-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Applications Found</h3>
          <p className="text-slate-400 mb-6">
            {filterStatus === 'all'
              ? "You haven't submitted any applications yet. Browse available projects to get started."
              : `No ${filterStatus.replace('_', ' ')} applications found.`
            }
          </p>
          {filterStatus === 'all' && (
            <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-200 font-medium">
              Browse Projects
            </button>
          )}
        </GlassCard>
      )}
    </div>
  );
};

export default MyApplications;