import React from 'react';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
}

export default function Container({ children, className = '', ref, ...rest }: ContainerProps) {
  return (
    <div
      ref={ref}
      className={`w-full max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
