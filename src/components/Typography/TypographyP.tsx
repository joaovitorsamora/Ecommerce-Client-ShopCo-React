import React from 'react';
type TypographyPProps = React.HTMLAttributes<HTMLParagraphElement> & { text?: string; children?: React.ReactNode };
export const TypographyP = ({ text, children, className = '', ...props }: TypographyPProps) => (
  <p className={`font-sans leading-7 ${className}`} {...props}>{children ?? text}</p>
);
