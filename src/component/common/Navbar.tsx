import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${isHome ? 'bg-transparent' : 'bg-gray-900'} transition-colors duration-300`}>
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white hover:text-blue-400 transition">
          <img src="/src/assets/ChatGPT_Image_Aug_17__2026__01_57_59_AM-removebg-preview.png" alt="" width={80}/>
        </Link>
        
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-white hover:text-blue-400 transition">Home</Link>
          <Link to="/inventory" className="text-white hover:text-blue-400 transition">Inventory</Link>
          <Link to="/contact" className="text-white hover:text-blue-400 transition">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900/95 backdrop-blur-sm">
          <Link to="/" className="block px-4 py-2 text-white hover:bg-blue-600">Home</Link>
          <Link to="/inventory" className="block px-4 py-2 text-white hover:bg-blue-600">Inventory</Link>
          <Link to="/contact" className="block px-4 py-2 text-white hover:bg-blue-600">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;