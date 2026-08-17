const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-gray-400 py-6">
      <div className="container mx-auto px-4 text-center">
        <p>© {new Date().getFullYear()} Adebowale Motors. All rights reserved.</p>
        <p className="text-sm mt-1">Quality cars, trusted service.</p>
      </div>
    </footer>
  );
};

export default Footer;