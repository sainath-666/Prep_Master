import React from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import { AppRoute } from '../types';

interface HeaderProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
}

const Header: React.FC<HeaderProps> = ({ currentRoute, setRoute }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks: { label: string; route: AppRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Mock Tests', route: 'mock-tests' },
    { label: 'Pricing', route: 'pricing' },
    { label: 'Institutions', route: 'institutions' },
  ];

  const handleNav = (route: AppRoute) => {
    setRoute(route);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-gray-200/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => handleNav('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mr-3 group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              Prep<span className="text-blue-600">Master</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <button 
                key={link.route}
                onClick={() => handleNav(link.route)} 
                className={`text-sm font-semibold transition-all duration-200 relative group py-2 ${
                  currentRoute === link.route ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${
                  currentRoute === link.route ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-5">
            <button className="text-gray-600 hover:text-gray-900 font-semibold transition-colors">Log in</button>
            <button 
              onClick={() => handleNav('pricing')}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.route}
                onClick={() => handleNav(link.route)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                  currentRoute === link.route ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 border-t border-gray-100 flex flex-col space-y-3">
              <button className="w-full py-3 text-center font-bold text-gray-600">Log in</button>
              <button className="w-full py-3 text-center font-bold bg-blue-600 text-white rounded-xl shadow-md">Sign up free</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;