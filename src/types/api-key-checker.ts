export interface ProviderConfig {
  id: string;
  label: string;
  icon: string;
  hasBalance: boolean;
  defaultBase: string;
  defaultModel: string;
  checkFunction: string;
  fetchModels: string;
}

export interface ProviderSettings {
  baseUrl: string;
  model: string;
  apiKey: string;
  [key: string]: string;
}

export interface TokenResult {
  key: string;
  status: 'valid' | 'lowBalance' | 'zeroBalance' | 'rateLimit' | 'invalid' | 'duplicate';
  balance?: number;
  message?: string;
  error?: string;
  provider: string;
  originalOrder: number;
}

export interface CheckResult {
  valid: TokenResult[];
  lowBalance: TokenResult[];
  zeroBalance: TokenResult[];
  rateLimit: TokenResult[];
  invalid: TokenResult[];
  duplicate: TokenResult[];
}

export interface CheckOptions {
  threshold: number;
  concurrency: number;
}

export interface ModelListResponse {
  models: string[];
  error?: string;
}