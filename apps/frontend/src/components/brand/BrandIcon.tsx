type BrandIconProps = {
  className?: string;
  /**
   * Use `fit=true` for ImageResponse surfaces that provide an explicit canvas.
   * Keep false for normal app UI so the icon does not expand unexpectedly.
   */
  fit?: boolean;
  sizePx?: number;
};

/**
 * Single source for landing/navbar brand icon visuals.
 * Keep this in sync with `src/app/icon.ai.tsx` usage.
 */
export function BrandIcon({
  className,
  fit = false,
  sizePx = 32,
}: BrandIconProps) {
  return (
    <div
      className={className}
      style={{
        width: fit ? '100%' : sizePx,
        height: fit ? '100%' : sizePx,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #06b6d4 0%, #0ea5e9 100%)',
        borderRadius: fit ? 14 : Math.max(8, Math.round(sizePx * 0.32)),
        padding: fit ? 5 : Math.max(3, Math.round(sizePx * 0.16)),
      }}
    >
      {/* Tooth icon — clean dental brand mark */}
      <svg
        viewBox="0 0 64 64"
        width="100%"
        height="100%"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M32 6C26 6 22 9 20 14C18 19 18 24 16 28C14 32 10 35 10 40C10 46 14 50 20 50C23 50 25 48 27 46C29 44 30 42 32 42C34 42 35 44 37 46C39 48 41 50 44 50C50 50 54 46 54 40C54 35 50 32 48 28C46 24 46 19 44 14C42 9 38 6 32 6Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}