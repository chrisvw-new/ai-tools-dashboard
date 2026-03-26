import { useState, useMemo } from 'react';
import tools from '../data/tools.json';
import CategoryGroup from '../components/category/CategoryGroup';
import ToolDetailModal from '../components/modal/ToolDetailModal';

const CATEGORY_ORDER = ['General Assistant', 'Code Assistant', 'Image Generation', 'Writing', 'Research', 'Audio/Video'];

export default function CategoryPage() {
  const [detailTool, setDetailTool] = useState(null);

  const grouped = useMemo(() => {
    const map = {};
    tools.forEach(t => {
      if (!map[t.category]) map[t.category] = [];
      map[t.category].push(t);
    });
    return CATEGORY_ORDER.filter(c => map[c]).map(c => ({ category: c, tools: map[c] }));
  }, []);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold mb-1">Categories</h1>
        <p className="text-sm text-[var(--color-text-muted)]">AI tools organized by category</p>
      </div>

      {grouped.map(({ category, tools }) => (
        <div key={category} className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-2xl p-5">
          <CategoryGroup
            category={category}
            tools={tools}
            onOpenDetail={setDetailTool}
          />
        </div>
      ))}

      <ToolDetailModal tool={detailTool} onClose={() => setDetailTool(null)} />
    </div>
  );
}
