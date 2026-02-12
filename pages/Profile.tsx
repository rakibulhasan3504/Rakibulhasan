
import React from 'react';
import { ICONS } from '../constants';

interface ProfileProps {
  onBack: () => void;
}

const ProfileInfoItem: React.FC<{ label: string; value: string; icon: string }> = ({ label, value, icon }) => (
  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
      <span className="text-xl">{icon}</span>
    </div>
    <div>
      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{label}</p>
      <p className="text-lg font-medium text-white">{value}</p>
    </div>
  </div>
);

const Profile: React.FC<ProfileProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen flex flex-col animate-in fade-in zoom-in-95 duration-500">
      {/* Custom Header */}
      <nav className="p-4 flex items-center glass-card sticky top-0 z-50">
        <button 
          onClick={onBack}
          className="p-2 rounded-xl hover:bg-white/10 transition-colors text-white"
        >
          {ICONS.BACK}
        </button>
        <h1 className="ml-4 text-xl font-bold text-white">Creator Profile</h1>
      </nav>

      <div className="flex-1 max-w-2xl mx-auto w-full p-6 pb-20">
        {/* Main Profile Card */}
        <div className="glass-card rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          {/* Header background decoration */}
          <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 opacity-40"></div>
          
          <div className="px-6 pb-10 -mt-16 text-center">
            <div className="inline-block relative">
              <div className="w-32 h-32 rounded-full border-4 border-slate-950 overflow-hidden shadow-xl bg-slate-800">
                <img 
                  src="https://picsum.photos/seed/rakib/300/300" 
                  alt="Rakibul Hasan" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-2 border-slate-950 rounded-full"></div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-white">Rakibul Hasan</h2>
            <p className="text-blue-400 font-medium">App Developer & Creator</p>

            <div className="mt-8 grid grid-cols-1 gap-4 text-left">
              <ProfileInfoItem label="Religion" value="Islam" icon="🌙" />
              <ProfileInfoItem label="Sex" value="Male" icon="♂️" />
              <ProfileInfoItem label="Date of Birth" value="10.12.1998" icon="📅" />
              <ProfileInfoItem label="Blood Group" value="O+" icon="🩸" />
              <ProfileInfoItem label="Nationality" value="Bangladeshi" icon="🇧🇩" />
              <ProfileInfoItem label="Height" value="5 feet 1 inch" icon="📏" />
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm leading-relaxed px-4">
            "Professional quality is my standard. I strive to create experiences that are not only functional but also visually stunning."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
