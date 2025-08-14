import React from 'react';
import { Building, Shield, Users, TrendingUp } from 'lucide-react';
import GlassCard from '../GlassCard';

const SuperAdminDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total Organizations',
      value: '24',
      change: '+2 this month',
      icon: Building,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Pending KYC',
      value: '5',
      change: '3 urgent reviews',
      icon: Shield,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Active Projects',
      value: '156',
      change: '+12 this week',
      icon: Users,
      color: 'from-emerald-500 to-green-500',
    },
    {
      title: 'Total Disbursed',
      value: '₦2.4B',
      change: '+15% from last month',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Super Admin Dashboard</h1>
        <p className="text-slate-400">Monitor and manage the entire Disbursify platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <GlassCard key={index} className="p-6" hover>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-xs text-emerald-400 mt-1">{stat.change}</p>
              </div>
              <div className={`h-12 w-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Organization Registrations</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center space-x-4 p-4 bg-slate-700/30 rounded-lg">
                <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <Building className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white">Lagos State Government</p>
                  <p className="text-sm text-slate-400">Submitted 2 days ago</p>
                </div>
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
                  Pending Review
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Platform Analytics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Monthly Active Organizations</span>
              <span className="text-white font-semibold">18</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Total Applications Processed</span>
              <span className="text-white font-semibold">3,247</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Success Rate</span>
              <span className="text-emerald-400 font-semibold">94.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Average Processing Time</span>
              <span className="text-white font-semibold">2.3 days</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;