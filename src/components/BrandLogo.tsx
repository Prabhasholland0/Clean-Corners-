interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const BrandLogo = ({ className = '', variant = 'dark', size = 'md' }: BrandLogoProps) => (
  <span className={`brand-lockup brand-${variant} brand-${size} ${className}`}>
    <img src="/clean-corners-logo.png" alt="Clean Corners Housekeeping Services" width="1660" height="947" />
  </span>
);
