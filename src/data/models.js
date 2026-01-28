export const categories = [
  { id: 'overall', name: 'Overall', icon: 'chart' },
  { id: 'coding', name: 'Coding', icon: 'code' },
  { id: 'math', name: 'Math', icon: 'calculator' },
  { id: 'reasoning', name: 'Reasoning', icon: 'brain' },
  { id: 'writing', name: 'Writing', icon: 'pen' },
  { id: 'analysis', name: 'Data Analysis', icon: 'data' },
];

export const tasks = [
  { id: 'all', name: 'All Tasks', description: 'General purpose usage' },
  { id: 'coding', name: 'Code Generation', description: 'Writing and debugging code' },
  { id: 'math', name: 'Mathematical', description: 'Complex calculations and proofs' },
  { id: 'reasoning', name: 'Logical Reasoning', description: 'Problem solving and analysis' },
  { id: 'writing', name: 'Creative Writing', description: 'Content and copywriting' },
  { id: 'analysis', name: 'Data Analysis', description: 'Interpreting datasets and trends' },
];

export const models = [
  {
    id: 'claude-opus-4',
    name: 'Claude Opus 4',
    provider: 'Anthropic',
    scores: {
      overall: 89.2,
      coding: 92.1,
      math: 87.5,
      reasoning: 91.3,
      writing: 88.4,
      analysis: 86.9,
    },
    meta: {
      contextWindow: '200K',
      costPer1M: '$15.00',
      latency: '2.1s',
      released: '2025-03',
    },
  },
  {
    id: 'gpt-5',
    name: 'GPT-5',
    provider: 'OpenAI',
    scores: {
      overall: 88.7,
      coding: 90.3,
      math: 89.1,
      reasoning: 88.9,
      writing: 87.2,
      analysis: 88.0,
    },
    meta: {
      contextWindow: '128K',
      costPer1M: '$20.00',
      latency: '1.8s',
      released: '2025-05',
    },
  },
  {
    id: 'gemini-2-ultra',
    name: 'Gemini 2 Ultra',
    provider: 'Google',
    scores: {
      overall: 87.4,
      coding: 88.2,
      math: 90.5,
      reasoning: 86.1,
      writing: 84.9,
      analysis: 87.3,
    },
    meta: {
      contextWindow: '1M',
      costPer1M: '$12.50',
      latency: '2.4s',
      released: '2025-02',
    },
  },
  {
    id: 'claude-sonnet-4',
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    scores: {
      overall: 84.6,
      coding: 86.8,
      math: 82.3,
      reasoning: 85.9,
      writing: 86.1,
      analysis: 81.7,
    },
    meta: {
      contextWindow: '200K',
      costPer1M: '$3.00',
      latency: '1.2s',
      released: '2025-04',
    },
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    scores: {
      overall: 82.1,
      coding: 84.5,
      math: 79.8,
      reasoning: 83.2,
      writing: 82.9,
      analysis: 80.1,
    },
    meta: {
      contextWindow: '128K',
      costPer1M: '$5.00',
      latency: '0.9s',
      released: '2024-05',
    },
  },
  {
    id: 'llama-4-405b',
    name: 'Llama 4 405B',
    provider: 'Meta',
    scores: {
      overall: 81.3,
      coding: 83.7,
      math: 80.2,
      reasoning: 81.8,
      writing: 79.4,
      analysis: 81.5,
    },
    meta: {
      contextWindow: '128K',
      costPer1M: '$2.00',
      latency: '1.5s',
      released: '2025-01',
    },
  },
  {
    id: 'mistral-large-3',
    name: 'Mistral Large 3',
    provider: 'Mistral',
    scores: {
      overall: 79.8,
      coding: 81.2,
      math: 77.9,
      reasoning: 80.5,
      writing: 80.1,
      analysis: 79.2,
    },
    meta: {
      contextWindow: '128K',
      costPer1M: '$4.00',
      latency: '1.1s',
      released: '2025-02',
    },
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    scores: {
      overall: 78.5,
      coding: 85.3,
      math: 82.1,
      reasoning: 76.2,
      writing: 71.8,
      analysis: 77.1,
    },
    meta: {
      contextWindow: '64K',
      costPer1M: '$0.50',
      latency: '1.3s',
      released: '2024-12',
    },
  },
  {
    id: 'gemini-2-flash',
    name: 'Gemini 2 Flash',
    provider: 'Google',
    scores: {
      overall: 76.2,
      coding: 78.1,
      math: 75.4,
      reasoning: 76.8,
      writing: 75.9,
      analysis: 74.8,
    },
    meta: {
      contextWindow: '1M',
      costPer1M: '$0.35',
      latency: '0.4s',
      released: '2025-01',
    },
  },
  {
    id: 'claude-haiku-4',
    name: 'Claude Haiku 4',
    provider: 'Anthropic',
    scores: {
      overall: 74.8,
      coding: 76.2,
      math: 72.1,
      reasoning: 75.4,
      writing: 76.8,
      analysis: 73.5,
    },
    meta: {
      contextWindow: '200K',
      costPer1M: '$0.25',
      latency: '0.3s',
      released: '2025-04',
    },
  },
];

export const getModelsByTask = (taskId) => {
  if (taskId === 'all') {
    return [...models].sort((a, b) => b.scores.overall - a.scores.overall);
  }
  return [...models].sort((a, b) => b.scores[taskId] - a.scores[taskId]);
};

export const getTopModelsForTask = (taskId, count = 3) => {
  return getModelsByTask(taskId).slice(0, count);
};
