import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskSelector from './components/TaskSelector';
import Leaderboard from './components/Leaderboard';
import ModelRadarChart from './components/ModelRadarChart';
import ConnectModal from './components/ConnectModal';
import { getTopModelsForTask } from './data/models';
import './App.css';

const STORAGE_KEY = 'llm-benchmark-connections';

function App() {
  const [selectedTask, setSelectedTask] = useState('all');
  const [selectedModel, setSelectedModel] = useState(null);
  const [connectModalModel, setConnectModalModel] = useState(null);
  const [connectedModels, setConnectedModels] = useState({});

  // Load connections from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setConnectedModels(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved connections:', e);
      }
    }
  }, []);

  // Save connections to localStorage
  useEffect(() => {
    if (Object.keys(connectedModels).length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(connectedModels));
    }
  }, [connectedModels]);

  const handleTaskChange = (taskId) => {
    setSelectedTask(taskId);
    const topModels = getTopModelsForTask(taskId);
    if (topModels.length > 0) {
      setSelectedModel(topModels[0]);
    }
  };

  const handleConnect = (connectionData) => {
    setConnectedModels((prev) => ({
      ...prev,
      [connectionData.modelId]: connectionData,
    }));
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
              onConnectModel={setConnectModalModel}
              connectedModels={connectedModels}
            />
          </div>
          <aside className="dashboard-sidebar">
            <div className="sidebar-sticky">
              <ModelRadarChart
                model={selectedModel}
                isConnected={selectedModel ? !!connectedModels[selectedModel.id] : false}
              />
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

      <ConnectModal
        model={connectModalModel}
        isOpen={!!connectModalModel}
        onClose={() => setConnectModalModel(null)}
        onConnect={handleConnect}
      />
    </div>
  );
}

export default App;
