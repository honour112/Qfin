import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Phone, ArrowRight, ShieldCheck } from 'lucide-react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate OTP step
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful login/signup
    // In a real app, you'd save token here
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
            <ShieldCheck className="h-12 w-12 text-electric-500" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-navy-900">
          {step === 'otp' ? 'Verify your identity' : isLogin ? 'Sign in to your account' : 'Create a new account'}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {step === 'otp' ? (
             `We sent a code to ${phone}`
          ) : (
            <>
              Or{' '}
              <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-electric-500 hover:text-electric-500">
                {isLogin ? 'start a 14-day free trial' : 'sign in to existing account'}
              </button>
            </>
          )}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          {step === 'form' ? (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {!isLogin && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="mt-1">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-electric-500 focus:border-electric-500 sm:text-sm"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="focus:ring-electric-500 focus:border-electric-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2 border"
                    placeholder="+254 7..."
                  />
                </div>
              </div>

              {isLogin && (
                <div>
                   <div className="flex items-center justify-between">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <div className="text-sm">
                        <a href="#" className="font-medium text-electric-500 hover:text-electric-500">
                        Forgot your password?
                        </a>
                    </div>
                   </div>
                  <div className="mt-1 relative rounded-md shadow-sm">
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                     </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      className="focus:ring-electric-500 focus:border-electric-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2 border"
                    />
                  </div>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-900"
                >
                  {isLogin ? 'Sign In' : 'Sign Up'}
                </button>
              </div>
            </form>
          ) : (
            <form className="space-y-6" onSubmit={handleVerifyOtp}>
              <div>
                 <label className="block text-sm font-medium text-gray-700 text-center mb-4">Enter 4-digit Code</label>
                 <div className="flex justify-between gap-2">
                    {[1, 2, 3, 4].map((i) => (
                        <input
                            key={i}
                            type="text"
                            maxLength={1}
                            className="w-14 h-14 text-center text-2xl border-2 border-gray-300 rounded-md focus:border-electric-500 focus:ring-0"
                        />
                    ))}
                 </div>
              </div>
              <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green"
                >
                  Verify & Continue <ArrowRight className="ml-2 h-4 w-4" />
              </button>
              <div className="text-center">
                  <button type="button" onClick={() => setStep('form')} className="text-sm text-gray-500 hover:text-navy-900">Change Phone Number</button>
              </div>
            </form>
          )}

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Secure & Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;