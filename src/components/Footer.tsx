import React from 'react';
import { Image, Globe, Code, Rss } from 'lucide-react';

const toolLinks = [
  { label: 'Blog', href: '#' },
  { label: 'Remove Background', href: '#' },
  { label: 'Upscale Images', href: '#' },
  { label: 'Color Palette', href: '#' },
];

const convertLinks = [
  { label: 'To JPG', href: '#' },
  { label: 'To PNG', href: '#' },
  { label: 'To WebP', href: '#' },
];

const socialLinks = [
  { Icon: Globe, label: 'Website', href: '#' },
  { Icon: Code, label: 'GitHub', href: '#' },
  { Icon: Rss, label: 'Blog / RSS', href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400" aria-label="Site footer">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <a href="/" className="flex items-center gap-2 w-fit" aria-label="ImageTools Home">
              <div className="w-8 h-8 brand-gradient rounded-lg flex items-center justify-center">
                <Image size={18} color="white" strokeWidth={2.5} />
              </div>
              <span className="text-white font-800 text-lg">
                Image<span className="brand-gradient-text font-900">Tools</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
              AI-powered image editing tools that are fast, free, and require no sign-up. Edit, convert, and optimize in seconds.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="footer-social-icon"
                >
                  <Icon size={16} className="text-gray-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Tools column */}
          <div>
            <h4 className="text-white font-600 text-sm mb-4">Tools</h4>
            <ul className="flex flex-col gap-2.5">
              {toolLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="footer-link text-sm text-gray-500 hover:text-orange-400"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Convert column */}
          <div>
            <h4 className="text-white font-600 text-sm mb-4">Convert</h4>
            <ul className="flex flex-col gap-2.5">
              {convertLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="footer-link text-sm text-gray-500 hover:text-orange-400"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} ImageTools. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms of Service', 'Contact'].map((link) => (
              <a
                key={link}
                href="#"
                className="footer-link text-xs text-gray-600 hover:text-orange-400"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
