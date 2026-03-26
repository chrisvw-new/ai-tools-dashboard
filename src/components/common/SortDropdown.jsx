import { ArrowUpDown } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'overall', label: 'Overall Rating' },
  { value: 'easeOfUse', label: 'Ease of Use' },
  { value: 'outputQuality', label: 'Output Quality' },
  { value: 'speed', label: 'Speed' },
  { value: 'valueForMoney', label: 'Value for Money' },
  { value: 'name', label: 'Name' },
  { value: 'price', label: 'Price' },
];

export default function SortDropdown({ sortBy, sortDir, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="w-4 h-4 text-[var(--color-text-muted)]" />
      <select
        value={sortBy}
        onChange={e => onChange(e.target.value, sortDir)}
        aria-label="Sort by"
        className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer"
      >
        {SORT_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <button
        onClick={() => onChange(sortBy, sortDir === 'desc' ? 'asc' : 'desc')}
        className="p-2 rounded-lg hover:bg-[var(--color-surface-overlay)] transition-colors text-sm text-[var(--color-text-secondary)]"
        aria-label={`Sort ${sortDir === 'desc' ? 'ascending' : 'descending'}`}
      >
        {sortDir === 'desc' ? '↓' : '↑'}
      </button>
    </div>
  );
}
