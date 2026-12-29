export const VERIGRID_LOGO_SRC =
  '/assets/aistudio/VeriGrid_Two-Tone_Logo_on_White_c305f0c4.png';

interface BrandLogoProps {
  /** Surface context: 'light' blends directly onto off-white/white, 'dark' wraps in a crisp light plate for contrast */
  surface?: 'light' | 'dark';
  /** Visual size variant preserving the exact 3:1 aspect ratio */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-7 w-auto',
  md: 'h-9 sm:h-10 w-auto',
  lg: 'h-12 sm:h-14 w-auto',
};

export function BrandLogo({
  surface = 'light',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const img = (
    <img
      src={VERIGRID_LOGO_SRC}
      alt="VeriGrid ID"
      className={`block object-contain select-none ${SIZE_CLASSES[size]} ${
        surface === 'light' ? 'mix-blend-multiply brightness-[1.03] contrast-[1.06]' : ''
      } ${className}`}
      draggable={false}
    />
  );

  if (surface === 'dark') {
    return (
      <span className="inline-flex items-center rounded-md bg-white px-2.5 py-1 shadow-sm">
        {img}
      </span>
    );
  }

  return img;
}
