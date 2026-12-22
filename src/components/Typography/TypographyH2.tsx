import React from 'react';
type TypographyH2Props = React.HTMLAttributes<HTMLHeadingElement> & { text?: string; children?: React.ReactNode };
export const TypographyH2 = ({ text, children, className = '', ...props }: TypographyH2Props) => (
  <h2 className={`font-display font-bold tracking-tight ${className}`} {...props}>{children ?? text}</h2>
);
