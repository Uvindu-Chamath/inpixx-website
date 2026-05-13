import React from 'react';
import type { Tool } from '../data/tools';

interface ToolCardProps {
  tool: Tool;
}

const badgeColors: Record<string, string> = {
  Popular: 'bg-orange-100 text-orange-600',
  New: 'bg-red-100 text-red-600',
  AI: 'bg-gradient-to-r from-red-500 to-orange-500 text-white',
};

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const Icon = tool.icon;

  return (
    <div
      className="tool-card bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-5 flex flex-col gap-3 cursor-pointer group"
      role="button"
      tabIndex={0}
      aria-label={tool.title}
    >
      {/* Top row: icon + badge */}
      <div className="flex items-start justify-between">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: tool.bgColor }}
        >
          <Icon size={22} style={{ color: tool.iconColor }} strokeWidth={2} />
        </div>
        {tool.badge && (
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              badgeColors[tool.badge] ?? 'bg-gray-100 text-gray-600'
            }`}
          >
            {tool.badge}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-sm font-700 text-gray-900 leading-tight group-hover:text-red-600 transition-colors duration-200">
        {tool.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
        {tool.description}
      </p>

      {/* CTA row */}
      <div className="mt-auto pt-1">
        <span
          className="text-xs font-semibold inline-flex items-center gap-1 transition-all duration-200"
          style={{ color: tool.iconColor }}
        >
          Try it free
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3 group-hover:translate-x-1 transition-transform duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </div>
  );
};

export default ToolCard;
