import { useState, useRef, useEffect } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import LogoAvatar from '../common/LogoAvatar';

export default function ToolSelector({ allTools, selectedIds, onToggle }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filtered = allTools.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedTools = allTools.filter(t => selectedIds.includes(t.id));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {selectedTools.map(tool => (
          <div
            key={tool.id}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/15 text-blue-400 text-sm"
          >
            <LogoAvatar id={tool.id} name={tool.name} size="sm" />
            <span>{tool.name}</span>
            <button
              onClick={() => onToggle(tool.id)}
              className="hover:text-blue-200 transition-colors"
              aria-label={`Remove ${tool.name}`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div ref={dropdownRef} className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-[var(--color-surface-raised)] border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-blue-500/50 transition-colors"
          disabled={selectedIds.length >= 4}
        >
          <span>{selectedIds.length >= 4 ? 'Maximum 4 tools selected' : 'Add a tool to compare...'}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-xl shadow-xl z-20 overflow-hidden">
            <div className="p-2 border-b border-[var(--color-border)]">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search tools..."
                  className="w-full pl-8 pr-3 py-2 rounded-lg bg-[var(--color-surface)] text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
                  autoFocus
                />
              </div>
            </div>
            <div className="max-h-60 overflow-y-auto">
              {filtered.map(tool => {
                const isSelected = selectedIds.includes(tool.id);
                return (
                  <button
                    key={tool.id}
                    onClick={() => { onToggle(tool.id); if (!isSelected) setIsOpen(false); }}
                    disabled={!isSelected && selectedIds.length >= 4}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                      isSelected
                        ? 'bg-blue-500/10 text-blue-400'
                        : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-overlay)]'
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                  >
                    <LogoAvatar id={tool.id} name={tool.name} size="sm" />
                    <span>{tool.name}</span>
                    <span className="ml-auto text-xs text-[var(--color-text-muted)]">{tool.category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
