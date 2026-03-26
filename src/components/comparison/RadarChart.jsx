import {
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const RATING_KEYS = [
  { key: 'overall', label: 'Overall' },
  { key: 'easeOfUse', label: 'Ease of Use' },
  { key: 'outputQuality', label: 'Quality' },
  { key: 'speed', label: 'Speed' },
  { key: 'valueForMoney', label: 'Value' },
];

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];

export default function ToolRadarChart({ tools, height = 350 }) {
  const data = RATING_KEYS.map(({ key, label }) => {
    const point = { dimension: label };
    tools.forEach(t => { point[t.id] = t.ratings[key]; });
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsRadar data={data} cx="50%" cy="50%" outerRadius="75%">
        <PolarGrid stroke="var(--color-border)" />
        <PolarAngleAxis
          dataKey="dimension"
          tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
        />
        <PolarRadiusAxis
          domain={[0, 5]}
          tickCount={6}
          tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }}
          axisLine={false}
        />
        {tools.map((tool, i) => (
          <Radar
            key={tool.id}
            name={tool.name}
            dataKey={tool.id}
            stroke={COLORS[i % COLORS.length]}
            fill={COLORS[i % COLORS.length]}
            fillOpacity={0.15}
            strokeWidth={2}
          />
        ))}
        <Legend
          wrapperStyle={{ fontSize: 12, color: 'var(--color-text-secondary)' }}
        />
      </RechartsRadar>
    </ResponsiveContainer>
  );
}
