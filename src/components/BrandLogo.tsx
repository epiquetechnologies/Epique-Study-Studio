import React from 'react';

interface BrandLogoProps {
  className?: string;
}

/**
 * Custom transparent SVG tracing the Epique open-book emblem with its upturned right page.
 * Adapts automatically to light and dark themes via `currentColor` with no background box.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <span
      className={`${className} inline-flex items-center justify-center shrink-0 text-neutral-950 dark:text-white transition-colors`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 56"
        fill="none"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left page body */}
        <path
          d="M5.2 15.8C5.2 13.7 6.5 12.2 8.5 11.4C15.0 9.0 24.4 9.0 30.8 14.2C31.5 14.8 32 15.8 32 17.0V44.6C25.2 39.8 15.2 39.6 7.8 42.2C6.2 42.7 5.2 41.6 5.2 40.0V15.8Z"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Turned-up foreground right page */}
        <path
          d="M32 16.8C32.2 11.4 39.4 4.4 49.6 2.0C51.4 1.6 52.8 2.8 52.8 4.6V29.6C52.8 31.3 51.6 32.5 49.9 32.8C42.2 34.2 35.8 38.4 32 44.6"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right background page edge */}
        <path
          d="M56.2 12.2C57.7 12.7 58.8 13.9 58.8 15.8V40.0C58.8 41.6 57.8 42.7 56.2 42.2C48.8 39.6 38.8 39.8 32 44.6"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Outer book cover & spine cradle */}
        <path
          d="M3.0 18.6V45.4C3.0 47.2 4.4 48.5 6.3 48.0C14.4 45.6 24.2 45.6 30.0 49.3H34.0C39.8 45.6 49.6 45.6 57.7 48.0C59.6 48.5 61.0 47.2 61.0 45.4V18.6"
          stroke="currentColor"
          strokeWidth="4.0"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Center spine tab */}
        <rect x="26.2" y="47.2" width="11.6" height="5.4" rx="2.7" fill="currentColor" />
      </svg>
    </span>
  );
};
