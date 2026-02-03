import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Smartphone } from 'lucide-react';
import { Flat, User } from '../App';

interface SubscriptionPaymentScreenProps {
  flat: Flat;
  user: User;
  onPaymentSuccess: () => void;
  onBack: () => void;
}

export default function SubscriptionPaymentScreen({ 
  flat, 
  user, 
  onPaymentSuccess, 
  onBack 
}: SubscriptionPaymentScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [processing, setProcessing] = useState(false);

  const selectedItems = flat.items.filter(item => item.selected);
  const monthlyFee = selectedItems.reduce((sum, item) => sum + item.monthlyFee, 0);
  const userShare = user.role === 'owner' ? Math.ceil(monthlyFee / 2) : Math.floor(monthlyFee / 2);

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      <div className="bg-white px-6 py-6 border-b border-slate-200 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="text-slate-600" disabled={processing}>
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">Payment</h1>
            <p className="text-sm text-slate-600">Complete your subscription</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="bg-blue-600 rounded-2xl p-6 text-white">
          <p className="text-blue-100 text-sm mb-1">Your Monthly Share</p>
          <p className="text-4xl font-bold mb-4">₹{userShare}</p>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-blue-100">Total Monthly</span>
              <span className="font-semibold">₹{monthlyFee}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-blue-200">Owner pays</span>
              <span>₹{Math.ceil(monthlyFee / 2)}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-blue-200">Student pays</span>
              <span>₹{Math.floor(monthlyFee / 2)}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900 mb-3">Items Covered</h3>
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
            {selectedItems.map((item) => (
              <div key={item.id} className="px-4 py-3 flex items-center justify-between">
                <span className="text-slate-700">{item.name}</span>
                <span className="text-sm font-medium text-slate-900">
                  ₹{item.value.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900 mb-3">Payment Method</h3>
          <div className="space-y-3">
            <button
              onClick={() => setPaymentMethod('upi')}
              className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${
                paymentMethod === 'upi'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'upi' ? 'border-blue-600' : 'border-slate-300'
              }`}>
                {paymentMethod === 'upi' && (
                  <div className="w-3 h-3 rounded-full bg-blue-600" />
                )}
              </div>
              <Smartphone size={20} className="text-slate-600" />
              <span className="font-medium text-slate-900">UPI</span>
            </button>

            <button
              onClick={() => setPaymentMethod('card')}
              className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${
                paymentMethod === 'card'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'card' ? 'border-blue-600' : 'border-slate-300'
              }`}>
                {paymentMethod === 'card' && (
                  <div className="w-3 h-3 rounded-full bg-blue-600" />
                )}
              </div>
              <CreditCard size={20} className="text-slate-600" />
              <span className="font-medium text-slate-900">Debit / Credit Card</span>
            </button>

            <button
              onClick={() => setPaymentMethod('netbanking')}
              className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${
                paymentMethod === 'netbanking'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                paymentMethod === 'netbanking' ? 'border-blue-600' : 'border-slate-300'
              }`}>
                {paymentMethod === 'netbanking' && (
                  <div className="w-3 h-3 rounded-full bg-blue-600" />
                )}
              </div>
              <CreditCard size={20} className="text-slate-600" />
              <span className="font-medium text-slate-900">Net Banking</span>
            </button>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold">Note:</span> This is a shared subscription. Both owner 
            and student must complete their respective payments for the subscription to activate.
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4">
        <button
          onClick={handlePayment}
          disabled={processing}
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 disabled:opacity-50 active:scale-95 transition-transform"
        >
          {processing ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processing...
            </span>
          ) : (
            `Pay ₹${userShare} & Activate`
          )}
        </button>
      </div>
    </div>
  );
}
