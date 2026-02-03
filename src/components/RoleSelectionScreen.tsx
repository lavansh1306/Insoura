import React from 'react';
import { Home, GraduationCap } from 'lucide-react';

interface RoleSelectionScreenProps {
  onRoleSelect: (role: 'owner' | 'student') => void;
}

export default function RoleSelectionScreen({ onRoleSelect }: RoleSelectionScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col px-6 py-12">
      <div className="max-w-sm mx-auto w-full flex-1 flex flex-col justify-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Select your role
        </h1>
        
        <p className="text-slate-600 mb-8">
          Choose how you'll be using FlatGuard
        </p>

        <div className="space-y-4 mb-6">
          <button
            onClick={() => onRoleSelect('owner')}
            className="w-full p-6 bg-white border-2 border-slate-200 rounded-2xl hover:border-blue-600 hover:bg-blue-50 active:scale-95 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                <Home size={24} className="text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-slate-900 mb-1 text-lg">Flat Owner</h3>
                <p className="text-sm text-slate-600">
                  I own a flat and want to protect my movable assets
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => onRoleSelect('student')}
            className="w-full p-6 bg-white border-2 border-slate-200 rounded-2xl hover:border-blue-600 hover:bg-blue-50 active:scale-95 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                <GraduationCap size={24} className="text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold text-slate-900 mb-1 text-lg">Student / Tenant</h3>
                <p className="text-sm text-slate-600">
                  I'm renting a flat and want clear documentation
                </p>
              </div>
            </div>
          </button>
        </div>

        <div className="p-4 bg-blue-50 rounded-xl">
          <p className="text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold">Note:</span> Both parties can be linked to the same flat. The subscription is paid by both owner and student.
          </p>
        </div>
      </div>
    </div>
  );
}
