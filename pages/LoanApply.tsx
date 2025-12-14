import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, AlertCircle, ChevronRight, Zap, Globe, Shield, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const LoanApply: React.FC = () => {
  const [amount, setAmount] = useState(1000);
  const [duration, setDuration] = useState(3); // months
  const [reason, setReason] = useState('Business');
  const [submitted, setSubmitted] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Constants
  const interestRate = 0.05; // 5% per month
  const processingFee = 20;

  // Calculations
  const totalInterest = amount * interestRate * duration;
  const totalRepayment = amount + totalInterest + processingFee;
  const monthlyInstallment = totalRepayment / duration;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-10 w-10 text-brand-green" />
          </div>
          <h2 className="text-2xl font-bold text-navy-900 mb-2">Application Received!</h2>
          <p className="text-gray-600 mb-8">
            Your request for <span className="font-bold">K{amount}</span> is under review. You will receive an SMS and email notification within 15 minutes.
          </p>
          <Link to="/dashboard" className="w-full inline-block bg-navy-900 text-white font-bold py-3 rounded-xl hover:bg-navy-800 transition-colors">
            Return to My Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {!isHomePage && (
            <Link to="/dashboard" className="inline-flex items-center text-gray-500 hover:text-navy-900 mb-8">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to My Account
            </Link>
          )}

          {/* Collapsible Guide Section */}
          <div className="mb-8 bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden">
            <button 
              onClick={() => setIsGuideOpen(!isGuideOpen)}
              className="w-full flex justify-between items-center p-4 bg-blue-50/50 hover:bg-blue-50 transition-colors text-navy-900 font-medium"
            >
              <div className="flex items-center">
                <Info className="h-5 w-5 text-electric-500 mr-2" />
                <span>New Applicant Guide</span>
              </div>
              {isGuideOpen ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
            </button>
            
            {isGuideOpen && (
              <div className="p-4 border-t border-blue-100 bg-white text-sm text-gray-600 animate-in fade-in slide-in-from-top-1 duration-200">
                 <h4 className="font-semibold text-navy-900 mb-2">How it works:</h4>
                 <ol className="list-decimal list-inside space-y-1 mb-3 ml-1">
                   <li>Adjust the sliders to set your desired <strong>Amount</strong> and <strong>Duration</strong>.</li>
                   <li>Select the <strong>Purpose</strong> of your loan.</li>
                   <li>Review the <strong>Repayment Breakdown</strong> on the right (or below on mobile).</li>
                   <li>Click <strong>Submit Application</strong> for instant AI review.</li>
                 </ol>
                 <div className="bg-green-50 p-3 rounded-lg flex items-start">
                    <Zap className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                    <p className="text-green-800 text-xs"><strong>Pro Tip:</strong> Ensure your phone number matches your mobile money account for faster disbursement.</p>
                 </div>
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            
            {/* Form Section */}
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
              <h1 className="text-2xl font-bold text-navy-900 mb-6">Apply for a Loan</h1>
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Amount Slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">I want to borrow</label>
                    <span className="text-xl font-bold text-electric-500">K{amount}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="10000"
                    step="100"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-electric-500"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-2">
                    <span>K100</span>
                    <span>K10,000</span>
                  </div>
                </div>

                {/* Duration Slider */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-gray-700">Repayment Period</label>
                    <span className="text-lg font-bold text-navy-900">{duration} Months</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="12"
                    step="1"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-navy-900"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-2">
                    <span>1 Month</span>
                    <span>12 Months</span>
                  </div>
                </div>

                {/* Purpose */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Loan Purpose</label>
                  <select 
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="block w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:ring-electric-500 focus:border-electric-500"
                  >
                    <option>Business Expansion</option>
                    <option>Emergency</option>
                    <option>Education</option>
                    <option>Personal Use</option>
                    <option>Asset Purchase</option>
                  </select>
                </div>

                <div className="pt-4">
                   <button type="submit" className="w-full bg-electric-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center">
                      Submit Application <ChevronRight className="ml-2 h-5 w-5" />
                   </button>
                </div>

              </form>
            </div>

            {/* Breakdown / Estimate Section */}
            <div className="space-y-6">
              <div className="bg-navy-900 text-white rounded-2xl p-6 md:p-8 shadow-xl">
                 <h3 className="text-lg font-medium opacity-80 mb-6">Repayment Breakdown</h3>
                 
                 <div className="space-y-4 mb-8">
                   <div className="flex justify-between items-center border-b border-white/10 pb-4">
                     <span className="text-sm text-gray-300">Principal Amount</span>
                     <span className="font-semibold">K{amount.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between items-center border-b border-white/10 pb-4">
                     <span className="text-sm text-gray-300">Interest (5% p.m)</span>
                     <span className="font-semibold">K{totalInterest.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between items-center border-b border-white/10 pb-4">
                     <span className="text-sm text-gray-300">Processing Fee</span>
                     <span className="font-semibold">K{processingFee}</span>
                   </div>
                   <div className="flex justify-between items-center pt-2">
                     <span className="text-lg font-bold">Total Repayment</span>
                     <span className="text-xl font-bold text-brand-green">K{totalRepayment.toFixed(2)}</span>
                   </div>
                 </div>

                 <div className="bg-white/10 rounded-xl p-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-300 mb-1">Monthly Installment</p>
                      <p className="text-3xl font-bold">K{monthlyInstallment.toFixed(2)}</p>
                    </div>
                 </div>
              </div>

              <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex items-start">
                 <AlertCircle className="h-5 w-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5" />
                 <p className="text-sm text-orange-800">
                   <strong>Note:</strong> Early repayment is allowed at no extra cost. Late payments may attract a 2% daily penalty.
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Home Section: Why Choose Us */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900">Why Choose Qfin Africa?</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We are committed to providing the fastest and most reliable financial services across the continent.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-slate-50 rounded-2xl hover:shadow-xl transition-all duration-300 border border-slate-100 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="h-7 w-7 text-electric-500" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-navy-900">Instant Approval</h3>
              <p className="text-gray-600 leading-relaxed">
                Our AI-driven credit scoring system assesses your application in real-time, approving loans in minutes so you can access funds when you need them most.
              </p>
            </div>
            <div className="p-8 bg-slate-50 rounded-2xl hover:shadow-xl transition-all duration-300 border border-slate-100 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Globe className="h-7 w-7 text-brand-green" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-navy-900">Pan-African Service</h3>
              <p className="text-gray-600 leading-relaxed">
                We operate across 12 countries, allowing you to transact seamlessly in your local currency. Whether in Nairobi, Lagos, or Lusaka, we've got you covered.
              </p>
            </div>
            <div className="p-8 bg-slate-50 rounded-2xl hover:shadow-xl transition-all duration-300 border border-slate-100 transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-7 w-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-navy-900">Secure Payments</h3>
              <p className="text-gray-600 leading-relaxed">
                Your security is our priority. We use bank-grade encryption to ensure your personal data and financial transactions are always protected.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoanApply;