import React from 'react';
import { Plus, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { Flat } from '../App';

interface MyFlatsScreenProps {
  flats: Flat[];
  onAddFlat: () => void;
  onSelectFlat: (flat: Flat) => void;
}

export default function MyFlatsScreen({ flats, onAddFlat, onSelectFlat }: MyFlatsScreenProps) {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white px-6 py-6 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">My Flats</h1>
        <p className="text-slate-600 text-sm mt-1">{flats.length} {flats.length === 1 ? 'flat' : 'flats'} registered</p>
      </div>

      <div className="px-6 py-6">
        <button
          onClick={onAddFlat}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 active:scale-95 transition-transform mb-6"
        >
          <Plus size={20} />
          Add New Flat
        </button>

        {flats.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Plus size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No flats yet</h3>
            <p className="text-slate-600 text-sm">Add your first flat to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {flats.map((flat) => {
              const totalItems = flat.items.filter(i => i.selected).length;
              const totalValue = flat.items.reduce((sum, item) => item.selected ? sum + item.value : sum, 0);
              const monthlyFee = flat.items.reduce((sum, item) => item.selected ? sum + item.monthlyFee : sum, 0);

              return (
                <button
                  key={flat.id}
                  onClick={() => onSelectFlat(flat)}
                  className="w-full bg-white rounded-2xl p-4 shadow-sm border border-slate-200 active:scale-95 transition-transform text-left"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 mb-1">{flat.name}</h3>
                      <p className="text-sm text-slate-600">{flat.address}</p>
                    </div>
                    <ChevronRight size={20} className="text-slate-400 flex-shrink-0 mt-1" />
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2">
                      {flat.subscriptionActive ? (
                        <>
                          <CheckCircle size={16} className="text-green-600" />
                          <span className="text-xs font-medium text-green-600">Active</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle size={16} className="text-amber-600" />
                          <span className="text-xs font-medium text-amber-600">Inactive</span>
                        </>
                      )}
                    </div>
                    <div className="h-4 w-px bg-slate-200" />
                    <span className="text-xs text-slate-600">{totalItems} items protected</span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div>
                      <p className="text-xs text-slate-600">Total Value</p>
                      <p className="text-sm font-semibold text-slate-900">₹{totalValue.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-600">Monthly Fee</p>
                      <p className="text-sm font-semibold text-blue-600">₹{monthlyFee}/mo</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
