const config = {
  openrouter: {
    apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || '',
    model: import.meta.env.VITE_OPENROUTER_MODEL || 'tencent/hy3:free',
    temperature: parseFloat(import.meta.env.VITE_AI_TEMPERATURE || '0.7'),
    maxTokens: parseInt(import.meta.env.VITE_AI_MAX_TOKENS || '2048', 10),
    enabled: import.meta.env.VITE_AI_ENABLED !== 'false',
    endpoint: 'https://openrouter.ai/api/v1/chat/completions'
  },
  app: {
    name: 'AB1 Muslim',
    tagline: 'Premium Islamic Companion',
    version: '1.0.0'
  }
}

export default config
