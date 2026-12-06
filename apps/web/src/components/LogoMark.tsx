export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 84"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth="5"
    >
      <circle cx="25" cy="22" r="10" stroke="var(--color-teal)" />
      <circle cx="75" cy="22" r="10" stroke="var(--color-coral)" />
      <circle cx="50" cy="70" r="9" stroke="var(--color-teal)" />
      <path d="M35 22h30M50 22v39" stroke="var(--color-teal)" strokeLinecap="round" />
    </svg>
  );
}
