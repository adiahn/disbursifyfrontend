import React, { useState } from 'react';
import { Building, Search, Filter, Eye, Check, X, Clock } from 'lucide-react';
import GlassCard from '../GlassCard';
import { Organization } from '../../types';

const Organizations: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const mockOrganizations: Organization[] = [
    {
      id: '1',
      name: 'Lagos State Government',
      email: 'admin@lagosstate.gov.ng',
      phone: '+234-800-LAGOS-01',
      address: 'Alausa Secretariat, Ikeja, Lagos',
      type: 'government',
      registrationNumber: 'LS/GOV/2024/001',
      kycStatus: 'pending',
      kycDocuments: ['certificate.pdf', 'tax_clearance.pdf'],
      walletBalance: 0,
      createdAt: '2024-01-15T10:30:00Z',
      adminUserId: 'user-1',
    },
    {
      id: '2',
      name: 'Red Cross Nigeria',
      email: 'info@redcross.ng',
      phone: '+234-700-REDCROSS',
      address: '11 Eko Street, Victoria Island, Lagos',
      type: 'ngo',
      registrationNumber: 'RC/NGO/2024/002',
      kycStatus: 'approved',
      kycDocuments: ['registration.pdf', 'board_resolution.pdf'],
      walletBalance: 45200000,
      createdAt: '2024-01-10T14:20:00Z',
      approvedAt: '2024-01-12T09:15:00Z',
      adminUserId: 'user-2',
    },
    {
      id: '3',
      name: 'TechCorp Foundation',
      email: 'grants@techcorp.ng',
      phone: '+234-803-TECH-001',
      address: '15 Admiralty Way, Lekki Phase 1, Lagos',
      type: 'private',
      registrationNumber: 'TC/PVT/2024/003',
      kycStatus: 'rejected',
      kycDocuments: ['cac_certificate.pdf'],
      walletBalance: 0,
      createdAt: '2024-01-08T16:45:00Z',
      rejectedAt: '2024-01-09T11:30:00Z',
      adminUserId: 'user-3',
    },
  ];

  const filteredOrganizations = mockOrganizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || org.kycStatus === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: Organization['kycStatus']) => {
    switch (status) {
      case 'approved':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'rejected':
        return 'bg-red-500/20 text-red-400';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getTypeColor = (type: Organization['type']) => {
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
    console.log('Approving organization:', orgId);
    // Implement approval logic
  };

  const handleReject = (orgId: string) => {
    console.log('Rejecting organization:', orgId);
    // Implement rejection logic
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Organizations</h1>
        <p className="text-slate-400">Manage organization registrations and KYC approvals</p>
      </div>

      {/* Search and Filter */}
      <GlassCard className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search organizations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Organizations List */}
      <GlassCard className="p-6">
        <div className="space-y-4">
          {filteredOrganizations.map((org) => (
            <div key={org.id} className="p-6 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Building className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{org.name}</h3>
                    <p className="text-slate-400">{org.email}</p>
                    <p className="text-slate-400 text-sm">{org.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(org.type)}`}>
                    {org.type.charAt(0).toUpperCase() + org.type.slice(1)}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(org.kycStatus)}`}>
                    {org.kycStatus.charAt(0).toUpperCase() + org.kycStatus.slice(1)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-400">Registration Number</p>
                  <p className="text-white font-medium">{org.registrationNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Wallet Balance</p>
                  <p className="text-emerald-400 font-medium">₦{org.walletBalance.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Address</p>
                  <p className="text-white">{org.address}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Registered</p>
                  <p className="text-white">{new Date(org.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-400">KYC Documents:</span>
                  {org.kycDocuments.map((doc, index) => (
                    <span key={index} className="text-sm bg-slate-600/50 px-2 py-1 rounded text-slate-300">
                      {doc}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-1 px-3 py-2 bg-slate-600/50 hover:bg-slate-600/70 text-slate-300 rounded-lg transition-colors">
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </button>
                  
                  {org.kycStatus === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(org.id)}
                        className="flex items-center space-x-1 px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors"
                      >
                        <Check className="h-4 w-4" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => handleReject(org.id)}
                        className="flex items-center space-x-1 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                      >
                        <X className="h-4 w-4" />
                        <span>Reject</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Organizations;