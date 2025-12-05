import './style.css';
import React from 'react';

interface Props {
  className?: string;
  variant?: 'light' | 'dark';
}

export default function Paper({
  className,
  variant = 'dark',
  ...props
}: Props & Omit<React.ComponentPropsWithoutRef<'div'>, keyof Props>) {
  return <div {...props} className={`${className} paper-${variant}`}></div>;
}
