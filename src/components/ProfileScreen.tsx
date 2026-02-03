import React from 'react';
import { Phone, Home, LogOut, ChevronRight } from 'lucide-react';
import { User, Flat } from '../App';

interface ProfileScreenProps {
  user: User;
  flats: Flat[];
  onLogout: () => void;
}

export default function ProfileScreen({ user, flats, onLogout }: ProfileScreenProps) {
  const activeSubscriptions = flats.filter(f => f.subscriptionActive).length;
  const totalMonthly = flats
    .filter(f => f.subscriptionActive)
    .reduce((sum, flat) => {
      return sum + flat.items.reduce((itemSum, item) => 
        item.selected ? itemSum + item.monthlyFee : itemSum, 0
      );
    }, 0);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-blue-600 px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-blue-600">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white mb-1">{user.name}</h1>
            <p className="text-blue-100 text-sm capitalize">{user.role}</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <div className="flex items-center gap-2 mb-2">
            <Phone size={16} className="text-blue-100" />
            <p className="text-blue-100 text-sm">Phone Number</p>
          </div>
          <p className="text-white font-semibold">+91 {user.phone}</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-600 mb-3">SUBSCRIPTION</h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-600 text-sm">Active Subscriptions</p>
                <p className="text-2xl font-bold text-slate-900">{activeSubscriptions}</p>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-slate-600 text-sm">Monthly Payment</p>
                <p className="text-2xl font-bold text-blue-600">
                  ₹{user.role === 'owner' ? Math.ceil(totalMonthly / 2) : Math.floor(totalMonthly / 2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-600 mb-3">LINKED FLATS</h2>
          <div className="bg-white rounded-2xl border border-slate-200">
            {flats.length === 0 ? (
              <div className="p-5 text-center">
                <Home size={24} className="text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600 text-sm">No flats linked</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {flats.map((flat) => (
                  <div key={flat.id} className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Home size={20} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{flat.name}</p>
                      <p className="text-xs text-slate-600">{flat.address}</p>
                    </div>
                    <ChevronRight size={20} className="text-slate-400" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-600 mb-3">ACCOUNT</h2>
          <div className="space-y-3">
            <button className="w-full bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between active:scale-95 transition-transform">
              <span className="text-slate-900 font-medium">Privacy Policy</span>
              <ChevronRight size={20} className="text-slate-400" />
            </button>
            <button className="w-full bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between active:scale-95 transition-transform">
              <span className="text-slate-900 font-medium">Terms & Conditions</span>
              <ChevronRight size={20} className="text-slate-400" />
            </button>
            <button className="w-full bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between active:scale-95 transition-transform">
              <span className="text-slate-900 font-medium">Help & Support</span>
              <ChevronRight size={20} className="text-slate-400" />
            </button>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full bg-red-50 text-red-600 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 border-2 border-red-200 active:scale-95 transition-transform"
        >
          <LogOut size={20} />
          Logout
        </button>

        <div className="bg-slate-100 rounded-xl p-4">
          <p className="text-xs text-slate-600 text-center leading-relaxed">
            FlatGuard v1.0 • Made for student rentals in India
          </p>
        </div>
      </div>
    </div>
  );
}
