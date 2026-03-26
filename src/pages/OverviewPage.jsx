import { useState } from 'react';
import tools from '../data/tools.json';
import { useFilteredTools } from '../hooks/useFilteredTools';
import { useComparison } from '../context/ComparisonContext';
import SearchInput from '../components/common/SearchInput';
import FilterBar from '../components/common/FilterBar';
import SortDropdown from '../components/common/SortDropdown';
import ToolCard from '../components/cards/ToolCard';
import ToolDetailModal from '../components/modal/ToolDetailModal';

const initialFilters = {
  search: '',
  categories: [],
  pricing: [],
  features: [],
  sortBy: 'overall',
  sortDir: 'desc',
};

export default function OverviewPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [detailTool, setDetailTool] = useState(null);
  const { toggleTool, isSelected } = useComparison();

  const filteredTools = useFilteredTools(tools, filters);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchInput
              value={filters.search}
              onChange={search => setFilters(f => ({ ...f, search }))}
            />
          </div>
          <SortDropdown
            sortBy={filters.sortBy}
            sortDir={filters.sortDir}
            onChange={(sortBy, sortDir) => setFilters(f => ({ ...f, sortBy, sortDir }))}
          />
        </div>

        <FilterBar filters={filters} onChange={setFilters} />
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--color-text-muted)]">
          {filteredTools.length} tool{filteredTools.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {filteredTools.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-lg text-[var(--color-text-muted)]">No tools match your filters.</p>
          <button
            onClick={() => setFilters(initialFilters)}
            className="mt-2 text-blue-500 hover:text-blue-400 text-sm transition-colors"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTools.map(tool => (
            <ToolCard
              key={tool.id}
              tool={tool}
              onOpenDetail={setDetailTool}
              onToggleCompare={toggleTool}
              isCompareSelected={isSelected(tool.id)}
            />
          ))}
        </div>
      )}

      <ToolDetailModal tool={detailTool} onClose={() => setDetailTool(null)} />
    </div>
  );
}
