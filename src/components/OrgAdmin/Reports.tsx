import React, { useState } from 'react';
import { BarChart3, Download, Calendar, TrendingUp, Users, DollarSign, FileText } from 'lucide-react';
import GlassCard from '../GlassCard';

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState('last_30_days');
  const [reportType, setReportType] = useState('overview');

  const reportData = {
    overview: {
      totalProjects: 8,
      totalApplications: 1247,
      totalDisbursed: 45200000,
      successRate: 94.2,
    },
    monthly: [
      { month: 'Jan', applications: 180, disbursed: 8500000, approved: 165 },
      { month: 'Feb', applications: 220, disbursed: 12300000, approved: 198 },
      { month: 'Mar', applications: 195, disbursed: 9800000, approved: 175 },
      { month: 'Apr', applications: 240, disbursed: 15600000, approved: 218 },
      { month: 'May', applications: 280, disbursed: 18900000, approved: 252 },
      { month: 'Jun', applications: 132, disbursed: 7200000, approved: 119 },
    ],
    projectBreakdown: [
      { name: 'Small Business Support Grant', applications: 456, disbursed: 23400000, status: 'active' },
      { name: 'Youth Employment Scheme', applications: 234, disbursed: 12800000, status: 'active' },
      { name: 'Agricultural Development Fund', applications: 189, disbursed: 9000000, status: 'active' },
      { name: 'COVID Relief Package', applications: 368, disbursed: 0, status: 'completed' },
    ],
  };

  const handleExportReport = (format: 'pdf' | 'excel') => {
    console.log(`Exporting report as ${format}`);
    // Implement export logic
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Reports & Analytics</h1>
          <p className="text-slate-400">Track your organization's performance and impact</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleExportReport('pdf')}
            className="flex items-center space-x-2 bg-slate-700/50 hover:bg-slate-700/70 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={() => handleExportReport('excel')}
            className="flex items-center space-x-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 px-4 py-2 rounded-lg transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <GlassCard className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-slate-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
            >
              <option value="last_7_days">Last 7 Days</option>
              <option value="last_30_days">Last 30 Days</option>
              <option value="last_3_months">Last 3 Months</option>
              <option value="last_6_months">Last 6 Months</option>
              <option value="last_year">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-slate-400" />
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
            >
              <option value="overview">Overview</option>
              <option value="applications">Applications</option>
              <option value="disbursements">Disbursements</option>
              <option value="projects">Projects</option>
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Projects</p>
              <p className="text-2xl font-bold text-white mt-1">{reportData.overview.totalProjects}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
                <span className="text-emerald-400 text-sm">+2 this month</span>
              </div>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Applications</p>
              <p className="text-2xl font-bold text-white mt-1">{reportData.overview.totalApplications.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
                <span className="text-emerald-400 text-sm">+156 this week</span>
              </div>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Disbursed</p>
              <p className="text-2xl font-bold text-white mt-1">₦{(reportData.overview.totalDisbursed / 1000000).toFixed(1)}M</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
                <span className="text-emerald-400 text-sm">+15% this month</span>
              </div>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Success Rate</p>
              <p className="text-2xl font-bold text-white mt-1">{reportData.overview.successRate}%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
                <span className="text-emerald-400 text-sm">+2.1% this month</span>
              </div>
            </div>
            <div className="h-12 w-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Monthly Performance</h3>
          
          <div className="space-y-4">
            {reportData.monthly.map((month, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-slate-400 text-sm w-8">{month.month}</span>
                  <div className="flex-1">
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                        style={{ width: `${(month.applications / 280) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{month.applications} apps</p>
                  <p className="text-emerald-400 text-xs">₦{(month.disbursed / 1000000).toFixed(1)}M</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Project Breakdown */}
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-6">Project Performance</h3>
          
          <div className="space-y-4">
            {reportData.projectBreakdown.map((project, index) => (
              <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-white font-medium text-sm">{project.name}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === 'active' 
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-slate-500/20 text-slate-400'
                  }`}>
                    {project.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-400">Applications:</span>
                    <span className="text-white ml-2 font-medium">{project.applications}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Disbursed:</span>
                    <span className="text-emerald-400 ml-2 font-medium">
                      ₦{(project.disbursed / 1000000).toFixed(1)}M
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Detailed Analytics */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Application Status Breakdown</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { status: 'Submitted', count: 234, percentage: 18.8, color: 'bg-blue-500' },
            { status: 'Under Review', count: 156, percentage: 12.5, color: 'bg-yellow-500' },
            { status: 'Approved', count: 789, percentage: 63.3, color: 'bg-emerald-500' },
            { status: 'Rejected', count: 45, percentage: 3.6, color: 'bg-red-500' },
            { status: 'Paid', count: 23, percentage: 1.8, color: 'bg-purple-500' },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className={`h-20 w-20 ${item.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <span className="text-white font-bold text-lg">{item.count}</span>
              </div>
              <p className="text-white font-medium">{item.status}</p>
              <p className="text-slate-400 text-sm">{item.percentage}%</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Reports;