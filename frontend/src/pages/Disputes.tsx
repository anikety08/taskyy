import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Vote, Clock, CheckCircle, XCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

const Disputes: React.FC = () => {
  const { account, isConnected } = useWallet();
  const [disputes, setDisputes] = useState<any[]>([]);
  const [stake, setStake] = useState('0');
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null);

  useEffect(() => {
    if (!isConnected) return;
    // TODO: Fetch disputes and stake from contract
    setDisputes([
      {
        id: '1',
        jobId: '1',
        jobTitle: 'Web3 Frontend Developer',
        reason: 'Work quality does not meet requirements',
        votesFor: 150,
        votesAgainst: 50,
        votingEndAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        resolved: false,
      },
    ]);
    setStake('100');
  }, [isConnected, account]);

  const handleVote = async (disputeId: string, side: 'for' | 'against') => {
    // TODO: Call vote contract function
    alert(`Voted ${side} on dispute ${disputeId}`);
  };

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Please connect your wallet</h2>
        <p className="text-slate-400">You need to be connected to view disputes</p>
      </div>
    );
  }

  const hasVotingPower = parseFloat(stake) > 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Dispute Center</h1>
          <p className="text-slate-400 mt-2">Vote on job disputes and approvals</p>
        </div>
        {hasVotingPower && (
          <div className="card bg-primary-600/20 border-primary-500/50">
            <div className="text-sm text-slate-400 mb-1">Your Voting Power</div>
            <div className="text-2xl font-bold text-primary-400">{stake} MAS</div>
          </div>
        )}
      </div>

      {!hasVotingPower && (
        <div className="card bg-yellow-500/10 border-yellow-500/50">
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-6 h-6 text-yellow-400" />
            <div>
              <h3 className="font-semibold text-yellow-400">No Voting Power</h3>
              <p className="text-sm text-slate-300 mt-1">
                Stake tokens to participate in DAO voting
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {disputes.length === 0 ? (
          <div className="card text-center py-12">
            <Vote className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">No active disputes</h3>
            <p className="text-slate-400">All disputes have been resolved</p>
          </div>
        ) : (
          disputes.map((dispute, index) => (
            <motion.div
              key={dispute.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{dispute.jobTitle}</h3>
                  <p className="text-slate-400 mb-4">{dispute.reason}</p>
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-semibold">{dispute.votesFor} For</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <XCircle className="w-4 h-4 text-red-400" />
                      <span className="text-red-400 font-semibold">{dispute.votesAgainst} Against</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span>Ends: {new Date(dispute.votingEndAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                {!dispute.resolved && (
                  <span className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold">
                    Active
                  </span>
                )}
              </div>

              {!dispute.resolved && hasVotingPower && (
                <div className="flex space-x-4 pt-4 border-t border-slate-700">
                  <button
                    onClick={() => handleVote(dispute.id, 'for')}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span>Vote For</span>
                  </button>
                  <button
                    onClick={() => handleVote(dispute.id, 'against')}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                  >
                    <XCircle className="w-5 h-5 inline mr-2" />
                    Vote Against
                  </button>
                </div>
              )}

              {dispute.resolved && (
                <div className="pt-4 border-t border-slate-700">
                  <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 text-green-400">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Resolved</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default Disputes;



