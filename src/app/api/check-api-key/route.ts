import { NextRequest, NextResponse } from 'next/server';
import { PROVIDERS } from '@/lib/providers';
import { TokenResult, CheckOptions } from '@/types/api-key-checker';

// 检测 OpenAI Token
async function checkOpenAIToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUrl: `${baseUrl}/chat/completions`,
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: model,
          messages: [{ role: 'user', content: 'Hello' }],
          max_tokens: 1,
        }),
      }),
    });

    if (response.ok) {
      const data = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'openai',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'openai',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'openai',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 Anthropic Token
async function checkAnthropicToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUrl: `${baseUrl}/messages`,
        method: 'POST',
        headers: {
          'x-api-key': token,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: model,
          max_tokens: 1,
          messages: [{ role: 'user', content: 'Hello' }],
        }),
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'anthropic',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'anthropic',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'anthropic',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 Google Gemini Token
async function checkGeminiToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/v1beta/models/${model}:generateContent?key=${token}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'Hello' }] }],
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'gemini',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'gemini',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'gemini',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 X.AI Token
async function checkXaiToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'xai',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'xai',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'xai',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 OpenRouter Token
async function checkOpenRouterToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'openrouter',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'openrouter',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'openrouter',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 Groq Token
async function checkGroqToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'groq',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'groq',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'groq',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 GitHub Models Token
async function checkGitHubToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'github',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'github',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'github',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 SiliconFlow Token
async function checkSiliconFlowToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'siliconflow',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'siliconflow',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'siliconflow',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 DeepSeek Token
async function checkDeepSeekToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'deepseek',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'deepseek',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'deepseek',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 Moonshot Token
async function checkMoonshotToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'moonshot',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'moonshot',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'moonshot',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 Aliyun Token
async function checkAliyunToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'aliyun',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'aliyun',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'aliyun',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测 Zhipu Token
async function checkZhipuToken(token: string, baseUrl: string, model: string): Promise<TokenResult> {
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: 'user', content: 'Hello' }],
        max_tokens: 1,
      }),
    });

    if (response.ok) {
      return {
        key: token.substring(0, 8) + '...',
        status: 'valid',
        provider: 'zhipu',
        message: 'API Key 有效',
        originalOrder: 0
      };
    } else {
      const error = await response.json();
      return {
        key: token.substring(0, 8) + '...',
        status: 'invalid',
        provider: 'zhipu',
        error: error.error?.message || 'API Key 无效',
        originalOrder: 0
      };
    }
  } catch (error) {
    return {
      key: token.substring(0, 8) + '...',
      status: 'invalid',
      provider: 'zhipu',
      error: error instanceof Error ? error.message : '未知错误',
      originalOrder: 0
    };
  }
}

// 检测函数映射
const checkFunctions: Record<string, (token: string, baseUrl: string, model: string) => Promise<TokenResult>> = {
  checkOpenAIToken,
  checkAnthropicToken,
  checkGeminiToken,
  checkXaiToken,
  checkOpenRouterToken,
  checkGroqToken,
  checkGitHubToken,
  checkSiliconFlowToken,
  checkDeepSeekToken,
  checkMoonshotToken,
  checkAliyunToken,
  checkZhipuToken,
};

export async function POST(request: NextRequest) {
  try {
    const { tokens, provider, baseUrl, model, options }: {
      tokens: string[];
      provider: string;
      baseUrl: string;
      model: string;
      options: CheckOptions;
    } = await request.json();

    if (!tokens || !provider || !baseUrl || !model) {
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

    const checkFunction = checkFunctions[providerConfig.checkFunction];
    if (!checkFunction) {
      return NextResponse.json(
        { error: 'Provider 检测函数未实现' },
        { status: 400 }
      );
    }

    // 检测重复的 token
    const uniqueTokens = Array.from(new Set(tokens));
    const duplicates = tokens.filter((token, index) => tokens.indexOf(token) !== index);

    const results: TokenResult[] = [];
    const errors: string[] = [];

    // 并发检测
    const concurrency = options?.concurrency || 5;
    const chunks = [];
    for (let i = 0; i < uniqueTokens.length; i += concurrency) {
      chunks.push(uniqueTokens.slice(i, i + concurrency));
    }

    for (const chunk of chunks) {
      const promises = chunk.map(async (token, index) => {
        try {
          const result = await checkFunction(token, baseUrl, model);
          result.originalOrder = tokens.indexOf(token);
          return result;
        } catch (error) {
          return {
            key: token.substring(0, 8) + '...',
            status: 'invalid' as const,
            provider,
            error: error instanceof Error ? error.message : '未知错误',
            originalOrder: tokens.indexOf(token)
          };
        }
      });

      const chunkResults = await Promise.all(promises);
      results.push(...chunkResults);
    }

    // 处理重复的 token
    duplicates.forEach((token, index) => {
      const originalIndex = tokens.indexOf(token);
      results.push({
        key: token.substring(0, 8) + '...',
        status: 'duplicate',
        provider,
        message: '重复的 API Key',
        originalOrder: originalIndex
      });
    });

    // 根据 threshold 分类结果
    const threshold = options?.threshold || 1;
    const categorizedResults = {
      valid: [] as TokenResult[],
      lowBalance: [] as TokenResult[],
      zeroBalance: [] as TokenResult[],
      rateLimit: [] as TokenResult[],
      invalid: [] as TokenResult[],
      duplicate: [] as TokenResult[]
    };

    results.forEach(result => {
      if (result.status === 'valid') {
        if (result.balance !== undefined) {
          if (result.balance === 0) {
            categorizedResults.zeroBalance.push(result);
          } else if (result.balance < threshold) {
            categorizedResults.lowBalance.push(result);
          } else {
            categorizedResults.valid.push(result);
          }
        } else {
          categorizedResults.valid.push(result);
        }
      } else if (result.status === 'duplicate') {
        categorizedResults.duplicate.push(result);
      } else {
        categorizedResults[result.status].push(result);
      }
    });

    return NextResponse.json({
      results: categorizedResults,
      total: results.length,
      errors: errors.length > 0 ? errors : undefined
    });

  } catch (error) {
    console.error('API Key 检测错误:', error);
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    );
  }
}