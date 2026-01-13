const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-white/5 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Here Goes Name. All rights reserved.
          </p>
          
          <div className="flex space-x-6">
            <a href="#work" className="text-gray-400 hover:text-white transition-colors text-sm">
              Work
            </a>
            <a href="#experience" className="text-gray-400 hover:text-white transition-colors text-sm">
              Experience
            </a>
            <a href="#skills" className="text-gray-400 hover:text-white transition-colors text-sm">
              Skills
            </a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
