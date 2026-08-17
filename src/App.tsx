import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import CarDetail from './pages/CarDetail';
import Contact from './pages/Contact';

import './index.css';
import MainLayout from './layout/MainLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import PrivateRoute from './component/PrivateRoute';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="car/:id" element={<CarDetail />} />
            <Route path="contact" element={<Contact />} />
            {/* <Route path="sell" element={<Sell />} /> */}
            {/* <Route path="about" element={<About />} /> */}
            {/* <Route path="services" element={<Services />} /> */}
            {/* <Route path="why-choose-us" element={<WhyChooseUs />} /> */}
            {/* <Route path="faqs" element={<FAQs />} /> */}
          </Route>
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={<PrivateRoute element={<AdminDashboard />} />} 
          />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;