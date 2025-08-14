import React from 'react';
import { Search, FileText, Clock, CheckCircle } from 'lucide-react';
import GlassCard from '../GlassCard';

const PublicDashboard: React.FC = () => {
  const availableProjects = [
    {
      title: 'Small Business Support Grant',
      organization: 'Lagos State Government',
      type: 'Grant',
      amount: '₦500,000 - ₦2,000,000',
      deadline: '2024-02-15',
      status: 'open',
    },
    {
      title: 'Youth Employment Loan',
      organization: 'Federal Ministry of Youth',
      type: 'Loan',
      amount: '₦100,000 - ₦1,000,000',
      deadline: '2024-02-20',
      status: 'open',
    },
    {
      title: 'Agricultural Support Fund',
      organization: 'CBN Development Finance',
      type: 'Grant',
      amount: '₦50,000 - ₦500,000',
      deadline: '2024-02-10',
      status: 'closing_soon',
    },
  ];

  const myApplications = [
    {
      project: 'Small Business Support Grant',
      status: 'under_review',
      submittedAt: '2024-01-15',
      amount: '₦1,500,000',
    },
    {
      project: 'Youth Employment Loan',
      status: 'approved',
      submittedAt: '2024-01-10',
      amount: '₦750,000',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back!</h1>
        <p className="text-slate-400">Discover available grants, loans, and palliative programs</p>
      </div>

      {/* Search Bar */}
      <GlassCard className="p-4">
        <div className="flex items-center space-x-4">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search for grants, loans, or programs..."
            className="flex-1 bg-transparent text-white placeholder-slate-400 focus:outline-none"
          />
          <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-2 rounded-lg transition-all duration-200 font-medium">
            Search
          </button>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-white mb-4">Available Programs</h3>
            <div className="space-y-4">
              {availableProjects.map((project, index) => (
                <div key={index} className="p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-white">{project.title}</h4>
                      <p className="text-sm text-slate-400">{project.organization}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'open' 
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {project.status === 'open' ? 'Open' : 'Closing Soon'}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-slate-400">Type: <span className="text-white">{project.type}</span></span>
                      <span className="text-slate-400">Amount: <span className="text-emerald-400">{project.amount}</span></span>
                      <span className="text-slate-400">Deadline: <span className="text-white">{project.deadline}</span></span>
                    </div>
                    <button className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg text-sm transition-all duration-200">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">My Applications</h3>
          <div className="space-y-4">
            {myApplications.map((app, index) => (
              <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
                <h4 className="font-medium text-white mb-2">{app.project}</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    {app.status === 'under_review' ? (
                      <Clock className="h-4 w-4 text-yellow-400" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-emerald-400" />
                    )}
                    <span className={`text-sm font-medium ${
                      app.status === 'approved' ? 'text-emerald-400' : 'text-yellow-400'
                    }`}>
                      {app.status === 'approved' ? 'Approved' : 'Under Review'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">Amount: {app.amount}</p>
                  <p className="text-sm text-slate-400">Submitted: {app.submittedAt}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default PublicDashboard;