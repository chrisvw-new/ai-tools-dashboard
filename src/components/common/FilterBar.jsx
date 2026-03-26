import { Filter } from 'lucide-react';

const CATEGORIES = ['General Assistant', 'Code Assistant', 'Image Generation', 'Writing', 'Research', 'Audio/Video'];
const PRICING = ['free', 'freemium', 'paid'];
const FEATURES = ['api-access', 'self-hosted', 'code-generation', 'image-generation'];

const FEATURE_LABELS = {
  'api-access': 'API',
  'self-hosted': 'Open Source',
  'code-generation': 'Code',
  'image-generation': 'Images',
};

function TogglePill({ label, isActive, onClick }) {
  return (
    <button
      role="checkbox"
      aria-checked={isActive}
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
        isActive
          ? 'bg-blue-500 text-white shadow-sm'
          : 'bg-[var(--color-surface-raised)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-overlay)] border border-[var(--color-border)]'
      }`}
    >
      {label}
    </button>
  );
}

export default function FilterBar({ filters, onChange }) {
  const toggleArrayFilter = (key, value) => {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  };

  const activeCount = filters.categories.length + filters.pricing.length + filters.features.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
        <Filter className="w-4 h-4" />
        <span className="font-medium">Filters</span>
        {activeCount > 0 && (
          <button
            onClick={() => onChange({ ...filters, categories: [], pricing: [], features: [] })}
            className="text-xs text-blue-500 hover:text-blue-400 transition-colors"
          >
            Clear all ({activeCount})
          </button>
        )}
      </div>

      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Category</legend>
        {CATEGORIES.map(cat => (
          <TogglePill
            key={cat}
            label={cat}
            isActive={filters.categories.includes(cat)}
            onClick={() => toggleArrayFilter('categories', cat)}
          />
        ))}
      </fieldset>

      <div className="flex flex-wrap gap-4">
        <fieldset className="flex flex-wrap gap-2">
          <legend className="text-xs text-[var(--color-text-muted)] mr-2 self-center">Price:</legend>
          {PRICING.map(p => (
            <TogglePill
              key={p}
              label={p.charAt(0).toUpperCase() + p.slice(1)}
              isActive={filters.pricing.includes(p)}
              onClick={() => toggleArrayFilter('pricing', p)}
            />
          ))}
        </fieldset>

        <fieldset className="flex flex-wrap gap-2">
          <legend className="text-xs text-[var(--color-text-muted)] mr-2 self-center">Features:</legend>
          {FEATURES.map(f => (
            <TogglePill
              key={f}
              label={FEATURE_LABELS[f]}
              isActive={filters.features.includes(f)}
              onClick={() => toggleArrayFilter('features', f)}
            />
          ))}
        </fieldset>
      </div>
    </div>
  );
}
