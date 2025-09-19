import { NextRequest, NextResponse } from 'next/server';
import { PROVIDERS } from '@/lib/providers';
import { ModelListResponse } from '@/types/api-key-checker';

// 获取 OpenAI 模型列表
async function fetchOpenAIModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUrl: `${baseUrl}/models`,
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const models = Array.isArray(data) ? data.map(m => m.id) : data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 Anthropic 模型列表
async function fetchAnthropicModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'x-api-key': token,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(model => model.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 Google Gemini 模型列表
async function fetchGoogleModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/v1beta/models?key=${token}`, {
      method: 'GET',
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.models
        ?.filter((m: any) => m.supportedGenerationMethods?.includes('generateContent') && !m.name.includes('embedding'))
        ?.map((m: any) => m.name.replace('models/', '')) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 X.AI 模型列表
async function fetchXAIModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 OpenRouter 模型列表
async function fetchOpenRouterModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 Groq 模型列表
async function fetchGroqModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 GitHub Models 模型列表
async function fetchGitHubModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 SiliconFlow 模型列表
async function fetchSiliconFlowModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 DeepSeek 模型列表
async function fetchDeepSeekModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 Moonshot 模型列表
async function fetchMoonshotModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 Aliyun 模型列表
async function fetchAliyunModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 获取 Zhipu 模型列表
async function fetchZhipuModels(token: string, baseUrl: string): Promise<ModelListResponse> {
  try {
    const response = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.data?.map(m => m.id) || [];
      return { models };
    } else {
      const error = await response.json();
      return { models: [], error: error.error?.message || '获取模型列表失败' };
    }
  } catch (error) {
    return { models: [], error: error instanceof Error ? error.message : '未知错误' };
  }
}

// 模型获取函数映射
const modelFetchFunctions: Record<string, (token: string, baseUrl: string) => Promise<ModelListResponse>> = {
  fetchOpenAIModels,
  fetchAnthropicModels,
  fetchGoogleModels,
  fetchXAIModels,
  fetchOpenRouterModels,
  fetchGroqModels,
  fetchGitHubModels,
  fetchSiliconFlowModels,
  fetchDeepSeekModels,
  fetchMoonshotModels,
  fetchAliyunModels,
  fetchZhipuModels,
};

export async function POST(request: NextRequest) {
  try {
    const { token, provider, baseUrl }: {
      token: string;
      provider: string;
      baseUrl: string;
    } = await request.json();

    if (!token || !provider || !baseUrl) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }

    const providerConfig = PROVIDERS[provider];
    if (!providerConfig) {
      return NextResponse.json(
        { error: '不支持的 Provider' },
        { status: 400 }
      );
    }

    const fetchFunction = modelFetchFunctions[providerConfig.fetchModels];
    if (!fetchFunction) {
      return NextResponse.json(
        { error: 'Provider 模型获取函数未实现' },
        { status: 400 }
      );
    }

    const result = await fetchFunction(token, baseUrl);
    return NextResponse.json(result);

  } catch (error) {
    console.error('获取模型列表错误:', error);
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    );
  }
}