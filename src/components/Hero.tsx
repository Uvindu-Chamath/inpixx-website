import React from 'react';
import type { Category } from '../data/tools';

const FILTERS: Category[] = ['All', 'Basic', 'Convert', 'Optimization', 'Effects and Color'];

interface HeroProps {
  activeFilter: Category;
  onFilterChange: (filter: Category) => void;
}

const Hero: React.FC<HeroProps> = ({ activeFilter, onFilterChange }) => {
  return (
    <section className="pt-16 pb-10 text-center px-4">
      {/* Announcement bar */}
      <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
        20+ Free Image Tools — No Sign-up Required
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-gray-900 leading-tight max-w-3xl mx-auto">
        Simple Image Tools{' '}
        <span className="brand-gradient-text">for Everyone</span>
      </h1>

      <p className="mt-4 text-gray-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
        Transform your images with our powerful, easy-to-use editing suite
      </p>

      {/* Filter pills */}
      <div
        className="mt-8 flex flex-wrap items-center justify-center gap-2"
        role="group"
        aria-label="Filter tools by category"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              id={`filter-${filter.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => onFilterChange(filter)}
              className={`pill-btn px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                isActive
                  ? 'pill-active border-transparent shadow-sm'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-red-400 hover:text-red-600'
              }`}
              aria-pressed={isActive}
            >
              {filter}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Hero;
