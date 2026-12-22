import React from 'react';

type GradientVariant = 'primary' | 'secondary' | 'tertiary' | 'accent';

interface GradientBackgroundProps {
  variant?: GradientVariant;
  intensity?: 'subtle' | 'medium' | 'strong';
  className?: string;
  children?: React.ReactNode;
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({
  variant = 'primary',
  intensity = 'subtle',
  className = '',
  children,
}) => {
  const gradientStyles = {
    primary: {
      subtle: 'bg-[#0a0a0a]',
      medium: 'bg-gradient-to-b from-[#0f0f0f] via-[#0a0a0a] to-[#0a0a0a]',
      strong: 'bg-gradient-to-b from-neutral-900/70 via-[#0a0a0a] to-[#0a0a0a]',
    },
    secondary: {
      subtle: 'bg-[#0a0a0a]',
      medium: 'bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]',
      strong: 'bg-gradient-to-b from-[#0a0a0a] via-neutral-900/60 to-[#0a0a0a]',
    },
    tertiary: {
      subtle: 'bg-[#0a0a0a]',
      medium: 'bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-[#0a0a0a]',
      strong: 'bg-gradient-to-b from-[#0a0a0a] via-neutral-900/50 to-[#0a0a0a]',
    },
    accent: {
      subtle: 'bg-[#0a0a0a]',
      medium: 'bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_65%)]',
      strong: 'bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_65%)]',
    },
  };

  return (
    <div className={`${gradientStyles[variant][intensity]} ${className}`}>
      {children}
    </div>
  );
};

export default GradientBackground;
