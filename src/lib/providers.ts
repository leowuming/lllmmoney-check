import { ProviderConfig } from '@/types/api-key-checker';

export const PROVIDERS: Record<string, ProviderConfig> = {
  openai: {
    id: 'openai',
    label: 'OpenAI',
    icon: '🤖',
    hasBalance: false,
    defaultBase: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    checkFunction: 'checkOpenAIToken',
    fetchModels: 'fetchOpenAIModels'
  },
  anthropic: {
    id: 'anthropic',
    label: 'Anthropic',
    icon: '🔮',
    hasBalance: false,
    defaultBase: 'https://api.anthropic.com/v1',
    defaultModel: 'claude-3-5-haiku-20241022',
    checkFunction: 'checkAnthropicToken',
    fetchModels: 'fetchAnthropicModels'
  },
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    icon: '✨',
    hasBalance: false,
    defaultBase: 'https://generativelanguage.googleapis.com',
    defaultModel: 'gemini-2.5-flash',
    checkFunction: 'checkGeminiToken',
    fetchModels: 'fetchGoogleModels'
  },
  xai: {
    id: 'xai',
    label: 'X AI',
    icon: '🚀',
    hasBalance: false,
    defaultBase: 'https://api.x.ai/v1',
    defaultModel: 'grok-3-latest',
    checkFunction: 'checkXaiToken',
    fetchModels: 'fetchXAIModels'
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter',
    icon: '🌐',
    hasBalance: true,
    defaultBase: 'https://openrouter.ai/api/v1',
    defaultModel: 'mistralai/mistral-7b-instruct:free',
    checkFunction: 'checkOpenRouterToken',
    fetchModels: 'fetchOpenRouterModels'
  },
  groq: {
    id: 'groq',
    label: 'Groq',
    icon: '🥗',
    hasBalance: false,
    defaultBase: 'https://api.groq.com/openai/v1',
    defaultModel: 'llama3-70b-8192',
    checkFunction: 'checkGroqToken',
    fetchModels: 'fetchGroqModels'
  },
  github: {
    id: 'github',
    label: 'GitHub Models',
    icon: '🐱',
    hasBalance: false,
    defaultBase: 'https://models.inference.ai.azure.com',
    defaultModel: 'gpt-4o-mini',
    checkFunction: 'checkGitHubToken',
    fetchModels: 'fetchGitHubModels'
  },
  siliconflow: {
    id: 'siliconflow',
    label: 'SiliconFlow',
    icon: '💧',
    hasBalance: true,
    defaultBase: 'https://api.siliconflow.cn/v1',
    defaultModel: 'Qwen/Qwen2.5-7B-Instruct',
    checkFunction: 'checkSiliconFlowToken',
    fetchModels: 'fetchSiliconFlowModels'
  },
  deepseek: {
    id: 'deepseek',
    label: 'DeepSeek',
    icon: '🔍',
    hasBalance: true,
    defaultBase: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    checkFunction: 'checkDeepSeekToken',
    fetchModels: 'fetchDeepSeekModels'
  },
  moonshot: {
    id: 'moonshot',
    label: 'Moonshot',
    icon: '🌙',
    hasBalance: true,
    defaultBase: 'https://api.moonshot.cn/v1',
    defaultModel: 'kimi-latest',
    checkFunction: 'checkMoonshotToken',
    fetchModels: 'fetchMoonshotModels'
  },
  aliyun: {
    id: 'aliyun',
    label: 'Aliyun',
    icon: '☁️',
    hasBalance: false,
    defaultBase: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-turbo',
    checkFunction: 'checkAliyunToken',
    fetchModels: 'fetchAliyunModels'
  },
  zhipu: {
    id: 'zhipu',
    label: 'Zhipu',
    icon: '〽️',
    hasBalance: false,
    defaultBase: 'https://open.bigmodel.cn/api/paas/v4',
    defaultModel: 'glm-4.5-air',
    checkFunction: 'checkZhipuToken',
    fetchModels: 'fetchZhipuModels'
  }
};