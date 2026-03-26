import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Check, AlertTriangle, Globe, Code, Cpu } from 'lucide-react';
import Badge from '../common/Badge';
import StarRating from '../common/StarRating';
import LogoAvatar from '../common/LogoAvatar';
import ToolRadarChart from '../comparison/RadarChart';

const RATING_LABELS = {
  overall: 'Overall',
  easeOfUse: 'Ease of Use',
  outputQuality: 'Output Quality',
  speed: 'Speed',
  valueForMoney: 'Value for Money',
};

const FEATURE_LABELS = {
  'text-generation': 'Text Generation',
  'code-generation': 'Code Generation',
  'image-generation': 'Image Generation',
  'audio': 'Audio',
  'video': 'Video',
  'web-browsing': 'Web Browsing',
  'file-analysis': 'File Analysis',
  'plugins': 'Plugins',
  'api-access': 'API Access',
  'collaboration': 'Collaboration',
  'self-hosted': 'Self-Hosted',
};

export default function ToolDetailModal({ tool, onClose }) {
  const overlayRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!tool) return;
    previousFocus.current = document.activeElement;

    const handleEscape = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
      previousFocus.current?.focus();
    };
  }, [tool, onClose]);

  if (!tool) return null;

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in"
      onClick={e => { if (e.target === overlayRef.current) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[var(--color-surface)] border-b border-[var(--color-border)] p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <LogoAvatar id={tool.id} name={tool.name} size="lg" />
            <div>
              <h2 id="modal-title" className="text-xl font-bold">{tool.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge label={tool.category} />
                <Badge label={tool.pricing} />
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[var(--color-surface-overlay)] transition-colors"
            aria-label="Close detail modal"
            autoFocus
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Pricing */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">Pricing</h3>
            <p className="text-[var(--color-text-secondary)]">{tool.pricingDetail}</p>
          </div>

          {/* Ratings */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Ratings</h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(RATING_LABELS).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between p-2 rounded-lg bg-[var(--color-surface-raised)]">
                  <span className="text-sm text-[var(--color-text-secondary)]">{label}</span>
                  <StarRating value={tool.ratings[key]} size={14} />
                </div>
              ))}
            </div>
          </div>

          {/* Radar Chart */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-3">Rating Overview</h3>
            <ToolRadarChart tools={[tool]} height={280} />
          </div>

          {/* Model Info */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">Model Information</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                <Globe className="w-4 h-4 shrink-0" />
                <span>Provider: <strong>{tool.modelInfo.provider}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                <Cpu className="w-4 h-4 shrink-0" />
                <span>Models: {tool.modelInfo.models.join(', ')}</span>
              </div>
              {tool.modelInfo.contextWindow && (
                <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                  <Code className="w-4 h-4 shrink-0" />
                  <span>Context: {tool.modelInfo.contextWindow}</span>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">Features</h3>
            <div className="flex flex-wrap gap-2">
              {tool.features.map(f => (
                <span key={f} className="px-3 py-1 rounded-lg bg-[var(--color-surface-overlay)] text-sm text-[var(--color-text-secondary)]">
                  {FEATURE_LABELS[f] || f}
                </span>
              ))}
            </div>
          </div>

          {/* Best For */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">Best For</h3>
            <ul className="space-y-1.5">
              {tool.bestFor.map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Limitations */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">Limitations</h3>
            <ul className="space-y-1.5">
              {tool.limitations.map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
