import Badge from '../common/Badge';
import CategoryBarChart from './CategoryBarChart';
import LogoAvatar from '../common/LogoAvatar';
import StarRating from '../common/StarRating';

export default function CategoryGroup({ category, tools, onOpenDetail }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Badge label={category} className="text-sm" />
        <span className="text-sm text-[var(--color-text-muted)]">{tools.length} tools</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <CategoryBarChart tools={tools} />
        </div>
        <div className="space-y-2">
          {tools
            .sort((a, b) => b.ratings.overall - a.ratings.overall)
            .map(tool => (
              <button
                key={tool.id}
                onClick={() => onOpenDetail(tool)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--color-surface-raised)] transition-colors text-left"
              >
                <LogoAvatar id={tool.id} name={tool.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm truncate">{tool.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)] truncate">{tool.pricingDetail}</p>
                </div>
                <StarRating value={tool.ratings.overall} size={12} />
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
