import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  hover = false 
}) => {
  return (
    <div className={`
      bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-xl
      ${hover ? 'hover:bg-slate-800/70 hover:border-slate-600/50 transition-all duration-300 cursor-pointer' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
};

export default GlassCard;