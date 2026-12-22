import React from 'react';
type TypographyH3Props = React.HTMLAttributes<HTMLHeadingElement> & { text?: string; children?: React.ReactNode };
export const TypographyH3 = ({ text, children, className = '', ...props }: TypographyH3Props) => (
  <h3 className={`font-sans font-bold tracking-tight ${className}`} {...props}>{children ?? text}</h3>
);
