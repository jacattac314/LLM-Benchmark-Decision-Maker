import { useState, useEffect } from 'react';
import './ConnectModal.css';

export default function ConnectModal({ model, isOpen, onClose, onConnect }) {
  const [apiKey, setApiKey] = useState('');
  const [endpoint, setEndpoint] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  useEffect(() => {
    if (model) {
      setEndpoint(getDefaultEndpoint(model.provider));
    }
  }, [model]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !model) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsConnecting(true);

    // Simulate connection test
    await new Promise((resolve) => setTimeout(resolve, 1500));

    onConnect({
      modelId: model.id,
      apiKey,
      endpoint,
      connectedAt: new Date().toISOString(),
    });

    setIsConnecting(false);
    setApiKey('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal-header">
          <div className="modal-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h2 className="modal-title">Connect to {model.name}</h2>
          <p className="modal-subtitle">Configure your API connection to start using this model</p>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="endpoint" className="form-label">API Endpoint</label>
            <input
              type="url"
              id="endpoint"
              className="form-input"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              placeholder="https://api.example.com/v1"
              required
            />
            <span className="form-hint">The base URL for API requests</span>
          </div>

          <div className="form-group">
            <label htmlFor="apiKey" className="form-label">API Key</label>
            <div className="input-with-toggle">
              <input
                type={showApiKey ? 'text' : 'password'}
                id="apiKey"
                className="form-input"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
                required
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowApiKey(!showApiKey)}
              >
                {showApiKey ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            <span className="form-hint">Your API key will be stored locally and encrypted</span>
          </div>

          <div className="provider-info">
            <span className="provider-label">Provider:</span>
            <span className="provider-value">{model.provider}</span>
            <a
              href={getProviderDocsUrl(model.provider)}
              target="_blank"
              rel="noopener noreferrer"
              className="provider-docs"
            >
              View API Docs
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isConnecting}>
              {isConnecting ? (
                <>
                  <span className="spinner" />
                  Connecting...
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  Connect
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function getDefaultEndpoint(provider) {
  const endpoints = {
    Anthropic: 'https://api.anthropic.com/v1',
    OpenAI: 'https://api.openai.com/v1',
    Google: 'https://generativelanguage.googleapis.com/v1',
    Meta: 'https://api.together.xyz/v1',
    Mistral: 'https://api.mistral.ai/v1',
    DeepSeek: 'https://api.deepseek.com/v1',
  };
  return endpoints[provider] || 'https://api.example.com/v1';
}

function getProviderDocsUrl(provider) {
  const docs = {
    Anthropic: 'https://docs.anthropic.com/en/api',
    OpenAI: 'https://platform.openai.com/docs',
    Google: 'https://ai.google.dev/docs',
    Meta: 'https://docs.together.ai',
    Mistral: 'https://docs.mistral.ai',
    DeepSeek: 'https://platform.deepseek.com/docs',
  };
  return docs[provider] || '#';
}
