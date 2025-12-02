import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, DollarSign, User, CheckCircle, XCircle, Upload, AlertCircle } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

const JobDetail: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const { account, isConnected, userProfile } = useWallet();
  const navigate = useNavigate();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submissionCID, setSubmissionCID] = useState('');

  useEffect(() => {
    // TODO: Fetch job from contract
    setTimeout(() => {
      setJob({
        id: jobId,
        title: 'Web3 Frontend Developer Needed',
        description: 'Looking for an experienced React developer to build a DeFi dashboard with Web3 integration...',
        client: '0x1234...5678',
        freelancer: null,
        totalPayment: '500',
        deadline: '2024-12-31',
        status: 'Posted',
        createdAt: '2024-01-15',
        submissionCID: '',
      });
      setLoading(false);
    }, 1000);
  }, [jobId]);

  const handleAccept = async () => {
    // TODO: Call acceptJob contract function
    alert('Job accepted!');
  };

  const handleSubmit = async () => {
    if (!submissionCID) {
      alert('Please enter a submission CID');
      return;
    }
    // TODO: Upload to IPFS and call submitWork
    alert('Work submitted!');
  };

  const isClient = job?.client === account?.address;
  const isFreelancer = job?.freelancer === account?.address;
  const canAccept = isConnected && !job?.freelancer && job?.status === 'Posted';
  const canSubmit = isFreelancer && job?.status === 'Accepted' || job?.status === 'InProgress';

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!job) {
    return <div className="text-center py-12">Job not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold">{job.title}</h1>
            <div className="flex items-center space-x-4 mt-2 text-slate-400">
              <span className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span className="font-mono">{job.client}</span>
              </span>
              <span className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Due: {new Date(job.deadline).toLocaleDateString()}</span>
              </span>
            </div>
          </div>
          <span className={`px-4 py-2 rounded-full font-semibold ${
            job.status === 'Posted' ? 'bg-green-500/20 text-green-400' :
            job.status === 'Accepted' ? 'bg-blue-500/20 text-blue-400' :
            job.status === 'Completed' ? 'bg-primary-500/20 text-primary-400' :
            'bg-slate-700'
          }`}>
            {job.status}
          </span>
        </div>

        <div className="pt-4 border-t border-slate-700">
          <h2 className="text-2xl font-bold mb-4">Description</h2>
          <p className="text-slate-300 whitespace-pre-wrap">{job.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-slate-700">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="text-slate-400 text-sm mb-1">Payment</div>
            <div className="text-2xl font-bold text-primary-400 flex items-center space-x-2">
              <DollarSign className="w-6 h-6" />
              <span>{job.totalPayment} MAS</span>
            </div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="text-slate-400 text-sm mb-1">Deadline</div>
            <div className="text-xl font-semibold">{new Date(job.deadline).toLocaleDateString()}</div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <div className="text-slate-400 text-sm mb-1">Status</div>
            <div className="text-xl font-semibold">{job.status}</div>
          </div>
        </div>
      </div>

      {/* Action Card */}
      {isConnected && (
        <div className="card space-y-4">
          <h2 className="text-2xl font-bold">Actions</h2>
          
          {canAccept && (
            <button onClick={handleAccept} className="w-full btn-primary py-4">
              Accept Job
            </button>
          )}

          {canSubmit && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Submission CID</label>
                <div className="relative">
                  <Upload className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={submissionCID}
                    onChange={(e) => setSubmissionCID(e.target.value)}
                    placeholder="Enter IPFS CID or upload file"
                    className="input-field pl-12"
                  />
                </div>
              </div>
              <button onClick={handleSubmit} className="w-full btn-primary py-4">
                Submit Work
              </button>
            </div>
          )}

          {isClient && job.status === 'Submitted' && (
            <div className="space-y-4">
              <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 text-yellow-400 mb-2">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-semibold">Work Submitted</span>
                </div>
                <p className="text-sm text-slate-300">
                  The freelancer has submitted their work. DAO voting will begin automatically.
                </p>
              </div>
              <button className="w-full btn-secondary py-4">
                Open Dispute
              </button>
            </div>
          )}

          {!canAccept && !canSubmit && !isClient && (
            <p className="text-slate-400 text-center py-4">
              {job.freelancer ? 'This job has been accepted by another freelancer' : 'No actions available'}
            </p>
          )}
        </div>
      )}

      {/* Timeline */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Timeline</h2>
        <div className="space-y-4">
          <div className="flex items-start space-x-4">
            <CheckCircle className="w-6 h-6 text-green-400 mt-1" />
            <div>
              <div className="font-semibold">Job Created</div>
              <div className="text-sm text-slate-400">{new Date(job.createdAt).toLocaleString()}</div>
            </div>
          </div>
          {job.freelancer && (
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-blue-400 mt-1" />
              <div>
                <div className="font-semibold">Job Accepted</div>
                <div className="text-sm text-slate-400">By {job.freelancer}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetail;



