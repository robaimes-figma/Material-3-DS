export interface LinearProgressProps {
  value?: number;
  indeterminate?: boolean;
}

export function LinearProgress({ value = 0, indeterminate }: LinearProgressProps) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : value}
      style={{
        height: 4,
        borderRadius: 2,
        backgroundColor: 'var(--m3-color-surface-container-highest)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: '100%',
          width: indeterminate ? '30%' : `${Math.min(100, Math.max(0, value))}%`,
          backgroundColor: 'var(--m3-color-primary)',
          borderRadius: 2,
          transition: indeterminate ? undefined : 'width 200ms ease',
          animation: indeterminate ? 'm3-indeterminate 1.2s infinite ease-in-out' : undefined,
        }}
      />
      {indeterminate && (
        <style>{`
          @keyframes m3-indeterminate {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(350%); }
          }
        `}</style>
      )}
    </div>
  );
}

export function CircularProgress({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="progressbar"
      aria-label="Loading"
      style={{ animation: 'm3-spin 1.4s linear infinite' }}
    >
      <circle
        cx="24"
        cy="24"
        r="20"
        fill="none"
        stroke="var(--m3-color-primary)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="80 120"
      />
      <style>{`@keyframes m3-spin { to { transform: rotate(360deg); } }`}</style>
    </svg>
  );
}
