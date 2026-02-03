import React from 'react';
import { CheckCircle, Download, Home } from 'lucide-react';

interface SuccessScreenProps {
  onDownload: () => void;
  onDashboard: () => void;
}

export default function SuccessScreen({ onDownload, onDashboard }: SuccessScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <div className="max-w-sm w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-600" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-3">
          Subscription Activated!
        </h1>

        <p className="text-slate-600 mb-8">
          Your affidavit has been generated successfully. You can download it anytime from the Documents section.
        </p>

        <div className="space-y-3 mb-8">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="font-semibold text-slate-900 text-sm mb-1">Payment Confirmed</p>
                <p className="text-xs text-slate-600">Your subscription is now active</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <CheckCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="font-semibold text-slate-900 text-sm mb-1">Affidavit Generated</p>
                <p className="text-xs text-slate-600">Documentation ready for download</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <CheckCircle size={20} className="text-slate-600 flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="font-semibold text-slate-900 text-sm mb-1">Items Protected</p>
                <p className="text-xs text-slate-600">Coverage is now in effect</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onDownload}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <Download size={20} />
            Download Affidavit
          </button>

          <button
            onClick={onDashboard}
            className="w-full bg-white text-slate-900 py-4 rounded-xl font-semibold text-lg border-2 border-slate-300 active:scale-95 transition-transform flex items-center justify-center gap-2"
          >
            <Home size={20} />
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
