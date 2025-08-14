import React, { useState } from 'react';
import { Search, Filter, Calendar, DollarSign, Users, Building, ExternalLink } from 'lucide-react';
import GlassCard from '../GlassCard';
import { Project } from '../../types';

const AvailableProjects: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'grant' | 'loan' | 'palliative'>('all');
  const [sortBy, setSortBy] = useState<'deadline' | 'amount' | 'created'>('deadline');

  const mockProjects: (Project & { organizationName: string })[] = [
    {
      id: '1',
      organizationId: 'org-1',
      organizationName: 'Lagos State Government',
      title: 'Small Business Support Grant',
      description: 'Financial support for small businesses affected by economic challenges. This grant aims to help businesses recover and grow by providing non-repayable funds for operational expenses, equipment purchase, and business expansion.',
      type: 'grant',
      totalAmount: 200000000,
      maxApplicants: 500,
      applicationDeadline: '2024-02-15T23:59:59Z',
      status: 'active',
      applicationFormFields: [],
      createdAt: '2024-01-10T10:00:00Z',
    },
    {
      id: '2',
      organizationId: 'org-2',
      organizationName: 'Federal Ministry of Youth',
      title: 'Youth Employment Scheme',
      description: 'Low-interest loan program designed to support youth entrepreneurship initiatives. Eligible applicants can receive funding to start or expand their businesses with favorable repayment terms.',
      type: 'loan',
      totalAmount: 150000000,
      maxApplicants: 300,
      applicationDeadline: '2024-02-20T23:59:59Z',
      status: 'active',
      applicationFormFields: [],
      createdAt: '2024-01-08T14:30:00Z',
    },
    {
      id: '3',
      organizationId: 'org-3',
      organizationName: 'Red Cross Nigeria',
      title: 'Emergency Relief Package',
      description: 'Immediate palliative support for households affected by natural disasters or economic hardship. This program provides essential items and cash assistance to help families meet their basic needs.',
      type: 'palliative',
      totalAmount: 100000000,
      maxApplicants: 1000,
      applicationDeadline: '2024-02-10T23:59:59Z',
      status: 'active',
      applicationFormFields: [],
      createdAt: '2024-01-05T09:00:00Z',
    },
    {
      id: '4',
      organizationId: 'org-4',
      organizationName: 'CBN Development Finance',
      title: 'Agricultural Development Fund',
      description: 'Grant program to support farmers and agricultural cooperatives in improving productivity and adopting modern farming techniques. Funding covers equipment, seeds, fertilizers, and training.',
      type: 'grant',
      totalAmount: 300000000,
      maxApplicants: 200,
      applicationDeadline: '2024-03-01T23:59:59Z',
      status: 'active',
      applicationFormFields: [],
      createdAt: '2024-01-18T16:00:00Z',
    },
    {
      id: '5',
      organizationId: 'org-5',
      organizationName: 'TechCorp Foundation',
      title: 'Digital Skills Training Grant',
      description: 'Educational grant for individuals seeking to acquire digital skills and technology certifications. Covers training costs, certification fees, and basic equipment for online learning.',
      type: 'grant',
      totalAmount: 50000000,
      maxApplicants: 1000,
      applicationDeadline: '2024-02-25T23:59:59Z',
      status: 'active',
      applicationFormFields: [],
      createdAt: '2024-01-12T11:20:00Z',
    },
  ];

  const filteredProjects = mockProjects
    .filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.organizationName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || project.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'deadline':
          return new Date(a.applicationDeadline).getTime() - new Date(b.applicationDeadline).getTime();
        case 'amount':
          return b.totalAmount - a.totalAmount;
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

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

  const getDaysUntilDeadline = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleApply = (projectId: string) => {
    console.log('Applying to project:', projectId);
    // Implement application logic
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Available Projects</h1>
        <p className="text-slate-400">Discover grants, loans, and palliative programs you can apply for</p>
      </div>

      {/* Search and Filters */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects, organizations, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-slate-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
              >
                <option value="all">All Types</option>
                <option value="grant">Grants</option>
                <option value="loan">Loans</option>
                <option value="palliative">Palliatives</option>
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
            >
              <option value="deadline">Sort by Deadline</option>
              <option value="amount">Sort by Amount</option>
              <option value="created">Sort by Latest</option>
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project) => {
          const daysLeft = getDaysUntilDeadline(project.applicationDeadline);
          const isClosingSoon = daysLeft <= 7;
          
          return (
            <GlassCard key={project.id} className="p-6" hover>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Building className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{project.title}</h3>
                    <p className="text-slate-400 text-sm">{project.organizationName}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(project.type)}`}>
                    {project.type.charAt(0).toUpperCase() + project.type.slice(1)}
                  </span>
                  {isClosingSoon && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-400">
                      Closing Soon
                    </span>
                  )}
                </div>
              </div>

              <p className="text-slate-300 text-sm mb-4 line-clamp-3">{project.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-xs text-slate-400">Total Fund</p>
                    <p className="text-white font-medium">₦{project.totalAmount.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-400" />
                  <div>
                    <p className="text-xs text-slate-400">Max Applicants</p>
                    <p className="text-white font-medium">{project.maxApplicants.toLocaleString()}</p>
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
                  <Calendar className="h-4 w-4 text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-400">Days Left</p>
                    <p className={`font-medium ${isClosingSoon ? 'text-red-400' : 'text-white'}`}>
                      {daysLeft > 0 ? `${daysLeft} days` : 'Expired'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-400">
                  Posted {new Date(project.createdAt).toLocaleDateString()}
                </div>

                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-1 px-3 py-2 bg-slate-600/50 hover:bg-slate-600/70 text-slate-300 rounded-lg transition-colors text-sm">
                    <ExternalLink className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  
                  {daysLeft > 0 && (
                    <button
                      onClick={() => handleApply(project.id)}
                      className="flex items-center space-x-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-lg transition-all duration-200 text-sm font-medium"
                    >
                      <span>Apply Now</span>
                    </button>
                  )}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <GlassCard className="p-12 text-center">
          <Building className="h-16 w-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Projects Found</h3>
          <p className="text-slate-400 mb-6">
            {searchTerm || filterType !== 'all'
              ? 'No projects match your current search criteria. Try adjusting your filters.'
              : 'No projects are currently available. Check back later for new opportunities.'
            }
          </p>
          {(searchTerm || filterType !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
              }}
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-200 font-medium"
            >
              Clear Filters
            </button>
          )}
        </GlassCard>
      )}
    </div>
  );
};

export default AvailableProjects;