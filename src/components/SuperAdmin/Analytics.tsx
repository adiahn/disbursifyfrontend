import React from 'react';
import { TrendingUp, Users, Building, DollarSign, BarChart3, PieChart } from 'lucide-react';
import GlassCard from '../GlassCard';

const Analytics: React.FC = () => {
  const stats = [
    {
      title: 'Total Disbursed',
      value: '₦2.4B',
      change: '+15.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-emerald-500 to-green-500',
    },
    {
      title: 'Active Organizations',
      value: '24',
      change: '+8.3%',
      trend: 'up',
      icon: Building,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Total Beneficiaries',
      value: '12,847',
      change: '+23.1%',
      trend: 'up',
      icon: Users,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Success Rate',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  const monthlyData = [
    { month: 'Jan', disbursed: 180000000, applications: 1200 },
    { month: 'Feb', disbursed: 220000000, applications: 1450 },
    { month: 'Mar', disbursed: 195000000, applications: 1320 },
    { month: 'Apr', disbursed: 240000000, applications: 1680 },
    { month: 'May', disbursed: 280000000, applications: 1890 },
    { month: 'Jun', disbursed: 320000000, applications: 2100 },
  ];

  const organizationTypes = [
    { type: 'Government', count: 12, percentage: 50, color: 'bg-blue-500' },
    { type: 'NGO', count: 8, percentage: 33.3, color: 'bg-purple-500' },
    { type: 'Private', count: 4, percentage: 16.7, color: 'bg-cyan-500' },
  ];

  const projectTypes = [
    { type: 'Grants', count: 89, amount: '₦1.2B', color: 'bg-emerald-500' },
    { type: 'Loans', count: 45, amount: '₦800M', color: 'bg-blue-500' },
    { type: 'Palliatives', count: 22, amount: '₦400M', color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
        <p className="text-slate-400">Comprehensive platform insights and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <GlassCard key={index} className="p-6" hover>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className="h-4 w-4 text-emerald-400 mr-1" />
                  <span className="text-emerald-400 text-sm font-medium">{stat.change}</span>
                  <span className="text-slate-400 text-sm ml-1">vs last month</span>
                </div>
              </div>
              <div className={`h-12 w-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Disbursement Trend */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Monthly Disbursement Trend</h3>
            <BarChart3 className="h-6 w-6 text-slate-400" />
          </div>
          
          <div className="space-y-4">
            {monthlyData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-slate-400 text-sm w-8">{data.month}</span>
                  <div className="flex-1">
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                        style={{ width: `${(data.disbursed / 320000000) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">₦{(data.disbursed / 1000000).toFixed(0)}M</p>
                  <p className="text-slate-400 text-xs">{data.applications} apps</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Organization Distribution */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Organization Types</h3>
            <PieChart className="h-6 w-6 text-slate-400" />
          </div>
          
          <div className="space-y-4">
            {organizationTypes.map((org, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`h-4 w-4 ${org.color} rounded-full`} />
                  <span className="text-white">{org.type}</span>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{org.count}</p>
                  <p className="text-slate-400 text-xs">{org.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Project Types Overview */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Project Types Overview</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectTypes.map((project, index) => (
            <div key={index} className="p-4 bg-slate-700/30 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-white font-medium">{project.type}</h4>
                <div className={`h-3 w-3 ${project.color} rounded-full`} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Projects</span>
                  <span className="text-white font-medium">{project.count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Total Amount</span>
                  <span className="text-emerald-400 font-medium">{project.amount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Recent Activity */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Recent Platform Activity</h3>
        
        <div className="space-y-4">
          {[
            { action: 'New organization registered', org: 'Lagos State Ministry of Health', time: '2 hours ago', type: 'registration' },
            { action: 'KYC approved', org: 'Red Cross Nigeria', time: '4 hours ago', type: 'approval' },
            { action: 'Project created', org: 'Federal Ministry of Youth', time: '6 hours ago', type: 'project' },
            { action: 'Disbursement completed', org: 'TechCorp Foundation', time: '8 hours ago', type: 'disbursement' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-slate-700/30 rounded-lg">
              <div className={`h-2 w-2 rounded-full ${
                activity.type === 'registration' ? 'bg-blue-500' :
                activity.type === 'approval' ? 'bg-emerald-500' :
                activity.type === 'project' ? 'bg-purple-500' : 'bg-yellow-500'
              }`} />
              <div className="flex-1">
                <p className="text-white">{activity.action}</p>
                <p className="text-slate-400 text-sm">{activity.org}</p>
              </div>
              <span className="text-slate-400 text-sm">{activity.time}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Analytics;