import LogoAvatar from '../common/LogoAvatar';
import StarRating from '../common/StarRating';
import Badge from '../common/Badge';

const RATING_ROWS = [
  { key: 'overall', label: 'Overall Rating' },
  { key: 'easeOfUse', label: 'Ease of Use' },
  { key: 'outputQuality', label: 'Output Quality' },
  { key: 'speed', label: 'Speed' },
  { key: 'valueForMoney', label: 'Value for Money' },
];

const FEATURE_LABELS = {
  'text-generation': 'Text',
  'code-generation': 'Code',
  'image-generation': 'Images',
  'audio': 'Audio',
  'video': 'Video',
  'web-browsing': 'Web',
  'file-analysis': 'Files',
  'plugins': 'Plugins',
  'api-access': 'API',
  'collaboration': 'Collab',
  'self-hosted': 'Self-Hosted',
};

function getWinners(tools, getValue) {
  const values = tools.map(getValue);
  const max = Math.max(...values);
  return values.map(v => v === max && max > 0);
}

function getPriceWinners(tools) {
  const order = { free: 0, freemium: 1, paid: 2, enterprise: 3 };
  const values = tools.map(t => order[t.pricing] ?? 2);
  const min = Math.min(...values);
  return values.map(v => v === min);
}

export default function ComparisonTable({ tools }) {
  if (tools.length === 0) return null;

  return (
    <div className="overflow-x-auto -mx-4 px-4">
      <table className="w-full min-w-[600px] border-collapse">
        <thead>
          <tr>
            <th scope="col" className="text-left p-3 text-sm font-medium text-[var(--color-text-muted)] w-40">
              Attribute
            </th>
            {tools.map(tool => (
              <th key={tool.id} scope="col" className="p-3 text-center">
                <div className="flex flex-col items-center gap-2">
                  <LogoAvatar id={tool.id} name={tool.name} />
                  <span className="font-semibold text-sm">{tool.name}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {/* Category */}
          <tr className="bg-[var(--color-surface-raised)]/50">
            <th scope="row" className="text-left p-3 text-sm font-medium text-[var(--color-text-secondary)]">Category</th>
            {tools.map(tool => (
              <td key={tool.id} className="p-3 text-center">
                <Badge label={tool.category} />
              </td>
            ))}
          </tr>

          {/* Pricing */}
          {(() => {
            const winners = getPriceWinners(tools);
            return (
              <tr>
                <th scope="row" className="text-left p-3 text-sm font-medium text-[var(--color-text-secondary)]">Pricing</th>
                {tools.map((tool, i) => (
                  <td key={tool.id} className={`p-3 text-center text-sm ${winners[i] ? 'bg-green-500/15 font-semibold' : ''}`}>
                    <Badge label={tool.pricing} />
                    <p className="mt-1 text-xs text-[var(--color-text-muted)]">{tool.pricingDetail}</p>
                  </td>
                ))}
              </tr>
            );
          })()}

          {/* Ratings */}
          {RATING_ROWS.map(({ key, label }) => {
            const winners = getWinners(tools, t => t.ratings[key]);
            return (
              <tr key={key} className="even:bg-[var(--color-surface-raised)]/50">
                <th scope="row" className="text-left p-3 text-sm font-medium text-[var(--color-text-secondary)]">{label}</th>
                {tools.map((tool, i) => (
                  <td key={tool.id} className={`p-3 text-center ${winners[i] ? 'bg-green-500/15 font-semibold' : ''}`}>
                    <div className="flex justify-center">
                      <StarRating value={tool.ratings[key]} size={14} />
                    </div>
                  </td>
                ))}
              </tr>
            );
          })}

          {/* Context Window */}
          <tr className="bg-[var(--color-surface-raised)]/50">
            <th scope="row" className="text-left p-3 text-sm font-medium text-[var(--color-text-secondary)]">Context Window</th>
            {tools.map(tool => (
              <td key={tool.id} className="p-3 text-center text-sm text-[var(--color-text-secondary)]">
                {tool.modelInfo.contextWindow || 'N/A'}
              </td>
            ))}
          </tr>

          {/* Provider */}
          <tr>
            <th scope="row" className="text-left p-3 text-sm font-medium text-[var(--color-text-secondary)]">Provider</th>
            {tools.map(tool => (
              <td key={tool.id} className="p-3 text-center text-sm text-[var(--color-text-secondary)]">
                {tool.modelInfo.provider}
              </td>
            ))}
          </tr>

          {/* Features */}
          <tr className="bg-[var(--color-surface-raised)]/50">
            <th scope="row" className="text-left p-3 text-sm font-medium text-[var(--color-text-secondary)]">Features</th>
            {tools.map(tool => (
              <td key={tool.id} className="p-3 text-center">
                <div className="flex flex-wrap justify-center gap-1">
                  {tool.features.map(f => (
                    <span key={f} className="text-xs px-1.5 py-0.5 rounded bg-[var(--color-surface-overlay)] text-[var(--color-text-muted)]">
                      {FEATURE_LABELS[f] || f}
                    </span>
                  ))}
                </div>
              </td>
            ))}
          </tr>

          {/* Best For */}
          <tr>
            <th scope="row" className="text-left p-3 text-sm font-medium text-[var(--color-text-secondary)]">Best For</th>
            {tools.map(tool => (
              <td key={tool.id} className="p-3 text-center text-sm text-[var(--color-text-secondary)]">
                {tool.bestFor.join(', ')}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
