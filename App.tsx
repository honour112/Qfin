import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import LoanApply from './pages/LoanApply';
import Repayment from './pages/Repayment';
import Investments from './pages/Investments';
import Help from './pages/Help';

// Wrapper to conditionally hide navbar/footer on specific pages if needed (e.g. Auth)
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';
  
  return (
    <div className="flex flex-col min-h-screen">
      {!isAuthPage && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isAuthPage && <Footer />}
      <FloatingWhatsApp />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LoanApply />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/apply" element={<LoanApply />} />
          <Route path="/repay" element={<Repayment />} />
          <Route path="/invest" element={<Investments />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<div className="p-20 text-center">Page not found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;