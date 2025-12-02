import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Briefcase, Star, TrendingUp, Edit2 } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

const Profile: React.FC = () => {
  const { address } = useParams<{ address: string }>();
  const { account, userProfile, updateProfile } = useWallet();
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({
    jobsCompleted: 0,
    reputation: 0,
    totalEarned: '0',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ name: '', bio: '' });

  const isOwnProfile = address === account?.address;

  useEffect(() => {
    // TODO: Fetch profile from contract
    if (isOwnProfile && userProfile) {
      setProfile(userProfile);
      setEditData({ name: userProfile.name, bio: userProfile.bio });
    } else {
      // Fetch other user's profile
      setProfile({
        name: 'John Doe',
        bio: 'Experienced Web3 developer...',
        role: 'freelancer',
        address: address,
      });
    }
    setStats({
      jobsCompleted: 12,
      reputation: 95,
      totalEarned: '2500',
    });
  }, [address, account, userProfile, isOwnProfile]);

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  if (!profile) {
    return <div className="text-center py-12">Loading profile...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <div>
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="input-field"
                  />
                  <textarea
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    className="input-field"
                    rows={3}
                  />
                  <div className="flex space-x-2">
                    <button onClick={handleSave} className="btn-primary">
                      Save
                    </button>
                    <button onClick={() => setIsEditing(false)} className="btn-secondary">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-4xl font-bold mb-2">{profile.name}</h1>
                  <p className="text-slate-400 mb-4">{profile.bio}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="font-mono text-slate-400">{profile.address}</span>
                    <span className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full">
                      {profile.role}
                    </span>
                  </div>
                  {isOwnProfile && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="mt-4 btn-secondary flex items-center space-x-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span>Edit Profile</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="inline-flex p-4 bg-primary-600/20 rounded-full mb-4">
            <Briefcase className="w-8 h-8 text-primary-400" />
          </div>
          <div className="text-3xl font-bold text-primary-400">{stats.jobsCompleted}</div>
          <div className="text-slate-400 mt-2">Jobs Completed</div>
        </div>
        <div className="card text-center">
          <div className="inline-flex p-4 bg-yellow-500/20 rounded-full mb-4">
            <Star className="w-8 h-8 text-yellow-400" />
          </div>
          <div className="text-3xl font-bold text-yellow-400">{stats.reputation}</div>
          <div className="text-slate-400 mt-2">Reputation Score</div>
        </div>
        <div className="card text-center">
          <div className="inline-flex p-4 bg-green-500/20 rounded-full mb-4">
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400">{stats.totalEarned} MAS</div>
          <div className="text-slate-400 mt-2">Total Earned</div>
        </div>
      </div>

      {/* Job History */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Job History</h2>
        <div className="space-y-4">
          {/* TODO: Fetch and display job history */}
          <p className="text-slate-400 text-center py-8">No job history available</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;



