import { Outlet } from 'react-router-dom';
import Footer from '../component/common/Footer';
import Navbar from '../component/common/Navbar';


const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Navbar />
      {/* Add padding-top to push content below fixed navbar */}
      <main className="grow pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;