import type { ReactNode } from "react";

export const SectionTitle: React.FC<{ children: ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 ${className}`}>
      {children}
    </h2>
  );
};