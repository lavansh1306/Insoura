import React from 'react';
import { Shield, FileText, Users } from 'lucide-react';

interface LandingScreenProps {
  onNavigate: () => void;
}

export default function LandingScreen({ onNavigate }: LandingScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
          <Shield size={32} className="text-white" />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 text-center mb-3">
          FlatGuard
        </h1>
        
        <p className="text-lg text-slate-600 text-center mb-12 max-w-sm">
          Document and protect selected flat items with clarity.
        </p>

        <div className="w-full max-w-sm space-y-4 mb-12">
          <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText size={20} className="text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Clear Documentation</h3>
              <p className="text-sm text-slate-600">Item-specific records with condition notes and values</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users size={20} className="text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Both Parties Protected</h3>
              <p className="text-sm text-slate-600">Transparent agreements for owners and students</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield size={20} className="text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Limited Scope Coverage</h3>
              <p className="text-sm text-slate-600">Selected movable items only - not insurance</p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <button
            onClick={onNavigate}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 active:scale-95 transition-transform"
          >
            Get Started
          </button>
          
          <button
            onClick={onNavigate}
            className="w-full bg-white text-blue-600 py-4 rounded-xl font-semibold text-lg border-2 border-blue-600 active:scale-95 transition-transform"
          >
            Login
          </button>
        </div>
      </div>

      <div className="px-6 pb-8 text-center">
        <p className="text-xs text-slate-500 leading-relaxed">
          <span className="font-semibold">Important:</span> This is not insurance. Coverage limited to selected movable items. Normal wear & tear excluded. Platform provides documentation & structured resolution only.
        </p>
      </div>
    </div>
  );
}
