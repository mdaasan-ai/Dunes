import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SlideLayoutProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  pageNumber: number;
  totalPages: number;
  children: React.ReactNode;
}

const SlideLayout: React.FC<SlideLayoutProps> = ({
  title,
  subtitle,
  icon: Icon,
  pageNumber,
  totalPages,
  children
}) => {
  return (
    <div className="h-full w-full flex flex-col p-8 md:p-12 relative bg-white shadow-2xl rounded-xl overflow-hidden font-sans">
      {/* Header - Scaled Up */}
      <div className="flex items-start justify-between mb-8 border-b border-gray-100 pb-4 shrink-0">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#002060] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <h2 className="text-lg md:text-2xl text-yellow-600 mt-2 font-medium">
              {subtitle}
            </h2>
          )}
        </div>
        {Icon && (
          <div className="text-white p-3 bg-[#002060] rounded-xl shadow-lg">
            <Icon size={32} />
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative flex flex-col justify-center">
        <div className="h-full w-full overflow-y-auto pr-2 custom-scrollbar">
            {children}
        </div>
      </div>

      {/* Footer - Scaled Up */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-slate-400 text-sm font-medium shrink-0">
        <span className="text-[#002060]">Confstep &bull; Dunes Club Amman Proposal</span>
        <div className="flex items-center gap-2">
           <span>{pageNumber} / {totalPages}</span>
        </div>
      </div>

      {/* Decorative Elements - Dunes Theme */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400 rounded-full blur-3xl -z-10 opacity-10 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#002060] rounded-full blur-3xl -z-10 opacity-5 transform -translate-x-1/2 translate-y-1/2"></div>
    </div>
  );
};

export default SlideLayout;