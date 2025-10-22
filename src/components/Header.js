import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="relative z-50">
      <nav className="flex items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo/CTA Button */}
        <div className="flex-shrink-0">
          <button className="btn-primary">
            Create a Free Worker
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          <a href="#partners" className="nav-link">
            Partners
          </a>
          <a href="#enterprise" className="nav-link">
            Enterprise
          </a>
          <a href="#prices" className="nav-link">
            Prices
          </a>
          <a href="#resources" className="nav-link">
            Resources
          </a>
          <a href="#community" className="nav-link">
            Community
          </a>
        </div>

        {/* Language Selector and Link AI */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <img 
              src="/images/flag-en.png" 
              alt="English" 
              className="w-5 h-4 object-cover rounded"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span className="text-text-primary font-medium">EN</span>
          </div>
          <span className="text-text-primary font-medium">Link AI</span>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2 text-text-primary hover:text-blue-primary transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg border-t border-white/20">
          <div className="px-6 py-4 space-y-4">
            <a href="#partners" className="block nav-link py-2">
              Partners
            </a>
            <a href="#enterprise" className="block nav-link py-2">
              Enterprise
            </a>
            <a href="#prices" className="block nav-link py-2">
              Prices
            </a>
            <a href="#resources" className="block nav-link py-2">
              Resources
            </a>
            <a href="#community" className="block nav-link py-2">
              Community
            </a>
            <div className="flex items-center space-x-2 py-2">
              <img 
                src="/images/flag-en.png" 
                alt="English" 
                className="w-5 h-4 object-cover rounded"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <span className="text-text-primary font-medium">EN</span>
              <span className="text-text-primary font-medium ml-4">Link AI</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;