import React, { useState } from 'react';
import { ArrowLeft, Phone } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (phone: string, name: string) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [step, setStep] = useState<'phone' | 'otp' | 'name'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');

  const handleSendOTP = () => {
    if (phone.length === 10) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      setStep('name');
    }
  };

  const handleSubmit = () => {
    if (name.trim()) {
      onLogin(phone, name);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6">
        <button className="text-slate-600">
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="flex-1 px-6 py-8">
        <div className="max-w-sm mx-auto">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
            <Phone size={28} className="text-blue-600" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            {step === 'phone' && 'Enter your mobile number'}
            {step === 'otp' && 'Verify OTP'}
            {step === 'name' && 'What\'s your name?'}
          </h1>
          
          <p className="text-slate-600 mb-8">
            {step === 'phone' && 'We\'ll send you a verification code'}
            {step === 'otp' && `Code sent to +91 ${phone}`}
            {step === 'name' && 'Help us personalize your experience'}
          </p>

          {step === 'phone' && (
            <div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Mobile Number
                </label>
                <div className="flex items-center gap-3">
                  <div className="px-4 py-4 bg-slate-100 rounded-xl text-slate-700 font-medium">
                    +91
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    className="flex-1 px-4 py-4 bg-slate-100 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600 text-lg"
                    maxLength={10}
                  />
                </div>
              </div>

              <button
                onClick={handleSendOTP}
                disabled={phone.length !== 10}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:shadow-none active:scale-95 transition-transform"
              >
                Send OTP
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Enter 6-digit OTP
                </label>
                <input
                  type="tel"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  className="w-full px-4 py-4 bg-slate-100 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600 text-2xl tracking-widest text-center"
                  maxLength={6}
                />
              </div>

              <button
                onClick={handleVerifyOTP}
                disabled={otp.length !== 6}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:shadow-none active:scale-95 transition-transform mb-4"
              >
                Verify OTP
              </button>

              <button
                onClick={() => setStep('phone')}
                className="w-full text-blue-600 py-3 rounded-xl font-medium"
              >
                Change Number
              </button>
            </div>
          )}

          {step === 'name' && (
            <div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rajesh Kumar"
                  className="w-full px-4 py-4 bg-slate-100 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600 text-lg"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!name.trim()}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-600/30 disabled:opacity-50 disabled:shadow-none active:scale-95 transition-transform"
              >
                Continue
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
