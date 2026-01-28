import { tasks } from '../data/models';
import './TaskSelector.css';

export default function TaskSelector({ selectedTask, onSelectTask }) {
  return (
    <section className="task-selector">
      <div className="task-selector-header">
        <h2 className="section-title">What are you building?</h2>
        <p className="section-subtitle">Select your primary use case to find the best model</p>
      </div>
      <div className="task-grid">
        {tasks.map((task) => (
          <button
            key={task.id}
            className={`task-card ${selectedTask === task.id ? 'active' : ''}`}
            onClick={() => onSelectTask(task.id)}
          >
            <span className="task-icon">{getTaskIcon(task.id)}</span>
            <span className="task-name">{task.name}</span>
            <span className="task-description">{task.description}</span>
            {selectedTask === task.id && <div className="task-active-indicator" />}
          </button>
        ))}
      </div>
    </section>
  );
}

function getTaskIcon(taskId) {
  const icons = {
    all: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    coding: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16,18 22,12 16,6"/>
        <polyline points="8,6 2,12 8,18"/>
      </svg>
    ),
    math: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
    ),
    reasoning: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
        <path d="M12 2a10 10 0 0 1 10 10"/>
        <circle cx="12" cy="12" r="6"/>
      </svg>
    ),
    writing: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 19l7-7 3 3-7 7-3-3z"/>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
        <path d="M2 2l7.586 7.586"/>
      </svg>
    ),
    analysis: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  };
  return icons[taskId] || icons.all;
}
