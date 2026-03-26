const GRADIENTS = {
  'chatgpt': 'from-green-400 to-emerald-600',
  'claude': 'from-orange-400 to-amber-600',
  'gemini': 'from-blue-400 to-indigo-600',
  'perplexity': 'from-teal-400 to-cyan-600',
  'copilot': 'from-gray-400 to-slate-600',
  'cursor': 'from-violet-400 to-purple-600',
  'midjourney': 'from-indigo-400 to-blue-700',
  'dalle3': 'from-lime-400 to-green-600',
  'stable-diffusion': 'from-purple-400 to-fuchsia-600',
  'jasper': 'from-red-400 to-rose-600',
  'copyai': 'from-sky-400 to-blue-600',
  'notion-ai': 'from-stone-400 to-neutral-700',
  'runway': 'from-pink-400 to-rose-600',
  'elevenlabs': 'from-blue-400 to-violet-600',
  'suno': 'from-yellow-400 to-orange-600',
  'huggingchat': 'from-amber-400 to-yellow-600',
  'v0': 'from-zinc-400 to-gray-700',
  'bolt': 'from-cyan-400 to-blue-600',
  'lovable': 'from-rose-400 to-pink-600',
  'mistral-le-chat': 'from-orange-400 to-red-600',
};

export default function LogoAvatar({ id, name, size = 'md' }) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-lg',
    lg: 'w-14 h-14 text-2xl',
  };

  const gradient = GRADIENTS[id] || 'from-blue-400 to-purple-600';

  return (
    <div
      className={`${sizeClasses[size]} rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold shrink-0`}
      aria-hidden="true"
    >
      {name.charAt(0)}
    </div>
  );
}
