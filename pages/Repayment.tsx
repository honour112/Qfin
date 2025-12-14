import React, { useState } from 'react';
import { CreditCard, Smartphone, Banknote, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Repayment: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<string>('card');
  const [amount, setAmount] = useState<string>('150.00');
  const [success, setSuccess] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSuccess(true), 1500); // Simulate API
  };

  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <CheckCircle className="h-24 w-24 text-brand-green mb-6" />
        <h2 className="text-3xl font-bold text-navy-900 mb-2">Payment Successful!</h2>
        <p className="text-gray-600 mb-8">Transaction ID: #TRX-8892-QA</p>
        <Link to="/dashboard" className="px-8 py-3 bg-navy-900 text-white rounded-full font-medium hover:bg-navy-800 transition-colors">
          Back to My Account
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-navy-900 px-6 py-8 text-white">
          <h2 className="text-2xl font-bold">Make a Repayment</h2>
          <p className="opacity-80 mt-1">Loan #LN-2024-001</p>
        </div>
        
        <form onSubmit={handlePay} className="p-6 md:p-8 space-y-8">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Amount to Pay (K)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="block w-full text-3xl font-bold border-b-2 border-gray-200 focus:border-electric-500 focus:outline-none py-2 text-navy-900"
              placeholder="0.00"
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-3">Select Payment Method</label>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               
               <button
                 type="button"
                 onClick={() => setSelectedMethod('card')}
                 className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${selectedMethod === 'card' ? 'border-electric-500 bg-blue-50 ring-1 ring-electric-500' : 'border-gray-200 hover:border-gray-300'}`}
               >
                 <CreditCard className={`h-8 w-8 mb-2 ${selectedMethod === 'card' ? 'text-electric-500' : 'text-gray-400'}`} />
                 <span className={`text-sm font-medium ${selectedMethod === 'card' ? 'text-navy-900' : 'text-gray-500'}`}>Card</span>
               </button>

               <button
                 type="button"
                 onClick={() => setSelectedMethod('mobile')}
                 className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${selectedMethod === 'mobile' ? 'border-electric-500 bg-blue-50 ring-1 ring-electric-500' : 'border-gray-200 hover:border-gray-300'}`}
               >
                 <Smartphone className={`h-8 w-8 mb-2 ${selectedMethod === 'mobile' ? 'text-electric-500' : 'text-gray-400'}`} />
                 <span className={`text-sm font-medium ${selectedMethod === 'mobile' ? 'text-navy-900' : 'text-gray-500'}`}>Mobile Money</span>
               </button>

               <button
                 type="button"
                 onClick={() => setSelectedMethod('bank')}
                 className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${selectedMethod === 'bank' ? 'border-electric-500 bg-blue-50 ring-1 ring-electric-500' : 'border-gray-200 hover:border-gray-300'}`}
               >
                 <Banknote className={`h-8 w-8 mb-2 ${selectedMethod === 'bank' ? 'text-electric-500' : 'text-gray-400'}`} />
                 <span className={`text-sm font-medium ${selectedMethod === 'bank' ? 'text-navy-900' : 'text-gray-500'}`}>Bank Transfer</span>
               </button>

             </div>
          </div>

          {selectedMethod === 'mobile' && (
            <div className="bg-slate-50 p-4 rounded-lg border border-gray-200">
               <label className="block text-xs font-medium text-gray-500 mb-1">M-Pesa / Mobile Number</label>
               <input type="tel" className="w-full bg-white border border-gray-300 rounded-md p-2" placeholder="+254..." />
            </div>
          )}

          <button type="submit" className="w-full bg-brand-green hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex justify-center items-center">
             Confirm Payment <ArrowRight className="ml-2 h-5 w-5" />
          </button>

        </form>
      </div>
    </div>
  );
};

export default Repayment;