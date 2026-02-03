import React from 'react';
import { Download, FileText } from 'lucide-react';
import { Affidavit, Flat } from '../App';

interface DocumentsScreenProps {
  affidavits: Affidavit[];
  flats: Flat[];
}

export default function DocumentsScreen({ affidavits, flats }: DocumentsScreenProps) {
  const handleDownload = (affidavit: Affidavit) => {
    // Simulate PDF download
    console.log('Downloading affidavit:', affidavit.id);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white px-6 py-6 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">Documents</h1>
        <p className="text-slate-600 text-sm mt-1">{affidavits.length} {affidavits.length === 1 ? 'affidavit' : 'affidavits'} generated</p>
      </div>

      <div className="px-6 py-6">
        {affidavits.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No documents yet</h3>
            <p className="text-slate-600 text-sm">
              Affidavits will appear here after you complete a subscription
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {affidavits.map((affidavit) => {
              const flat = flats.find(f => f.id === affidavit.flatId);
              const itemCount = flat?.items.filter(i => i.selected).length || 0;

              return (
                <div
                  key={affidavit.id}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FileText size={24} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 mb-1">
                        {affidavit.flatName}
                      </h3>
                      <p className="text-sm text-slate-600">
                        Generated on {affidavit.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <p className="text-xs text-slate-600">Total Value</p>
                      <p className="text-sm font-semibold text-slate-900">
                        ₹{affidavit.totalValue.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="h-8 w-px bg-slate-200" />
                    <div className="flex-1">
                      <p className="text-xs text-slate-600">Monthly Fee</p>
                      <p className="text-sm font-semibold text-blue-600">
                        ₹{affidavit.monthlyFee}/mo
                      </p>
                    </div>
                    <div className="h-8 w-px bg-slate-200" />
                    <div className="flex-1">
                      <p className="text-xs text-slate-600">Items</p>
                      <p className="text-sm font-semibold text-slate-900">
                        {itemCount}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownload(affidavit)}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Download size={18} />
                    Download PDF
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
