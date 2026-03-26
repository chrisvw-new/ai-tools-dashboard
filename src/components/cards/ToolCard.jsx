import Badge from '../common/Badge';
import StarRating from '../common/StarRating';
import LogoAvatar from '../common/LogoAvatar';
import { Plus, Check } from 'lucide-react';

export default function ToolCard({ tool, onOpenDetail, onToggleCompare, isCompareSelected }) {
  return (
    <div
      className="group relative bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-2xl p-5 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/30 cursor-pointer"
      onClick={() => onOpenDetail(tool)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${tool.name}`}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenDetail(tool); } }}
    >
      <button
        onClick={e => { e.stopPropagation(); onToggleCompare(tool.id); }}
        className={`absolute top-3 right-3 p-1.5 rounded-lg transition-all z-10 ${
          isCompareSelected
            ? 'bg-blue-500 text-white'
            : 'bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100'
        }`}
        aria-label={isCompareSelected ? `Remove ${tool.name} from comparison` : `Add ${tool.name} to comparison`}
      >
        {isCompareSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      </button>

      <div className="flex items-start gap-3 mb-3">
        <LogoAvatar id={tool.id} name={tool.name} />
        <div className="min-w-0">
          <h3 className="font-semibold text-[var(--color-text-primary)] truncate">{tool.name}</h3>
          <Badge label={tool.category} className="mt-1" />
        </div>
      </div>

      <StarRating value={tool.ratings.overall} />

      <p className="mt-2 text-xs text-[var(--color-text-muted)]">{tool.pricingDetail}</p>

      <div className="mt-3 flex flex-wrap gap-1">
        {tool.bestFor.slice(0, 3).map(tag => (
          <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-[var(--color-surface-overlay)] text-[var(--color-text-secondary)]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
