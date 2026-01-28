import { useState } from 'react';
import Header from './components/Header';
import TaskSelector from './components/TaskSelector';
import Leaderboard from './components/Leaderboard';
import ModelRadarChart from './components/ModelRadarChart';
import { getTopModelsForTask } from './data/models';
import './App.css';

function App() {
  const [selectedTask, setSelectedTask] = useState('all');
  const [selectedModel, setSelectedModel] = useState(null);

  const handleTaskChange = (taskId) => {
    setSelectedTask(taskId);
    // Auto-select top model for new task
    const topModels = getTopModelsForTask(taskId);
    if (topModels.length > 0) {
      setSelectedModel(topModels[0]);
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="hero">
          <h1 className="hero-title">
            Find Your Perfect
            <span className="gradient-text"> AI Model</span>
          </h1>
          <p className="hero-subtitle">
            Compare performance across 10+ leading LLMs. Data-driven insights to match models to your specific needs.
          </p>
        </div>

        <TaskSelector
          selectedTask={selectedTask}
          onSelectTask={handleTaskChange}
        />

        <div className="dashboard-grid">
          <div className="dashboard-main">
            <Leaderboard
              selectedTask={selectedTask}
              onSelectModel={setSelectedModel}
              selectedModel={selectedModel}
            />
          </div>
          <aside className="dashboard-sidebar">
            <div className="sidebar-sticky">
              <ModelRadarChart model={selectedModel} />
            </div>
          </aside>
        </div>

        <footer className="footer">
          <p className="footer-text">
            Benchmark data updated monthly. Scores based on standardized evaluation protocols.
          </p>
          <div className="footer-links">
            <a href="#methodology">Methodology</a>
            <a href="#api">API</a>
            <a href="#github">GitHub</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
