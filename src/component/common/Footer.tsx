import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'WhatsApp', icon: '💬', href: 'https://wa.me/2348000000000' },
    { name: 'Phone', icon: '📞', href: 'tel:+2348000000000' },
    { name: 'Instagram', icon: '📸', href: 'https://instagram.com' },
    { name: 'Facebook', icon: '👍', href: 'https://facebook.com' },
  ];

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="bg-black border-t border-white/5"
    >
      <div className="container mx-auto px-4 py-8">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Brand Section */}
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">
              Adebowale <span className="text-blue-400">Motors</span>
            </h3>
            <p className="text-gray-400 text-sm font-light tracking-wider">
              Luxury • Performance • Trust
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Quality vehicles. Exceptional service.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative text-gray-400 hover:text-white text-sm transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            {/* Browse Inventory Button */}
            <Link
              to="/inventory"
              className="ml-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
            >
              Browse Inventory →
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-blue-500/20 rounded-lg text-gray-400 hover:text-white transition-all duration-300 text-sm"
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-linear-to-r from-blue-500/30 via-white/10 to-transparent my-5"></div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Adebowale Motors. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Privacy Policy
            </Link>
            <span className="text-gray-600 text-xs">|</span>
            <Link to="/terms" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Terms
            </Link>
            {/* Bottom Section */}
<div className="flex flex-col sm:flex-row items-center justify-between gap-3">
  <p className="text-gray-500 text-xs">
    © {new Date().getFullYear()} Adebowale Motors. All rights reserved.
  </p>

  <div className="flex items-center gap-4">
    <Link to="/privacy" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
      Privacy Policy
    </Link>
    <span className="text-gray-600 text-xs">|</span>
    <Link to="/terms" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
      Terms
    </Link>
    <span className="text-gray-600 text-xs">|</span>
    <Link to="/admin" className="text-gray-600 hover:text-blue-400 text-xs transition-colors">
      Admin
    </Link>
    
    {/* Back to Top Button */}
    <motion.button
      onClick={scrollToTop}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="ml-2 px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white text-xs transition-all duration-300 flex items-center gap-1"
    >
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
      Back to Top
    </motion.button>
  </div>
</div>
            
            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="ml-2 px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white text-xs transition-all duration-300 flex items-center gap-1"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
              Back to Top
            </motion.button>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;