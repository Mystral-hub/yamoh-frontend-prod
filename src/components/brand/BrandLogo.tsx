interface BrandLogoProps {
  size?: number;
  className?: string;
}

export default function BrandLogo({
  size = 48,
  className,
}: BrandLogoProps) {
  return (
    <img
      alt="YAMOH"
      className={className}
      height={size}
      src="/yamoh-logo.avif"
      width={size}
    />
  );
}
