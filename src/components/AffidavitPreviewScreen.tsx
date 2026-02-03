import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { Flat } from '../App';

interface AffidavitPreviewScreenProps {
  flat: Flat;
  onConfirm: () => void;
  onEdit: () => void;
}

export default function AffidavitPreviewScreen({ flat, onConfirm, onEdit }: AffidavitPreviewScreenProps) {
  const selectedItems = flat.items.filter(item => item.selected);
  const totalValue = selectedItems.reduce((sum, item) => sum + item.value, 0);
  const monthlyFee = selectedItems.reduce((sum, item) => sum + item.monthlyFee, 0);
  const today = new Date().toLocaleDateString('en-IN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      <div className="bg-white px-6 py-6 border-b border-slate-200 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onEdit} className="text-slate-600">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">Affidavit Preview</h1>
            <p className="text-sm text-slate-600">Review before proceeding</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden mb-6">
          <div className="bg-blue-600 px-6 py-4">
            <div className="flex items-center gap-3">
              <FileText size={24} className="text-white" />
              <div>
                <h2 className="font-bold text-white">Movable Asset Documentation</h2>
                <p className="text-blue-100 text-sm">FlatGuard Platform</p>
              </div>
            </div>
          </div>

          <div className="px-6 py-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-1">DECLARATION DATE</p>
              <p className="text-slate-900">{today}</p>
            </div>

            <div className="h-px bg-slate-200" />

            <div>
              <p className="text-xs font-semibold text-slate-600 mb-3">PROPERTY DETAILS</p>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-slate-600">Flat Name</p>
                  <p className="text-slate-900 font-medium">{flat.name}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Address</p>
                  <p className="text-slate-900">{flat.address}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Owner</p>
                  <p className="text-slate-900 font-medium">{flat.ownerName}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Tenants</p>
                  <p className="text-slate-900">{flat.studentNames.join(', ')}</p>
                </div>
              </div>
            </div>

            <div className="h-px bg-slate-200" />

            <div>
              <p className="text-xs font-semibold text-slate-600 mb-3">PROTECTED ITEMS</p>
              <div className="space-y-3">
                {selectedItems.map((item) => (
                  <div key={item.id} className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-slate-900">{item.name}</p>
                      <p className="font-bold text-slate-900">₹{item.value.toLocaleString('en-IN')}</p>
                    </div>
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Condition:</span> {item.condition}
                    </p>
                    <p className="text-xs text-blue-600 font-medium mt-1">
                      Monthly: ₹{item.monthlyFee}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-slate-200" />

            <div className="bg-slate-900 rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-400 text-sm">Total Item Value</p>
                <p className="text-white text-lg font-bold">₹{totalValue.toLocaleString('en-IN')}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-slate-400 text-sm">Monthly Subscription</p>
                <p className="text-blue-400 text-lg font-bold">₹{monthlyFee}/mo</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-amber-900 mb-2">IMPORTANT DISCLAIMERS</p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                <li>This is not insurance coverage</li>
                <li>Coverage limited to selected movable items only</li>
                <li>Normal wear and tear is excluded</li>
                <li>Platform provides documentation & structured resolution only</li>
                <li>No guaranteed compensation or claim payouts</li>
              </ul>
            </div>

            <div>
              <p className="text-xs text-slate-600 leading-relaxed">
                By proceeding, both parties acknowledge that this documentation serves as a record 
                of the current condition and value of the specified movable items. This agreement 
                is for documentation purposes and does not constitute an insurance policy or 
                guarantee of compensation.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onEdit}
          className="w-full bg-white text-slate-900 py-3 rounded-xl font-medium border-2 border-slate-300 active:scale-95 transition-transform mb-3"
        >
          Edit Items
        </button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4">
        <button
          onClick={onConfirm}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 active:scale-95 transition-transform"
        >
          Confirm & Proceed to Payment
        </button>
      </div>
    </div>
  );
}
