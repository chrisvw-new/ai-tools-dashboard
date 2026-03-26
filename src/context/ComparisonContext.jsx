import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ComparisonContext = createContext();

export function ComparisonProvider({ children }) {
  const [selectedIds, setSelectedIds] = useLocalStorage('comparison-tools', []);

  const toggleTool = useCallback((id) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(i => i !== id);
      }
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  }, [setSelectedIds]);

  const clearAll = useCallback(() => setSelectedIds([]), [setSelectedIds]);

  const isSelected = useCallback((id) => selectedIds.includes(id), [selectedIds]);

  return (
    <ComparisonContext.Provider value={{ selectedIds, toggleTool, clearAll, isSelected }}>
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (!context) throw new Error('useComparison must be used within ComparisonProvider');
  return context;
}
