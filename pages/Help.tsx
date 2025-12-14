import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, Phone, Mail, Search, FileText } from 'lucide-react';

const Help: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do I apply for a loan?",
      answer: "Applying is simple! Go to the home page or click 'Apply' in the menu. Use the sliders to select your amount and duration, then submit your application. Our AI reviews it instantly."
    },
    {
      question: "What are the interest rates?",
      answer: "Our interest rates typically start at 5% per month. The exact rate depends on your credit score and repayment history. You can see the full breakdown before you submit your application."
    },
    {
      question: "How do I repay my loan?",
      answer: "You can repay via Mobile Money, Bank Transfer, or Card directly from your 'My Account' dashboard. Click on 'Pay Now' to view options."
    },
    {
      question: "Can I pay my loan early?",
      answer: "Yes! There are no penalties for early repayment. In fact, repaying early increases your credit limit for future loans."
    },
    {
      question: "Is my personal data safe?",
      answer: "Absolutely. We use bank-grade encryption to protect your data and never share your personal information with third parties without your consent."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-navy-900 text-white py-16 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">How can we help you?</h1>
        <p className="text-gray-300 mb-8 max-w-xl mx-auto">Find answers to common questions or get in touch with our support team.</p>
        
        <div className="max-w-xl mx-auto relative">
          <input 
            type="text" 
            placeholder="Search for answers..." 
            className="w-full pl-12 pr-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-electric-500"
          />
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
           <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100 hover:shadow-md transition-shadow">
             <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
               <MessageCircle className="h-6 w-6 text-brand-green" />
             </div>
             <h3 className="font-bold text-navy-900 mb-2">WhatsApp Support</h3>
             <p className="text-sm text-gray-500 mb-4">Chat with us instantly</p>
             <a href="https://wa.me/" target="_blank" rel="noreferrer" className="text-electric-500 font-medium hover:underline">Start Chat</a>
           </div>

           <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100 hover:shadow-md transition-shadow">
             <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
               <Phone className="h-6 w-6 text-electric-500" />
             </div>
             <h3 className="font-bold text-navy-900 mb-2">Call Us</h3>
             <p className="text-sm text-gray-500 mb-4">Mon-Fri, 8am - 5pm</p>
             <a href="tel:+254700000000" className="text-electric-500 font-medium hover:underline">+254 700 000 000</a>
           </div>

           <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100 hover:shadow-md transition-shadow">
             <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
               <Mail className="h-6 w-6 text-purple-600" />
             </div>
             <h3 className="font-bold text-navy-900 mb-2">Email Support</h3>
             <p className="text-sm text-gray-500 mb-4">We respond within 24h</p>
             <a href="mailto:support@qfin.africa" className="text-electric-500 font-medium hover:underline">support@qfin.africa</a>
           </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-navy-900 mb-8 flex items-center">
            <FileText className="mr-2 h-6 w-6 text-electric-500" /> Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                <button 
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full flex justify-between items-center text-left py-2 focus:outline-none group"
                >
                  <span className={`font-medium transition-colors ${openFaqIndex === index ? 'text-electric-500' : 'text-navy-900 group-hover:text-electric-500'}`}>
                    {faq.question}
                  </span>
                  {openFaqIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-electric-500 flex-shrink-0 ml-2" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 group-hover:text-electric-500 flex-shrink-0 ml-2" />
                  )}
                </button>
                {openFaqIndex === index && (
                  <div className="mt-2 text-gray-600 text-sm leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Help;