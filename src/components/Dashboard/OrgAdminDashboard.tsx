import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FolderOpen, 
  Users, 
  Wallet, 
  Clock, 
  Plus, 
  TrendingUp,
  Eye,
  ArrowRight,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import GlassCard from '../GlassCard';

const OrgAdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [walletAmount, setWalletAmount] = useState('');

  const stats = [
    {
      title: 'Active Projects',
      value: '8',
      change: '+2 this month',
      icon: FolderOpen,
      color: 'from-blue-500 to-cyan-500',
      action: () => navigate('/projects'),
      description: 'View all your active projects'
    },
    {
      title: 'Total Applications',
      value: '1,247',
      change: '+156 this week',
      icon: Users,
      color: 'from-emerald-500 to-green-500',
      action: () => navigate('/applications'),
      description: 'Review pending applications'
    },
    {
      title: 'Wallet Balance',
      value: '₦45.2M',
      change: 'Last funded 3 days ago',
      icon: Wallet,
      color: 'from-purple-500 to-pink-500',
      action: () => navigate('/wallet'),
      description: 'Manage your wallet and transactions'
    },
    {
      title: 'Pending Reviews',
      value: '23',
      change: 'Requires attention',
      icon: Clock,
      color: 'from-yellow-500 to-orange-500',
      action: () => navigate('/applications'),
      description: 'Applications awaiting review'
    },
  ];

  const recentProjects = [
    {
      id: '1',
      title: 'Small Business Support Grant',
      type: 'Grant',
      amount: '₦200M',
      applications: 234,
      status: 'active',
    },
    {
      id: '2',
      title: 'Youth Employment Scheme',
      type: 'Loan',
      amount: '₦150M',
      applications: 456,
      status: 'active',
    },
    {
      id: '3',
      title: 'COVID Relief Package',
      type: 'Palliative',
      amount: '₦100M',
      applications: 789,
      status: 'completed',
    },
  ];

  const quickActions = [
    {
      title: 'Create Project',
      description: 'Start a new grant, loan, or palliative program',
      icon: Plus,
      action: () => navigate('/projects/create'),
      color: 'from-emerald-500/20 to-cyan-500/20',
      hoverColor: 'from-emerald-500/30 to-cyan-500/30',
      textColor: 'text-emerald-400'
    },
    {
      title: 'Fund Wallet',
      description: 'Add funds to your organization wallet',
      icon: Wallet,
      action: () => setShowWalletModal(true),
      color: 'from-blue-500/20 to-purple-500/20',
      hoverColor: 'from-blue-500/30 to-purple-500/30',
      textColor: 'text-blue-400'
    },
    {
      title: 'Review Applications',
      description: 'Process pending application reviews',
      icon: Users,
      action: () => navigate('/applications'),
      color: 'from-orange-500/20 to-red-500/20',
      hoverColor: 'from-orange-500/30 to-red-500/30',
      textColor: 'text-orange-400'
    }
  ];

  const handleProjectClick = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

  const handleWalletFunding = () => {
    if (walletAmount && parseFloat(walletAmount) > 0) {
      console.log('Funding wallet with:', walletAmount);
      // In real app, make API call to fund wallet
      setShowWalletModal(false);
      setWalletAmount('');
      // Show success message
      alert(`Wallet funded with ₦${parseFloat(walletAmount).toLocaleString()}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'completed':
        return 'bg-slate-500/20 text-slate-400';
      case 'draft':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'paused':
        return 'bg-orange-500/20 text-orange-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Grant':
        return 'bg-emerald-500/20 text-emerald-400';
      case 'Loan':
        return 'bg-blue-500/20 text-blue-400';
      case 'Palliative':
        return 'bg-purple-500/20 text-purple-400';
      default:
        return 'bg-slate-500/20 text-slate-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Organization Dashboard</h1>
          <p className="text-slate-400">Manage your projects and disbursements</p>
        </div>
        <button 
          onClick={() => navigate('/projects/create')}
          className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium"
        >
          <Plus className="h-5 w-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <GlassCard 
            key={index} 
            className="p-6 cursor-pointer group" 
            hover
            onClick={stat.action}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-xs text-emerald-400 mt-1">{stat.change}</p>
                <p className="text-xs text-slate-500 mt-2 group-hover:text-slate-400 transition-colors">
                  {stat.description}
                </p>
              </div>
              <div className={`h-12 w-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs text-slate-500 group-hover:text-emerald-400 transition-colors">
              <span>Click to view</span>
              <ArrowRight className="h-3 w-3 ml-1" />
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Recent Projects</h3>
              <button 
                onClick={() => navigate('/projects')}
                className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors"
              >
                View All Projects
              </button>
            </div>
            <div className="space-y-4">
              {recentProjects.map((project, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer group"
                  onClick={() => handleProjectClick(project.id)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <FolderOpen className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h4>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(project.type)}`}>
                          {project.type}
                        </span>
                        <span className="text-sm font-medium text-emerald-400">{project.amount}</span>
                        <span className="text-sm text-slate-400">{project.applications} applications</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                    <Eye className="h-4 w-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Quick Actions */}
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className={`w-full flex items-center space-x-3 p-3 ${action.color} hover:${action.hoverColor} ${action.textColor} rounded-lg transition-all duration-200 group`}
              >
                <action.icon className="h-5 w-5" />
                <div className="text-left">
                  <span className="font-medium">{action.title}</span>
                  <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                    {action.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Additional Quick Stats */}
          <div className="mt-6 pt-6 border-t border-slate-700/50">
            <h4 className="text-sm font-medium text-slate-400 mb-3">Quick Stats</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">This Month's Disbursements</span>
                <span className="text-emerald-400 font-medium">₦12.5M</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Success Rate</span>
                <span className="text-emerald-400 font-medium">94.2%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Avg. Processing Time</span>
                <span className="text-blue-400 font-medium">2.3 days</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Wallet Funding Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <GlassCard className="p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Fund Wallet</h3>
              <button
                onClick={() => setShowWalletModal(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Amount (₦)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="number"
                    value={walletAmount}
                    onChange={(e) => setWalletAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleWalletFunding}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium"
                >
                  Fund Wallet
                </button>
                <button
                  onClick={() => setShowWalletModal(false)}
                  className="px-4 py-2 bg-slate-700/50 hover:bg-slate-700/70 text-white rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

export default OrgAdminDashboard;