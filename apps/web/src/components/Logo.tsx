import { asset } from '@/lib/asset';

interface LogoProps {
  className?: string;
  /** Pass "" when the logo is decorative or its parent already has a label. */
  alt?: string;
}

/** The FABLO brand mark. */
export function Logo({ className, alt = 'FABLO' }: LogoProps) {
  return (
    <img
      className={['logo', className].filter(Boolean).join(' ')}
      src={asset('assets/images/fablo-logo.png')}
      alt={alt}
      width={256}
      height={256}
      decoding="async"
    />
  );
}
