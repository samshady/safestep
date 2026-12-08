import React from 'react';

interface SafeStepLogoProps {
  className?: string;
  isDark?: boolean;
}

export const SafeStepLogo: React.FC<SafeStepLogoProps> = ({
  className = 'w-11 h-11',
  isDark = false,
}) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shield crest silhouette */}
      <path
        d="M24 3.5L40.5 9.8V23.4C40.5 33.9 33.4 41.6 24 44.5C14.6 41.6 7.5 33.9 7.5 23.4V9.8L24 3.5Z"
        fill={isDark ? '#162830' : '#0b5d63'}
        stroke={isDark ? '#94e2d5' : '#08474c'}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Subtle inner rim */}
      <path
        d="M24 7.2L37.2 12.2V23.2C37.2 31.6 31.5 37.9 24 40.5C16.5 37.9 10.8 31.6 10.8 23.2V12.2L24 7.2Z"
        stroke={isDark ? 'rgba(148, 226, 213, 0.25)' : 'rgba(255, 255, 255, 0.22)'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Three ascending steps */}
      <rect
        x="14.5"
        y="29.5"
        width="9"
        height="4"
        rx="2"
        fill={isDark ? '#94e2d5' : '#f7f4ee'}
        opacity="0.72"
      />
      <rect
        x="19.5"
        y="23"
        width="10.5"
        height="4"
        rx="2"
        fill={isDark ? '#94e2d5' : '#f7f4ee'}
        opacity="0.9"
      />
      <rect
        x="24.5"
        y="16.5"
        width="9.5"
        height="4"
        rx="2"
        fill={isDark ? '#ffffff' : '#ffffff'}
      />
      {/* Warm lantern beacon star above the top step */}
      <path
        d="M29.2 9.8L30.4 12.4L33 13.6L30.4 14.8L29.2 17.4L28 14.8L25.4 13.6L28 12.4L29.2 9.8Z"
        fill={isDark ? '#f9e2af' : '#f5b841'}
      />
    </svg>
  );
};
