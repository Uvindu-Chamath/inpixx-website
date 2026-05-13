import React from 'react';
import { Zap, Lock, CircleCheck } from 'lucide-react';

const features = [
  {
    id: 'fast',
    icon: Zap,
    title: 'Lightning Fast',
    text: 'Process images in seconds with our advanced AI technology.',
    color: '#e63946',
    bg: 'rgba(230,57,70,0.1)',
  },
  {
    id: 'privacy',
    icon: Lock,
    title: 'Privacy First',
    text: "Your images are processed in real-time and never stored on our servers.",
    color: '#f4722b',
    bg: 'rgba(244,114,43,0.1)',
  },
  {
    id: 'quality',
    icon: CircleCheck,
    title: 'High Quality',
    text: 'Get professional-quality results with precise background removal.',
    color: '#c1121f',
    bg: 'rgba(193,18,31,0.1)',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white" aria-labelledby="features-heading">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2
          id="features-heading"
          className="text-3xl sm:text-4xl font-800 text-gray-900"
        >
          Why Choose Our Service?
        </h2>
        <p className="mt-3 text-gray-500 text-base">
          Fast, secure, and reliable background removal
        </p>
      </div>

      {/* Feature cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        {features.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.id}
              className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-md transition-shadow duration-200"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ background: feat.bg }}
              >
                <Icon size={26} style={{ color: feat.color }} strokeWidth={2} />
              </div>
              <h3 className="text-base font-700 text-gray-900">{feat.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feat.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturesSection;
