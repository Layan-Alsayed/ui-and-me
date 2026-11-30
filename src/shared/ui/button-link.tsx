import Link from 'next/link';
import type { ComponentProps } from 'react';

type Variant = 'primary' | 'secondary' | 'contrast';

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
};

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-[2.5px] px-5 py-2 text-base font-bold transition-[transform,box-shadow,background-color] active:translate-y-px';

// Hard offset shadows point away from the reading direction's start, so they mirror in RTL.
// On focus the shadow also carries the inner ring from globals.css, which utilities would otherwise override.
const variants: Record<Variant, string> = {
  primary:
    'border-ink bg-klein text-white shadow-[3px_3px_0_var(--text)] rtl:shadow-[-3px_3px_0_var(--text)] hover:shadow-[5px_5px_0_var(--text)] rtl:hover:shadow-[-5px_5px_0_var(--text)] focus-visible:shadow-[0_0_0_2px_var(--text),3px_3px_0_var(--text)] rtl:focus-visible:shadow-[0_0_0_2px_var(--text),-3px_3px_0_var(--text)]',
  secondary: 'border-ink bg-transparent text-ink hover:bg-surface',
  // For use on Klein-blue backgrounds.
  contrast:
    'border-[#111111] bg-white text-[#111111] shadow-[3px_3px_0_#111111] rtl:shadow-[-3px_3px_0_#111111] hover:bg-yellow focus-visible:shadow-[0_0_0_2px_#111111,3px_3px_0_#111111] rtl:focus-visible:shadow-[0_0_0_2px_#111111,-3px_3px_0_#111111]',
};

export function ButtonLink({ variant = 'primary', className = '', ...props }: ButtonLinkProps) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
