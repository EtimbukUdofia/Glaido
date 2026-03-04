import { Routes, Route, Navigate } from 'react-router-dom';
import { OnboardingProvider } from './context/OnboardingContext';
import Layout from './components/Layout';
import PlanSelection from './pages/PlanSelection';
import Customization from './pages/Customization';
import Checkout from './pages/Checkout';

function App() {
  return (
    <OnboardingProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<PlanSelection />} />
          <Route path="/customize" element={<Customization />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </OnboardingProvider>
  );
}

export default App;
