import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, DollarSign, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

const FreelancerDashboard: React.FC = () => {
  const { account, isConnected } = useWallet();
  const [jobs, setJobs] = useState<any[]>([]);
  const [earnings, setEarnings] = useState({ total: '0', withdrawable: '0' });
  const [activeTab, setActiveTab] = useState<'offers' | 'inprogress' | 'submissions' | 'earnings'>('offers');

  useEffect(() => {
    if (!isConnected) return;
    // TODO: Fetch freelancer's jobs and earnings from contract
    setJobs([
      {
        id: '1',
        title: 'Web3 Frontend Developer',
        status: 'InProgress',
        payment: '500',
        deadline: '2024-12-31',
        client: '0x1234...5678',
      },
    ]);
    setEarnings({ total: '1250', withdrawable: '500' });
  }, [isConnected, account]);

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Please connect your wallet</h2>
      </div>
    );
  }

  const filteredJobs = jobs.filter((job) => {
    switch (activeTab) {
      case 'offers':
        return job.status === 'Posted';
      case 'inprogress':
        return job.status === 'Accepted' || job.status === 'InProgress';
      case 'submissions':
        return job.status === 'Submitted' || job.status === 'Voting';
      default:
        return true;
    }
  });

  const handleWithdraw = async () => {
    // TODO: Call withdraw contract function
    alert('Withdrawal initiated!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold">My Work</h1>
        <p className="text-slate-400 mt-2">Manage your accepted jobs and earnings</p>
      </div>

      {/* Earnings Card */}
      {activeTab === 'earnings' && (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card">
            <div className="text-slate-400 text-sm mb-2">Total Earned</div>
            <div className="text-3xl font-bold text-primary-400 flex items-center space-x-2">
              <DollarSign className="w-8 h-8" />
              <span>{earnings.total} MAS</span>
            </div>
          </div>
          <div className="card">
            <div className="text-slate-400 text-sm mb-2">Withdrawable</div>
            <div className="text-3xl font-bold text-green-400 flex items-center space-x-2">
              <TrendingUp className="w-8 h-8" />
              <span>{earnings.withdrawable} MAS</span>
            </div>
          </div>
          <div className="card flex items-center justify-center">
            <button onClick={handleWithdraw} className="btn-primary w-full py-4">
              Withdraw Funds
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-700">
        {[
          { id: 'offers', label: 'Available Offers' },
          { id: 'inprogress', label: 'In Progress' },
          { id: 'submissions', label: 'Submissions' },
          { id: 'earnings', label: 'Earnings' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 font-semibold border-b-2 transition ${
              activeTab === tab.id
                ? 'border-primary-500 text-primary-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.length === 0 ? (
          <div className="card text-center py-12">
            <Briefcase className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No jobs found</h3>
            <p className="text-slate-400 mb-4">
              {activeTab === 'offers' ? 'Browse available jobs to get started' : 'No jobs in this category'}
            </p>
            {activeTab === 'offers' && (
              <Link to="/jobs" className="btn-primary inline-flex items-center space-x-2">
                <Briefcase className="w-5 h-5" />
                <span>Browse Jobs</span>
              </Link>
            )}
          </div>
        ) : (
          filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card hover:border-primary-500/50 transition cursor-pointer"
            >
              <Link to={`/jobs/${job.id}`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                    <div className="flex items-center space-x-6 text-sm text-slate-400">
                      <span className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4" />
                        <span>{job.payment} MAS</span>
                      </span>
                      <span className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>Due: {new Date(job.deadline).toLocaleDateString()}</span>
                      </span>
                      {job.client && (
                        <span className="font-mono">{job.client}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      job.status === 'InProgress' ? 'bg-blue-500/20 text-blue-400' :
                      job.status === 'Submitted' ? 'bg-yellow-500/20 text-yellow-400' :
                      job.status === 'Completed' ? 'bg-green-500/20 text-green-400' :
                      'bg-slate-700'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default FreelancerDashboard;



