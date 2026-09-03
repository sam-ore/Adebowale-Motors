import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'Sell Your Car', path: '/#sell' },
    { name: 'About Us', path: '/#about' },
    { name: 'Services', path: '/#services' },
    { name: 'Contact Us', path: '/contact' },
  ];

  // Hamburger to X animation variants
  const topLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 6 }
  };

  const middleLineVariants = {
    closed: { opacity: 1 },
    open: { opacity: 0 }
  };

  const bottomLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -6 }
  };

  // Drawer variants
  const drawerVariants: Variants = {
  hidden: {
    x: '100%',
  },

  visible: {
    x: 0,
    transition: {
      type: 'spring',
      damping: 30,
      stiffness: 300,
      when: 'beforeChildren',
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },

  exit: {
    x: '100%',
    transition: {
      type: 'spring',
      damping: 30,
      stiffness: 300,
      when: 'afterChildren',
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

  // Overlay variants
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } }
  };

  // Menu item variants
  const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 30,
  },

  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },

  exit: {
    opacity: 0,
    x: 30,
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  },
};

  // Brand logo variants
const brandVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
    scale: 0.95,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },

  exit: {
    opacity: 0,
    y: -10,
    scale: 0.95,
    transition: {
      duration: 0.3,
      ease: 'easeIn',
    },
  },
};

  return (
    <>
      <nav
  className={`fixed top-0 left-0 right-0 z-50 w-full overflow-x-hidden ${
    isHome ? 'bg-transparent' : 'bg-black'
  } transition-colors duration-300 border-b border-white/5`}
>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-white hover:text-blue-400 transition ">
          <img src="/src/assets/ChatGPT_Image_Aug_17__2026__01_57_59_AM-removebg-preview.png" alt="" width={70} />
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-blue-400 transition">Home</Link>
            <Link to="/inventory" className="text-white hover:text-blue-400 transition">Inventory</Link>
            <Link to="/contact" className="text-white hover:text-blue-400 transition">Contact</Link>
          </div>

          {/* Hamburger Menu Button - Mobile & Tablet */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none group"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <motion.span
                variants={topLineVariants}
                animate={isOpen ? 'open' : 'closed'}
                className="block w-6 h-0.5 bg-white rounded-full transition-colors group-hover:bg-blue-400"
              />
              <motion.span
                variants={middleLineVariants}
                animate={isOpen ? 'open' : 'closed'}
                className="block w-6 h-0.5 bg-white rounded-full transition-colors group-hover:bg-blue-400"
              />
              <motion.span
                variants={bottomLineVariants}
                animate={isOpen ? 'open' : 'closed'}
                className="block w-6 h-0.5 bg-white rounded-full transition-colors group-hover:bg-blue-400"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-40"
            />

            {/* Drawer */}
            <motion.div
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-95 max-w-[85vw] bg-linear-to-b from-black via-black to-gray-900 z-50 shadow-2xl shadow-blue-500/20 overflow-y-auto"
            >
              {/* Edge Light Sweep */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ 
                  opacity: 1, 
                  scaleX: 1,
                  transition: { 
                    duration: 0.8,
                    ease: "easeOut",
                    delay: 0.1,
                  }
                }}
                exit={{ 
                  opacity: 0, 
                  scaleX: 0,
                  transition: { duration: 0.3 }
                }}
                className="absolute top-0 left-0 w-0.5 h-full bg-linear-to-b from-blue-400 via-blue-500 to-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
              />

              <div className="flex flex-col h-full p-6 relative">
                {/* Brand Logo */}
                <motion.div
                  variants={brandVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mb-8 mt-8"
                >
                  <h2 className="text-3xl font-bold text-white">
                    Adebowale <span className="text-blue-400">Motors</span>
                  </h2>
                  <p className="text-gray-400 text-sm mt-1 tracking-wider uppercase">
                    Luxury & Performance
                  </p>
                  <div className="w-12 h-0.5 bg-linear-to-r from-blue-400 to-transparent mt-3"></div>
                </motion.div>

                {/* Navigation Items */}
                <nav className="flex-1">
                  <ul className="space-y-1">
                    {menuItems.map((item) => (
                      <motion.li
                        key={item.name}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        <Link
                          to={item.path}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-center px-4 py-3 text-lg text-gray-300 hover:text-white transition-all duration-300 rounded-lg hover:bg-white/5"
                        >
                          <span className="relative">
                            {item.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                          </span>
                          <motion.span 
                            className="ml-auto text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"
                            initial={{ x: -10 }}
                            whileHover={{ x: 0 }}
                          >
                            →
                          </motion.span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Divider */}
                  <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="my-6"
                  >
                    <div className="h-px bg-linear-to-r from-blue-500/30 to-transparent"></div>
                  </motion.div>

                  {/* Secondary Items */}
                  <motion.ul
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-1"
                  >
                    <li>
                      <Link
                        to="/why-choose-us"
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-500 hover:text-blue-400 transition-colors"
                      >
                        Why Choose Us
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/faqs"
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-500 hover:text-blue-400 transition-colors"
                      >
                        FAQs
                      </Link>
                    </li>
                  </motion.ul>
                </nav>

                {/* Social Links */}
                <motion.div
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mt-auto pt-6 border-t border-white/5"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="https://wa.me/2348000000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all duration-300 text-sm"
                    >
                      <span>💬</span> WhatsApp
                    </a>
                    <a
                      href="tel:+2348000000000"
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all duration-300 text-sm"
                    >
                      <span>📞</span> Call Us
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all duration-300 text-sm"
                    >
                      <span>📸</span> Instagram
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all duration-300 text-sm"
                    >
                      <span>👍</span> Facebook
                    </a>
                  </div>
                  
                  <p className="text-center text-gray-600 text-xs mt-4">
                    © {new Date().getFullYear()} Adebowale Motors
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;