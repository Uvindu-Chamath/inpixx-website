import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ToolCard from './components/ToolCard';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import { tools } from './data/tools';
import type { Category } from './data/tools';


function App() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');

  const filteredTools = useMemo(() => {
    if (activeFilter === 'All') return tools;
    return tools.filter((t) => t.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Hero activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </div>

        {/* Tool Grid */}
        <section
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
          aria-label="Image editing tools"
        >
          {filteredTools.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg font-medium">No tools found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}

          {/* Result count badge */}
          <p className="mt-6 text-center text-xs text-gray-400">
            Showing{' '}
            <span className="font-semibold text-gray-600">{filteredTools.length}</span>{' '}
            {filteredTools.length === 1 ? 'tool' : 'tools'}
            {activeFilter !== 'All' && (
              <> in <span className="font-semibold text-gray-600">{activeFilter}</span></>
            )}
          </p>
        </section>

        {/* Features */}
        <FeaturesSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
