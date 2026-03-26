import { Star } from 'lucide-react';

export default function StarRating({ value, max = 5, size = 16 }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`Rating: ${value} out of ${max}`}>
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.min(1, Math.max(0, value - i));
        return (
          <span key={i} className="relative" style={{ width: size, height: size }}>
            <Star
              size={size}
              className="text-[var(--color-border)]"
              strokeWidth={1.5}
            />
            {fill > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  size={size}
                  className="text-amber-400 fill-amber-400"
                  strokeWidth={1.5}
                />
              </span>
            )}
          </span>
        );
      })}
      <span className="ml-1 text-sm font-medium text-[var(--color-text-secondary)]">
        {value.toFixed(1)}
      </span>
    </div>
  );
}
