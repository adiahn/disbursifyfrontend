import React, { useState } from 'react';
import { Shield, FileText, Download, Check, X, Clock, AlertCircle } from 'lucide-react';
import GlassCard from '../GlassCard';

const KYCReviews: React.FC = () => {
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null);

  const pendingReviews = [
    {
      id: '1',
      organizationName: 'Lagos State Government',
      submittedAt: '2024-01-15T10:30:00Z',
      documents: [
        { name: 'Certificate of Incorporation', type: 'PDF', size: '2.4 MB', url: '#' },
        { name: 'Tax Clearance Certificate', type: 'PDF', size: '1.8 MB', url: '#' },
        { name: 'Board Resolution', type: 'PDF', size: '1.2 MB', url: '#' },
      ],
      organizationType: 'government',
      registrationNumber: 'LS/GOV/2024/001',
      contactEmail: 'admin@lagosstate.gov.ng',
      priority: 'high',
    },
    {
      id: '2',
      organizationName: 'Youth Development Foundation',
      submittedAt: '2024-01-14T14:20:00Z',
      documents: [
        { name: 'NGO Registration Certificate', type: 'PDF', size: '3.1 MB', url: '#' },
        { name: 'Audited Financial Statement', type: 'PDF', size: '4.2 MB', url: '#' },
      ],
      organizationType: 'ngo',
      registrationNumber: 'YDF/NGO/2024/002',
      contactEmail: 'info@youthdev.ng',
      priority: 'medium',
    },
    {
      id: '3',
      organizationName: 'TechCorp Foundation',
      submittedAt: '2024-01-13T16:45:00Z',
      documents: [
        { name: 'CAC Certificate', type: 'PDF', size: '1.9 MB', url: '#' },
        { name: 'Memorandum of Association', type: 'PDF', size: '2.7 MB', url: '#' },
      ],
      organizationType: 'private',
      registrationNumber: 'TC/PVT/2024/003',
      contactEmail: 'grants@techcorp.ng',
      priority: 'low',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/20 text-red-400';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'low':
        return 'bg-green-500/20 text-green-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'government':
        return 'bg-blue-500/20 text-blue-400';
      case 'ngo':
        return 'bg-purple-500/20 text-purple-400';
      case 'private':
        return 'bg-cyan-500/20 text-cyan-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const handleApprove = (orgId: string) => {
    console.log('Approving KYC for organization:', orgId);
    // Implement approval logic
  };

  const handleReject = (orgId: string) => {
    console.log('Rejecting KYC for organization:', orgId);
    // Implement rejection logic
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">KYC Reviews</h1>
        <p className="text-slate-400">Review and approve organization KYC submissions</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Pending Reviews</p>
              <p className="text-2xl font-bold text-white mt-1">{pendingReviews.length}</p>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">High Priority</p>
              <p className="text-2xl font-bold text-white mt-1">
                {pendingReviews.filter(r => r.priority === 'high').length}
              </p>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
              <AlertCircle className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Approved Today</p>
              <p className="text-2xl font-bold text-white mt-1">3</p>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center">
              <Check className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Avg Review Time</p>
              <p className="text-2xl font-bold text-white mt-1">2.3d</p>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* KYC Reviews List */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Pending KYC Reviews</h3>
        
        <div className="space-y-6">
          {pendingReviews.map((review) => (
            <div key={review.id} className="p-6 bg-slate-700/30 rounded-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">{review.organizationName}</h4>
                  <div className="flex items-center space-x-4 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(review.organizationType)}`}>
                      {review.organizationType.charAt(0).toUpperCase() + review.organizationType.slice(1)}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(review.priority)}`}>
                      {review.priority.charAt(0).toUpperCase() + review.priority.slice(1)} Priority
                    </span>
                  </div>
                  <div className="text-sm text-slate-400 space-y-1">
                    <p>Registration: {review.registrationNumber}</p>
                    <p>Contact: {review.contactEmail}</p>
                    <p>Submitted: {new Date(review.submittedAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="mb-6">
                <h5 className="text-white font-medium mb-3">Submitted Documents</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {review.documents.map((doc, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-slate-600/30 rounded-lg">
                      <FileText className="h-8 w-8 text-blue-400" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{doc.name}</p>
                        <p className="text-slate-400 text-xs">{doc.type} • {doc.size}</p>
                      </div>
                      <button className="text-slate-400 hover:text-white transition-colors">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setSelectedOrg(selectedOrg === review.id ? null : review.id)}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                >
                  {selectedOrg === review.id ? 'Hide Details' : 'View Full Details'}
                </button>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleReject(review.id)}
                    className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                  >
                    <X className="h-4 w-4" />
                    <span>Reject</span>
                  </button>
                  <button
                    onClick={() => handleApprove(review.id)}
                    className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors"
                  >
                    <Check className="h-4 w-4" />
                    <span>Approve</span>
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedOrg === review.id && (
                <div className="mt-6 pt-6 border-t border-slate-600/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h6 className="text-white font-medium mb-3">Organization Details</h6>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Type:</span>
                          <span className="text-white">{review.organizationType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Registration:</span>
                          <span className="text-white">{review.registrationNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Contact:</span>
                          <span className="text-white">{review.contactEmail}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h6 className="text-white font-medium mb-3">Review Notes</h6>
                      <textarea
                        placeholder="Add review notes..."
                        rows={4}
                        className="w-full px-3 py-2 bg-slate-600/50 border border-slate-500/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default KYCReviews;