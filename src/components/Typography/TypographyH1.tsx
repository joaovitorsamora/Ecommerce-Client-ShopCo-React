import React from 'react';
type TypographyH1Props = React.HTMLAttributes<HTMLHeadingElement> & { text: string };
export const TypographyH1 = ({ text, className = '', ...props }: TypographyH1Props) => (
  <h1 className={`font-sans font-extrabold tracking-tight ${className}`} {...props}>{text}</h1>
);
