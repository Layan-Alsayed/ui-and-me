type LogoProps = {
  className?: string;
};

/** "UI&Me" wordmark. Always left-to-right, also on Arabic pages. */
export function Logo({ className = '' }: LogoProps) {
  return (
    <span dir="ltr" className={`inline-flex items-center text-xl font-black ${className}`}>
      UI
      <span className="mx-0.5 inline-grid size-6 place-items-center rounded-md bg-klein text-base leading-none text-white">
        &amp;
      </span>
      Me
    </span>
  );
}
