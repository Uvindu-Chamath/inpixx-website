import React, { useState } from 'react';
import { Image, ChevronDown, Share2, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Basic Editing', hasDropdown: true },
  { label: 'Converter', hasDropdown: true },
  { label: 'Optimization', hasDropdown: true },
  { label: 'Effects & Color', hasDropdown: true },
];

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0" aria-label="ImageTools Home">
            <div className="w-8 h-8 brand-gradient rounded-lg flex items-center justify-center">
              <Image size={18} color="white" strokeWidth={2.5} />
            </div>
            <span className="text-gray-900 font-800 text-lg tracking-tight">
              Image<span className="brand-gradient-text font-900">Tools</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="nav-link flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50"
              >
                {item.label}
                {item.hasDropdown && (
                  <ChevronDown size={14} className="text-gray-400" />
                )}
              </button>
            ))}
          </nav>

          {/* Right: Share + Mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              id="share-btn"
              onClick={handleShare}
              className="share-btn flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold"
              aria-label="Share this page"
            >
              <Share2 size={15} />
              <span className="hidden sm:inline">
                {copied ? 'Copied!' : 'Share'}
              </span>
              <span className="bg-white text-red-500 text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                New!
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-50"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
                <ChevronDown size={14} className="text-gray-400" />
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
