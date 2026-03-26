const VARIANT_CLASSES = {
  'General Assistant': 'bg-blue-500/15 text-blue-400 dark:text-blue-300',
  'Code Assistant': 'bg-green-500/15 text-green-600 dark:text-green-300',
  'Image Generation': 'bg-purple-500/15 text-purple-600 dark:text-purple-300',
  'Writing': 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  'Research': 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300',
  'Audio/Video': 'bg-rose-500/15 text-rose-600 dark:text-rose-300',
  'Specialized': 'bg-gray-500/15 text-gray-600 dark:text-gray-300',
  free: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  freemium: 'bg-blue-500/15 text-blue-600 dark:text-blue-300',
  paid: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  enterprise: 'bg-purple-500/15 text-purple-600 dark:text-purple-300',
};

export default function Badge({ label, className = '' }) {
  const variant = VARIANT_CLASSES[label] || 'bg-gray-500/15 text-gray-600 dark:text-gray-300';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variant} ${className}`}>
      {label}
    </span>
  );
}
