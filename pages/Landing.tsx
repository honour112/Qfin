import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Zap, Globe, Shield, ArrowRight } from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/1920/1080')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-24 pb-32">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Get Fast, Flexible Loans <br className="hidden md:block" />
              <span className="text-electric-500">100% Online</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Qfin Africa provides instant financial solutions for your personal and business needs. No paperwork, no queues, just instant credit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/apply"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-navy-900 bg-brand-green hover:bg-emerald-400 transition-colors md:text-lg"
              >
                Apply Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/invest"
                className="inline-flex items-center justify-center px-8 py-3 border border-white text-base font-medium rounded-full text-white hover:bg-white hover:text-navy-900 transition-colors md:text-lg"
              >
                Start Investing
              </Link>
            </div>
          </div>
        </div>
        {/* Decorative wave */}
        <div className="absolute bottom-0 w-full">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="fill-white">
             <path fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
           </svg>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-900">Why Choose Qfin?</h2>
            <p className="mt-4 text-gray-600">We make finance simple, transparent, and accessible.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-xl transition-shadow border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-electric-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-navy-900">Instant Approval</h3>
              <p className="text-gray-600">Our AI-driven credit scoring system approves your loan in minutes, not days.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-xl transition-shadow border border-slate-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-brand-green" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-navy-900">Pan-African Service</h3>
              <p className="text-gray-600">Available across 12 countries. Transact in your local currency seamlessly.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-xl transition-shadow border border-slate-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-navy-900">Secure Payments</h3>
              <p className="text-gray-600">Bank-grade encryption ensures your data and money are always safe with us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Trust */}
      <section className="bg-navy-800 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-brand-green mb-2">500K+</div>
              <div className="text-sm uppercase tracking-wide opacity-80">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-green mb-2">$50M+</div>
              <div className="text-sm uppercase tracking-wide opacity-80">Loans Disbursed</div>
            </div>
             <div>
              <div className="text-4xl font-bold text-brand-green mb-2">12</div>
              <div className="text-sm uppercase tracking-wide opacity-80">Countries</div>
            </div>
             <div>
              <div className="text-4xl font-bold text-brand-green mb-2">24/7</div>
              <div className="text-sm uppercase tracking-wide opacity-80">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-navy-900 mb-12">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
               <div className="flex items-center mb-4">
                 <img src="https://picsum.photos/60/60?random=1" alt="User" className="w-12 h-12 rounded-full mr-4" />
                 <div>
                   <h4 className="font-bold text-navy-900">Sarah M.</h4>
                   <p className="text-sm text-gray-500">Entrepreneur, Kenya</p>
                 </div>
               </div>
               <p className="text-gray-600 italic">"Qfin saved my business during a cash flow gap. The application took 5 minutes and money was in my MPESA account instantly."</p>
             </div>
             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
               <div className="flex items-center mb-4">
                 <img src="https://picsum.photos/60/60?random=2" alt="User" className="w-12 h-12 rounded-full mr-4" />
                 <div>
                   <h4 className="font-bold text-navy-900">David O.</h4>
                   <p className="text-sm text-gray-500">Freelancer, Nigeria</p>
                 </div>
               </div>
               <p className="text-gray-600 italic">"The repayment terms are flexible, and I love seeing my credit limit increase every time I pay back on time."</p>
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
         <div className="max-w-5xl mx-auto px-4 text-center">
           <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">Ready to take control of your finances?</h2>
           <Link to="/auth" className="inline-block bg-electric-500 hover:bg-blue-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg transition-transform hover:scale-105">
             Create Free Account
           </Link>
           <p className="mt-4 text-sm text-gray-500">No hidden fees. Cancel anytime.</p>
         </div>
      </section>
    </div>
  );
};

export default Landing;