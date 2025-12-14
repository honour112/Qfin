import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { CreditCard, TrendingUp, AlertCircle, Plus, DollarSign, Activity } from 'lucide-react';
import { getFinancialAdvice } from '../services/geminiService';

const Dashboard: React.FC = () => {
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  // Mock Data
  const loanData = [
    { name: 'Paid', value: 65, color: '#10b981' }, // brand-green
    { name: 'Remaining', value: 35, color: '#e2e8f0' },
  ];

  const creditHistory = [
    { month: 'Jan', score: 650 },
    { month: 'Feb', score: 680 },
    { month: 'Mar', score: 675 },
    { month: 'Apr', score: 710 },
    { month: 'May', score: 725 },
  ];

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!aiQuery.trim()) return;
    setLoadingAi(true);
    setAiResponse('');
    
    const response = await getFinancialAdvice(aiQuery);
    setAiResponse(response);
    setLoadingAi(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-navy-900 pt-8 pb-20 rounded-b-[3rem] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-white">
          <div>
            <h1 className="text-2xl font-bold">Hello, Alex 👋</h1>
            <p className="opacity-80">Welcome back to your financial hub.</p>
          </div>
          <div className="flex items-center space-x-3">
             <button 
               onClick={() => setAiModalOpen(true)}
               className="bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-sm transition-colors"
               title="Ask AI Advisor"
             >
                <Activity className="h-6 w-6 text-brand-green" />
             </button>
             <div className="bg-white/10 p-2 rounded-full">
                <div className="w-8 h-8 rounded-full bg-electric-500 flex items-center justify-center font-bold">A</div>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        
        {/* Main Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Active Loan Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-electric-500">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-gray-500 text-sm font-medium uppercase">Active Loan</p>
                <h3 className="text-2xl font-bold text-navy-900">K1,500.00</h3>
              </div>
              <span className="px-2 py-1 bg-blue-50 text-electric-500 text-xs rounded-full font-bold uppercase tracking-wide">
                Active
              </span>
            </div>
            
            <div className="mb-4">
               <div className="flex justify-between text-sm mb-1">
                 <span className="text-gray-600">Repayment Progress</span>
                 <span className="font-bold text-navy-900">65%</span>
               </div>
               <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-electric-500 h-2.5 rounded-full" style={{ width: '65%' }}></div>
               </div>
            </div>

            <div className="flex justify-between items-center text-sm">
               <div className="text-gray-500">Due: <span className="text-navy-900 font-medium">Oct 24, 2024</span></div>
               <Link to="/repay" className="text-electric-500 font-medium hover:underline">Pay Now</Link>
            </div>
          </div>

          {/* Credit Limit / Status */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-brand-green">
             <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-gray-500 text-sm font-medium uppercase">Credit Limit</p>
                <h3 className="text-2xl font-bold text-navy-900">K5,000.00</h3>
              </div>
              <div className="bg-green-100 p-2 rounded-full">
                 <TrendingUp className="h-5 w-5 text-brand-green" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Good job! Your repayment history has unlocked a higher limit.
            </p>
            <Link to="/apply" className="w-full block text-center py-2 rounded-lg bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors">
               Apply for New Loan
            </Link>
          </div>

          {/* Investments */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
             <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-gray-500 text-sm font-medium uppercase">Investments</p>
                <h3 className="text-2xl font-bold text-navy-900">K340.50</h3>
              </div>
              <div className="bg-purple-100 p-2 rounded-full">
                 <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center text-green-600 text-sm font-medium mb-6">
               <TrendingUp className="h-4 w-4 mr-1" /> +12.5% this month
            </div>
            <Link to="/invest" className="w-full block text-center py-2 rounded-lg border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
               View Portfolio
            </Link>
          </div>
        </div>

        {/* Charts & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Repayment Breakdown */}
            <div className="bg-white p-6 rounded-2xl shadow-sm lg:col-span-1">
                <h3 className="text-lg font-bold text-navy-900 mb-4">Repayment Tracker</h3>
                <div className="h-64 relative">
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={loanData}
                         cx="50%"
                         cy="50%"
                         innerRadius={60}
                         outerRadius={80}
                         fill="#8884d8"
                         paddingAngle={5}
                         dataKey="value"
                       >
                         {loanData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                         ))}
                       </Pie>
                     </PieChart>
                   </ResponsiveContainer>
                   <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-3xl font-bold text-navy-900">65%</span>
                      <span className="text-xs text-gray-500 uppercase">Paid</span>
                   </div>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                   <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-brand-green mr-2"></div>
                      <span className="text-sm text-gray-600">Paid: K975</span>
                   </div>
                   <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-slate-200 mr-2"></div>
                      <span className="text-sm text-gray-600">Left: K525</span>
                   </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-2xl shadow-sm lg:col-span-2">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-lg font-bold text-navy-900">Recent Transactions</h3>
                 <button className="text-sm text-electric-500 font-medium">View All</button>
               </div>
               
               <div className="space-y-4">
                  {[
                    { id: 1, title: 'Loan Repayment', date: 'Oct 12, 2024', amount: '-K150.00', status: 'Success', icon: CreditCard, color: 'text-navy-900' },
                    { id: 2, title: 'Loan Disbursement', date: 'Sep 28, 2024', amount: '+K1,500.00', status: 'Success', icon: Plus, color: 'text-brand-green' },
                    { id: 3, title: 'Investment - AgriFund', date: 'Sep 15, 2024', amount: '-K200.00', status: 'Pending', icon: TrendingUp, color: 'text-orange-500' },
                  ].map((item) => (
                     <div key={item.id} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors border border-gray-100">
                        <div className="flex items-center">
                           <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                              <item.icon className="h-5 w-5 text-gray-600" />
                           </div>
                           <div>
                              <p className="font-semibold text-navy-900">{item.title}</p>
                              <p className="text-xs text-gray-500">{item.date}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className={`font-bold ${item.color === 'text-brand-green' ? 'text-green-600' : 'text-navy-900'}`}>{item.amount}</p>
                           <p className="text-xs text-gray-500">{item.status}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
        </div>
      </div>

      {/* AI Modal */}
      {aiModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-navy-900 p-4 flex justify-between items-center">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Activity className="h-5 w-5 text-brand-green" /> Qfin AI Advisor
              </h3>
              <button onClick={() => setAiModalOpen(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <div className="p-6 h-80 overflow-y-auto bg-slate-50">
               {aiResponse ? (
                 <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-gray-800 text-sm leading-relaxed">
                   <p className="font-semibold text-navy-900 mb-2">Advisor:</p>
                   {aiResponse}
                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center h-full text-gray-400">
                   <Activity className="h-12 w-12 mb-2 opacity-20" />
                   <p className="text-sm">Ask me about loans, savings, or investing.</p>
                 </div>
               )}
            </div>
            <div className="p-4 border-t border-gray-100 bg-white">
               <form onSubmit={handleAiAsk} className="flex gap-2">
                  <input 
                    type="text" 
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="E.g. How do I improve my credit score?" 
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-electric-500"
                  />
                  <button 
                    type="submit" 
                    disabled={loadingAi}
                    className="bg-electric-500 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-blue-600 disabled:opacity-50"
                  >
                    {loadingAi ? '...' : 'Ask'}
                  </button>
               </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;