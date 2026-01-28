import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { categories } from '../data/models';
import './ModelRadarChart.css';

export default function ModelRadarChart({ model }) {
  if (!model) {
    return (
      <div className="radar-placeholder">
        <div className="placeholder-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <p className="placeholder-text">Select a model to view its performance breakdown</p>
      </div>
    );
  }

  const data = categories
    .filter((cat) => cat.id !== 'overall')
    .map((cat) => ({
      category: cat.name,
      score: model.scores[cat.id],
      fullMark: 100,
    }));

  return (
    <div className="radar-card">
      <div className="radar-header">
        <div className="radar-model-info">
          <h3 className="radar-model-name">{model.name}</h3>
          <span className="radar-model-provider">{model.provider}</span>
        </div>
        <div className="radar-overall-score">
          <span className="overall-label">Overall</span>
          <span className="overall-value">{model.scores.overall.toFixed(1)}</span>
        </div>
      </div>

      <div className="radar-chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
            <PolarGrid
              stroke="rgba(255, 255, 255, 0.1)"
              strokeDasharray="3 3"
            />
            <PolarAngleAxis
              dataKey="category"
              tick={{ fill: 'rgba(255, 255, 255, 0.6)', fontSize: 12 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: 'rgba(255, 255, 255, 0.4)', fontSize: 10 }}
              axisLine={false}
            />
            <Radar
              name={model.name}
              dataKey="score"
              stroke="#00d4ff"
              fill="url(#radarGradient)"
              fillOpacity={0.4}
              strokeWidth={2}
            />
            <Tooltip content={<CustomTooltip />} />
            <defs>
              <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.8} />
              </linearGradient>
            </defs>
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="radar-meta">
        <div className="meta-item">
          <span className="meta-label">Context</span>
          <span className="meta-value">{model.meta.contextWindow}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Cost/1M</span>
          <span className="meta-value">{model.meta.costPer1M}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Latency</span>
          <span className="meta-value">{model.meta.latency}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Released</span>
          <span className="meta-value">{model.meta.released}</span>
        </div>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    return (
      <div className="radar-tooltip">
        <span className="tooltip-category">{payload[0].payload.category}</span>
        <span className="tooltip-score">{payload[0].value.toFixed(1)}</span>
      </div>
    );
  }
  return null;
}
