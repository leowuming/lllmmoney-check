import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { targetUrl, method = 'GET', headers, body } = await request.json();

    if (!targetUrl) {
      return NextResponse.json(
        { error: 'Target URL is required' },
        { status: 400 }
      );
    }

    // 构建请求选项
    const fetchOptions: RequestInit = {
      method,
      headers: headers || {},
    };

    // 如果有请求体且不是 GET/HEAD 请求，添加请求体
    if (body && !['GET', 'HEAD'].includes(method.toUpperCase())) {
      fetchOptions.body = body;
    }

    // 发送请求到目标 URL
    const response = await fetch(targetUrl, fetchOptions);

    // 创建响应头
    const responseHeaders = new Headers();
    
    // 复制原始响应头（除了某些安全相关的头）
    response.headers.forEach((value, key) => {
      if (!['content-length', 'connection', 'keep-alive', 'proxy-authenticate', 
           'proxy-authorization', 'te', 'trailers', 'transfer-encoding', 'upgrade'].includes(key.toLowerCase())) {
        responseHeaders.set(key, value);
      }
    });

    // 添加 CORS 头
    responseHeaders.set('Access-Control-Allow-Origin', '*');
    responseHeaders.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    responseHeaders.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-api-key, anthropic-version, anthropic-dangerous-direct-browser-access');

    // 获取响应体
    const responseBody = await response.text();

    // 返回代理响应
    return new NextResponse(responseBody, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });

  } catch (error) {
    console.error('Proxy request error:', error);
    return NextResponse.json(
      { error: 'Proxy request failed' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-api-key, anthropic-version, anthropic-dangerous-direct-browser-access',
      'Access-Control-Max-Age': '86400',
    },
  });
}