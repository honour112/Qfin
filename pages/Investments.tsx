import React from 'react';
import { TrendingUp, Users, AlertTriangle } from 'lucide-react';
import { Investment } from '../types';

const Investments: React.FC = () => {
  const opportunities: Investment[] = [
    {
      id: '1',
      title: 'Small Scale Maize Farm',
      category: 'Agriculture',
      riskLevel: 'Medium',
      returnRate: 15,
      minInvestment: 50,
      durationMonths: 6
    },
    {
      id: '2',
      title: 'Tech Hub Expansion',
      category: 'Tech',
      riskLevel: 'High',
      returnRate: 25,
      minInvestment: 200,
      durationMonths: 12
    },
    {
      id: '3',
      title: 'Local Retail Inventory',
      category: 'SME',
      riskLevel: 'Low',
      returnRate: 8,
      minInvestment: 20,
      durationMonths: 3
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
           <h1 className="text-3xl font-bold text-navy-900">Invest in African Growth</h1>
           <p className="mt-2 text-gray-600">Earn competitive returns by funding vetted SMEs and individuals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {opportunities.map((opp) => (
            <div key={opp.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-gray-100 flex flex-col">
              <div className="h-40 bg-gray-200 relative">
                 <img 
                   src={`https://picsum.photos/seed/${opp.id}/400/200`} 
                   alt={opp.title} 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded text-xs font-bold uppercase tracking-wide">
                    {opp.category}
                 </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                   <h3 className="text-lg font-bold text-navy-900">{opp.title}</h3>
                   <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                     opp.riskLevel === 'Low' ? 'bg-green-100 text-green-800' :
                     opp.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                     'bg-red-100 text-red-800'
                   }`}>
                     {opp.riskLevel} Risk
                   </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                   <div>
                      <p className="text-xs text-gray-500">Exp. Return</p>
                      <p className="text-xl font-bold text-brand-green">{opp.returnRate}%</p>
                   </div>
                   <div>
                      <p className="text-xs text-gray-500">Duration</p>
                      <p className="text-xl font-bold text-navy-900">{opp.durationMonths} Mo</p>
                   </div>
                </div>
                
                <div className="mt-auto">
                   <div className="flex justify-between text-sm text-gray-600 mb-2">
                     <span>Min. Investment</span>
                     <span className="font-semibold">K{opp.minInvestment}</span>
                   </div>
                   <button className="w-full bg-navy-900 text-white py-3 rounded-lg font-medium hover:bg-navy-800 transition-colors">
                      Invest Now
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-blue-50 border border-blue-100 rounded-xl p-6 flex items-start gap-4">
           <AlertTriangle className="h-6 w-6 text-blue-600 flex-shrink-0" />
           <div>
              <h4 className="font-bold text-blue-900">Risk Disclosure</h4>
              <p className="text-sm text-blue-800 mt-1">
                 Investments involve risk, including the possible loss of principal. Returns are estimated and not guaranteed. Please read the Key Information Document before investing.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Investments;