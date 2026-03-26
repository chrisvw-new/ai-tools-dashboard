import tools from '../data/tools.json';
import { useComparison } from '../context/ComparisonContext';
import ToolSelector from '../components/comparison/ToolSelector';
import ComparisonTable from '../components/comparison/ComparisonTable';
import ToolRadarChart from '../components/comparison/RadarChart';
import { GitCompareArrows, Trash2 } from 'lucide-react';

export default function ComparisonPage() {
  const { selectedIds, toggleTool, clearAll } = useComparison();

  const selectedTools = tools.filter(t => selectedIds.includes(t.id));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Compare AI Tools</h1>
        <p className="text-sm text-[var(--color-text-muted)]">Select 2-4 tools to compare side by side</p>
      </div>

      <div className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <GitCompareArrows className="w-4 h-4" />
            <span>{selectedIds.length}/4 selected</span>
          </div>
          {selectedIds.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear all
            </button>
          )}
        </div>
        <ToolSelector allTools={tools} selectedIds={selectedIds} onToggle={toggleTool} />
      </div>

      {selectedTools.length >= 2 ? (
        <>
          <div className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-2xl p-5">
            <h2 className="text-lg font-semibold mb-4">Rating Comparison</h2>
            <ToolRadarChart tools={selectedTools} />
          </div>

          <div className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-2xl p-5">
            <h2 className="text-lg font-semibold mb-4">Detailed Comparison</h2>
            <ComparisonTable tools={selectedTools} />
          </div>
        </>
      ) : (
        <div className="text-center py-16 bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-2xl">
          <GitCompareArrows className="w-12 h-12 mx-auto text-[var(--color-text-muted)] mb-3" />
          <p className="text-[var(--color-text-muted)]">
            {selectedIds.length === 0
              ? 'Select at least 2 tools to compare'
              : 'Select 1 more tool to start comparing'}
          </p>
        </div>
      )}
    </div>
  );
}
