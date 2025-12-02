import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Plus, Clock, CheckCircle, XCircle, DollarSign } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

const ClientDashboard: React.FC = () => {
  const { account, isConnected } = useWallet();
  const [jobs, setJobs] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'active' | 'pending' | 'completed' | 'disputes'>('active');

  useEffect(() => {
    if (!isConnected) return;
    // TODO: Fetch client's jobs from contract
    setJobs([
      {
        id: '1',
        title: 'Web3 Frontend Developer',
        status: 'InProgress',
        payment: '500',
        deadline: '2024-12-31',
      },
      {
        id: '2',
        title: 'Smart Contract Audit',
        status: 'Submitted',
        payment: '2000',
        deadline: '2024-12-25',
      },
    ]);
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
      case 'active':
        return job.status === 'Accepted' || job.status === 'InProgress';
      case 'pending':
        return job.status === 'Submitted' || job.status === 'Voting';
      case 'completed':
        return job.status === 'Completed';
      case 'disputes':
        return job.status === 'Disputed';
      default:
        return true;
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">My Jobs</h1>
          <p className="text-slate-400 mt-2">Manage your posted jobs</p>
        </div>
        <Link to="/jobs/create" className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Create Job</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-700">
        {[
          { id: 'active', label: 'Active', count: jobs.filter(j => j.status === 'Accepted' || j.status === 'InProgress').length },
          { id: 'pending', label: 'Pending Approval', count: jobs.filter(j => j.status === 'Submitted' || j.status === 'Voting').length },
          { id: 'completed', label: 'Completed', count: jobs.filter(j => j.status === 'Completed').length },
          { id: 'disputes', label: 'Disputes', count: jobs.filter(j => j.status === 'Disputed').length },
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
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.length === 0 ? (
          <div className="card text-center py-12">
            <Briefcase className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No jobs found</h3>
            <p className="text-slate-400 mb-4">Get started by creating your first job</p>
            <Link to="/jobs/create" className="btn-primary inline-flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Create Job</span>
            </Link>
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

export default ClientDashboard;



