import { useState } from 'react';
import { getModelsByTask, categories } from '../data/models';
import './Leaderboard.css';

export default function Leaderboard({
  selectedTask,
  onSelectModel,
  selectedModel,
  onConnectModel,
  connectedModels = {}
}) {
  const [sortBy, setSortBy] = useState(selectedTask === 'all' ? 'overall' : selectedTask);
  const models = getModelsByTask(selectedTask);

  const handleSort = (category) => {
    setSortBy(category);
  };

  const sortedModels = [...models].sort((a, b) => b.scores[sortBy] - a.scores[sortBy]);

  const handleConnect = (e, model) => {
    e.stopPropagation();
    onConnectModel(model);
  };

  return (
    <section className="leaderboard">
      <div className="leaderboard-header">
        <h2 className="section-title">Model Rankings</h2>
        <div className="sort-controls">
          <span className="sort-label">Sort by:</span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`sort-btn ${sortBy === cat.id ? 'active' : ''}`}
              onClick={() => handleSort(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="leaderboard-table-wrapper">
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th className="col-rank">#</th>
              <th className="col-model">Model</th>
              <th className="col-score">Score</th>
              <th className="col-meta">Context</th>
              <th className="col-meta">Cost/1M</th>
              <th className="col-meta">Latency</th>
              <th className="col-bar">Performance</th>
              <th className="col-action">Connect</th>
            </tr>
          </thead>
          <tbody>
            {sortedModels.map((model, index) => {
              const score = model.scores[sortBy];
              const isTop3 = index < 3;
              const isSelected = selectedModel?.id === model.id;
              const isConnected = connectedModels[model.id];

              return (
                <tr
                  key={model.id}
                  className={`model-row ${isTop3 ? 'top-3' : ''} ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectModel(model)}
                >
                  <td className="col-rank">
                    <span className={`rank rank-${index + 1}`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="col-model">
                    <div className="model-info">
                      <span className="model-name">{model.name}</span>
                      <span className="model-provider">{model.provider}</span>
                    </div>
                  </td>
                  <td className="col-score">
                    <span className="score-value">{score.toFixed(1)}</span>
                  </td>
                  <td className="col-meta">{model.meta.contextWindow}</td>
                  <td className="col-meta">{model.meta.costPer1M}</td>
                  <td className="col-meta">{model.meta.latency}</td>
                  <td className="col-bar">
                    <div className="score-bar-container">
                      <div
                        className="score-bar"
                        style={{ width: `${score}%` }}
                      >
                        <div className="score-bar-glow" />
                      </div>
                    </div>
                  </td>
                  <td className="col-action">
                    <button
                      className={`connect-btn ${isConnected ? 'connected' : ''}`}
                      onClick={(e) => handleConnect(e, model)}
                    >
                      {isConnected ? (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                          </svg>
                          <span>Connected</span>
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                          <span>Connect</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
