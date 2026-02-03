import React from 'react';
import { Home, FileText, CheckCircle, AlertCircle, Plus } from 'lucide-react';
import { User, Flat, Affidavit } from '../App';

interface DashboardScreenProps {
  user: User;
  flats: Flat[];
  affidavits: Affidavit[];
  onNavigate: (screen: string) => void;
}

export default function DashboardScreen({ user, flats, affidavits, onNavigate }: DashboardScreenProps) {
  const activeFlats = flats.filter(f => f.subscriptionActive);
  const totalMonthlyFee = activeFlats.reduce((sum, flat) => {
    return sum + flat.items.reduce((itemSum, item) => item.selected ? itemSum + item.monthlyFee : itemSum, 0);
  }, 0);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-blue-600 px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-blue-100 text-sm mb-1">Welcome back,</p>
            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
          </div>
          <div className="px-4 py-2 bg-blue-500 rounded-full">
            <p className="text-white text-xs font-medium capitalize">{user.role}</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <p className="text-blue-100 text-sm mb-1">Monthly Subscription</p>
          <p className="text-3xl font-bold text-white">₹{totalMonthlyFee}</p>
          <p className="text-blue-100 text-xs mt-1">{activeFlats.length} active {activeFlats.length === 1 ? 'flat' : 'flats'}</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate('flats')}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 active:scale-95 transition-transform"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
              <Home size={20} className="text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{flats.length}</p>
            <p className="text-sm text-slate-600">My Flats</p>
          </button>

          <button
            onClick={() => onNavigate('documents')}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 active:scale-95 transition-transform"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
              <FileText size={20} className="text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mb-1">{affidavits.length}</p>
            <p className="text-sm text-slate-600">Affidavits</p>
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Recent Flats</h2>
            <button
              onClick={() => onNavigate('add-flat')}
              className="text-blue-600 text-sm font-medium flex items-center gap-1"
            >
              <Plus size={16} />
              Add Flat
            </button>
          </div>

          {flats.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Home size={24} className="text-slate-400" />
              </div>
              <p className="text-slate-600 text-sm mb-4">No flats added yet</p>
              <button
                onClick={() => onNavigate('add-flat')}
                className="px-6 py-2 bg-blue-600 text-white rounded-xl font-medium text-sm active:scale-95 transition-transform"
              >
                Add Your First Flat
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {flats.slice(0, 3).map((flat) => (
                <div key={flat.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="flex-1">
                    <h3 className="font-medium text-slate-900">{flat.name}</h3>
                    <p className="text-xs text-slate-600 mt-0.5">{flat.address}</p>
                  </div>
                  {flat.subscriptionActive ? (
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <p className="text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold text-amber-900">Reminder:</span> This is not insurance. Coverage is limited to selected movable items only. Normal wear & tear is excluded.
          </p>
        </div>
      </div>
    </div>
  );
}
