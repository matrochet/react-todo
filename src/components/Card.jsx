import React from 'react';

export default function Card({ children, className = '', as: Tag = 'div', ...props }) {
  const base =
    'rounded-2xl p-6 backdrop-blur-xl bg-white/10 dark:bg-neutral-800/40 border border-neutral-700/40 shadow-[0_8px_30px_rgba(0,0,0,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600';
  return (
    <Tag className={`${base} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
