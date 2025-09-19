'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { PROVIDERS } from '@/lib/providers';
import { TokenResult, CheckResult, CheckOptions } from '@/types/api-key-checker';
import { CheckCircle, XCircle, AlertCircle, Copy, Download, Upload, Search, Filter } from 'lucide-react';

export default function ApiKeyChecker() {
  const [selectedProvider, setSelectedProvider] = useState('openai');
  const [apiKeys, setApiKeys] = useState('');
  const [baseUrl, setBaseUrl] = useState(PROVIDERS.openai.defaultBase);
  const [model, setModel] = useState(PROVIDERS.openai.defaultModel);
  const [threshold, setThreshold] = useState(1);
  const [concurrency, setConcurrency] = useState(5);
  const [isChecking, setIsChecking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<CheckResult>({
    valid: [],
    lowBalance: [],
    zeroBalance: [],
    rateLimit: [],
    invalid: [],
    duplicate: []
  });
  const [activeTab, setActiveTab] = useState('valid');
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [isFetchingModels, setIsFetchingModels] = useState(false);

  const handleProviderChange = (providerId: string) => {
    setSelectedProvider(providerId);
    const provider = PROVIDERS[providerId];
    setBaseUrl(provider.defaultBase);
    setModel(provider.defaultModel);
    setAvailableModels([]);
  };

  const fetchModels = async () => {
    if (!apiKeys.trim()) {
      alert('请先输入至少一个 API Key');
      return;
    }

    setIsFetchingModels(true);
    
    // Get the first API key for fetching models
    const firstKey = apiKeys.split(/[,\n;]/)[0].trim();
    
    try {
      const response = await fetch('/api/get-models', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: firstKey,
          provider: selectedProvider,
          baseUrl: baseUrl
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '获取模型列表失败');
      }

      const data = await response.json();
      if (data.error) {
        alert(data.error);
      } else {
        setAvailableModels(data.models);
        if (data.models.length > 0) {
          setModel(data.models[0]);
        }
      }
    } catch (error) {
      console.error('Error fetching models:', error);
      alert(`获取模型列表失败: ${error instanceof Error ? error.message : '未知错误'}`);
    } finally {
      setIsFetchingModels(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setApiKeys(content);
      };
      reader.readAsText(file);
    }
  };

  const startChecking = async () => {
    if (!apiKeys.trim()) {
      alert('请输入 API Keys');
      return;
    }

    setIsChecking(true);
    setProgress(0);
    
    // Parse API keys
    const keys = apiKeys
      .split(/[,\n;]/)
      .map(key => key.trim())
      .filter(key => key.length > 0);

    try {
      const response = await fetch('/api/check-api-key', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tokens: keys,
          provider: selectedProvider,
          baseUrl: baseUrl,
          model: model,
          options: {
            threshold: threshold,
            concurrency: concurrency
          }
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '检测失败');
      }

      const data = await response.json();
      setResults(data.results);
      
      // 如果有错误信息，显示给用户
      if (data.errors && data.errors.length > 0) {
        console.warn('检测过程中出现警告:', data.errors);
      }
      
    } catch (error) {
      console.error('Error checking API keys:', error);
      alert(`检测失败: ${error instanceof Error ? error.message : '请检查网络连接'}`);
    } finally {
      setIsChecking(false);
      setProgress(0);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // 使用更友好的提示
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 transition-all duration-300 transform translate-x-full';
      toast.innerHTML = `
        <div class="flex items-center space-x-2">
          <span class="text-lg">✓</span>
          <span class="font-medium">已复制到剪贴板</span>
        </div>
      `;
      document.body.appendChild(toast);
      
      // 动画显示
      setTimeout(() => {
        toast.style.transform = 'translateX(0)';
      }, 10);
      
      // 自动移除
      setTimeout(() => {
        toast.style.transform = 'translateX(full)';
        setTimeout(() => {
          document.body.removeChild(toast);
        }, 300);
      }, 2000);
    } catch (error) {
      console.error('复制失败:', error);
      // 错误提示
      const toast = document.createElement('div');
      toast.className = 'fixed top-4 right-4 bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 transition-all duration-300 transform translate-x-full';
      toast.innerHTML = `
        <div class="flex items-center space-x-2">
          <span class="text-lg">✕</span>
          <span class="font-medium">复制失败，请手动复制</span>
        </div>
      `;
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.transform = 'translateX(0)';
      }, 10);
      
      setTimeout(() => {
        toast.style.transform = 'translateX(full)';
        setTimeout(() => {
          document.body.removeChild(toast);
        }, 300);
      }, 2000);
    }
  };

  const exportResults = () => {
    const allResults = [
      ...results.valid.map(r => ({ ...r, category: 'valid' })),
      ...results.lowBalance.map(r => ({ ...r, category: 'lowBalance' })),
      ...results.zeroBalance.map(r => ({ ...r, category: 'zeroBalance' })),
      ...results.rateLimit.map(r => ({ ...r, category: 'rateLimit' })),
      ...results.invalid.map(r => ({ ...r, category: 'invalid' })),
      ...results.duplicate.map(r => ({ ...r, category: 'duplicate' }))
    ];

    const csv = [
      ['Key', 'Status', 'Provider', 'Balance', 'Message'],
      ...allResults.map(r => [
        r.key,
        r.status,
        r.provider,
        r.balance?.toString() || '',
        r.message || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'api-key-check-results.csv';
    a.click();
    URL.revokeObjectURL(url);
    
    // 显示成功提示
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 transition-all duration-300 transform translate-x-full';
    toast.innerHTML = `
      <div class="flex items-center space-x-2">
        <span class="text-lg">📊</span>
        <span class="font-medium">结果已导出</span>
      </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
      toast.style.transform = 'translateX(full)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 2000);
  };

  const clearResults = () => {
    setResults({
      valid: [],
      lowBalance: [],
      zeroBalance: [],
      rateLimit: [],
      invalid: [],
      duplicate: []
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'lowBalance':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'zeroBalance':
        return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'rateLimit':
        return <AlertCircle className="h-4 w-4 text-blue-500" />;
      case 'invalid':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'duplicate':
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
      default:
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid':
        return 'status-valid';
      case 'lowBalance':
        return 'status-low-balance';
      case 'zeroBalance':
        return 'status-zero-balance';
      case 'rateLimit':
        return 'status-rate-limit';
      case 'invalid':
        return 'status-invalid';
      case 'duplicate':
        return 'status-duplicate';
      default:
        return 'status-invalid';
    }
  };

  const renderResults = (category: keyof CheckResult) => {
    const categoryResults = results[category];
    if (categoryResults.length === 0) {
      return (
        <div className="text-center py-12 text-muted-foreground">
          <div className="text-6xl mb-4 opacity-50">📭</div>
          <p className="text-lg font-medium">暂无结果</p>
          <p className="text-sm mt-1">检测结果将显示在这里</p>
        </div>
      );
    }

    return (
      <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2">
        {categoryResults.map((result, index) => (
          <div key={index} className="result-card p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <div className="flex-shrink-0">
                  {getStatusIcon(result.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{result.key}</p>
                  {result.balance !== undefined && (
                    <p className="text-xs text-muted-foreground mt-1">
                      余额: <span className="font-semibold">${result.balance.toFixed(2)}</span>
                    </p>
                  )}
                  {result.message && (
                    <p className="text-xs text-muted-foreground mt-1 truncate">
                      {result.message}
                    </p>
                  )}
                  {result.error && (
                    <p className="text-xs text-red-600 mt-1 truncate">
                      错误: {result.error}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2 flex-shrink-0">
                <Badge className={`text-xs font-semibold border-0 ${getStatusColor(result.status)}`}>
                  {result.status}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(result.key)}
                  className="h-8 w-8 p-0 hover:bg-primary/10 transition-colors"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="gradient-bg min-h-screen">
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 pt-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl mb-6 animate-float">
            <span className="text-3xl">🔑</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            API Key 检测工具
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            批量检测各种 AI API 提供商的 Key 是否有效，支持余额查询、模型列表获取
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧配置区域 - 紧凑 */}
          <div className="lg:col-span-1 space-y-4">
            {/* Provider 选择 - 紧凑 */}
            <Card className="gradient-card shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">🏢</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold">API 提供商</CardTitle>
                    <CardDescription className="text-sm">选择要检测的 API 提供商</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Select value={selectedProvider} onValueChange={handleProviderChange}>
                  <SelectTrigger className="h-10 text-sm border-2 border-border/50 focus:border-primary/50 transition-colors">
                    <SelectValue placeholder="选择 API 提供商" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(PROVIDERS).map(([key, provider]) => (
                      <SelectItem key={key} value={key} className="py-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">{provider.icon}</span>
                          <span className="font-medium text-sm">{provider.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Provider 配置 - 紧凑 */}
            <Card className="gradient-card shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">⚙️</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold">配置参数</CardTitle>
                    <CardDescription className="text-sm">配置 API 提供商的参数</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                <div>
                  <Label htmlFor="baseUrl" className="text-sm font-medium mb-2 block">Base URL</Label>
                  <Input
                    id="baseUrl"
                    value={baseUrl}
                    onChange={(e) => setBaseUrl(e.target.value)}
                    placeholder="API 基础 URL"
                    className="h-10 text-sm border-2 border-border/50 focus:border-primary/50 transition-colors"
                  />
                </div>
                <div>
                  <Label htmlFor="model" className="text-sm font-medium mb-2 block">模型</Label>
                  <div className="flex space-x-2">
                    {availableModels.length > 0 ? (
                      <Select value={model} onValueChange={setModel}>
                        <SelectTrigger className="h-10 text-sm border-2 border-border/50 focus:border-primary/50 transition-colors flex-1">
                          <SelectValue placeholder="选择模型" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableModels.map((modelName) => (
                            <SelectItem key={modelName} value={modelName} className="py-2">
                              {modelName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        id="model"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        placeholder="输入模型名称"
                        className="h-10 text-sm border-2 border-border/50 focus:border-primary/50 transition-colors flex-1"
                      />
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={fetchModels}
                      disabled={isFetchingModels || !apiKeys.trim()}
                      className="h-10 px-4 border-2 border-border/50 hover:border-primary/50 transition-colors"
                    >
                      {isFetchingModels ? (
                        <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />
                      ) : (
                        <span className="text-sm">📋</span>
                      )}
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="threshold" className="text-sm font-medium mb-2 block">最低余额</Label>
                    <Input
                      id="threshold"
                      type="number"
                      value={threshold}
                      onChange={(e) => setThreshold(Number(e.target.value))}
                      min="0"
                      step="0.1"
                      className="h-10 text-sm border-2 border-border/50 focus:border-primary/50 transition-colors"
                    />
                  </div>
                  <div>
                    <Label htmlFor="concurrency" className="text-sm font-medium mb-2 block">并发数</Label>
                    <Input
                      id="concurrency"
                      type="number"
                      value={concurrency}
                      onChange={(e) => setConcurrency(Number(e.target.value))}
                      min="1"
                      max="10"
                      className="h-10 text-sm border-2 border-border/50 focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧结果和统计区域 - 更大 */}
          <div className="lg:col-span-3 space-y-6">
            {/* 顶部操作区域：API Keys 输入和按钮 */}
            <Card className="gradient-card shadow-lg border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg">🔑</span>
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold">API Keys</CardTitle>
                    <CardDescription className="text-base">输入要检测的 API Keys，支持逗号、分号或换行分隔</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                <Textarea
                  value={apiKeys}
                  onChange={(e) => setApiKeys(e.target.value)}
                  placeholder="输入 API Keys，多个 KEY 以英文逗号、分号或换行分隔&#10;例如: sk-1234567890abcdef, sk-0987654321fedcba"
                  rows={6}
                  className="text-base border-2 border-border/50 focus:border-primary/50 transition-colors resize-none"
                />
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <input
                      type="file"
                      accept=".txt"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <Button asChild variant="outline" size="lg" className="h-12 px-6 border-2 border-border/50 hover:border-primary/50 transition-colors">
                      <label htmlFor="file-upload" className="cursor-pointer flex items-center space-x-2">
                        <span className="text-lg">📁</span>
                        <span>导入文件</span>
                      </label>
                    </Button>
                  </div>
                  <Button 
                    onClick={startChecking} 
                    disabled={isChecking}
                    className="h-12 px-8 gradient-primary text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 min-w-[140px]"
                  >
                    {isChecking ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                        <span>检测中...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">🚀</span>
                        <span>开始检测</span>
                      </div>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 进度条 */}
            {isChecking && (
              <Card className="gradient-card shadow-lg border-0 animate-pulse-slow">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-medium">检测进度</span>
                      <span className="text-base font-semibold text-primary">{Math.round(progress)}%</span>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20"></div>
                      <Progress value={progress} className="h-3 bg-muted/50" />
                    </div>
                    <p className="text-sm text-muted-foreground text-center">
                      正在检测 {apiKeys.split(/[,;\n]/).filter(k => k.trim()).length} 个 API Key...
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* 主要内容区域：结果和统计 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 检测结果详情 - 占据2/3空间 */}
              <div className="lg:col-span-2">
                <Card className="gradient-card shadow-lg border-0 h-full">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                        <span className="text-white text-lg">📊</span>
                      </div>
                      <div>
                        <CardTitle className="text-xl font-semibold">检测结果详情</CardTitle>
                        <CardDescription className="text-base">查看各类别检测结果的详细信息</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Tabs value={activeTab} onValueChange={setActiveTab}>
                      <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 h-auto p-1 bg-muted/50 rounded-xl">
                        <TabsTrigger 
                          value="valid" 
                          className="flex flex-col items-center space-y-1 py-2 px-1 data-[state=active]:bg-gradient-to-br data-[state=active]:from-green-400 data-[state=active]:to-green-600 data-[state=active]:text-white rounded-lg transition-all duration-300 text-xs"
                        >
                          <span className="font-medium">有效</span>
                          <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs font-semibold">
                            {results.valid.length}
                          </Badge>
                        </TabsTrigger>
                        <TabsTrigger 
                          value="lowBalance" 
                          className="flex flex-col items-center space-y-1 py-2 px-1 data-[state=active]:bg-gradient-to-br data-[state=active]:from-yellow-400 data-[state=active]:to-orange-600 data-[state=active]:text-white rounded-lg transition-all duration-300 text-xs"
                        >
                          <span className="font-medium">低额</span>
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs font-semibold">
                            {results.lowBalance.length}
                          </Badge>
                        </TabsTrigger>
                        <TabsTrigger 
                          value="zeroBalance" 
                          className="flex flex-col items-center space-y-1 py-2 px-1 data-[state=active]:bg-gradient-to-br data-[state=active]:from-orange-400 data-[state=active]:to-red-600 data-[state=active]:text-white rounded-lg transition-all duration-300 text-xs"
                        >
                          <span className="font-medium">零额</span>
                          <Badge variant="secondary" className="bg-orange-100 text-orange-800 text-xs font-semibold">
                            {results.zeroBalance.length}
                          </Badge>
                        </TabsTrigger>
                        <TabsTrigger 
                          value="rateLimit" 
                          className="flex flex-col items-center space-y-1 py-2 px-1 data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-400 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all duration-300 text-xs"
                        >
                          <span className="font-medium">限流</span>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs font-semibold">
                            {results.rateLimit.length}
                          </Badge>
                        </TabsTrigger>
                        <TabsTrigger 
                          value="invalid" 
                          className="flex flex-col items-center space-y-1 py-2 px-1 data-[state=active]:bg-gradient-to-br data-[state=active]:from-red-400 data-[state=active]:to-pink-600 data-[state=active]:text-white rounded-lg transition-all duration-300 text-xs"
                        >
                          <span className="font-medium">无效</span>
                          <Badge variant="secondary" className="bg-red-100 text-red-800 text-xs font-semibold">
                            {results.invalid.length}
                          </Badge>
                        </TabsTrigger>
                        <TabsTrigger 
                          value="duplicate" 
                          className="flex flex-col items-center space-y-1 py-2 px-1 data-[state=active]:bg-gradient-to-br data-[state=active]:from-gray-400 data-[state=active]:to-gray-600 data-[state=active]:text-white rounded-lg transition-all duration-300 text-xs"
                        >
                          <span className="font-medium">重复</span>
                          <Badge variant="secondary" className="bg-gray-100 text-gray-800 text-xs font-semibold">
                            {results.duplicate.length}
                          </Badge>
                        </TabsTrigger>
                      </TabsList>
                      
                      <div className="mt-4">
                        <TabsContent value="valid" className="mt-0">
                          {renderResults('valid')}
                        </TabsContent>
                        <TabsContent value="lowBalance" className="mt-0">
                          {renderResults('lowBalance')}
                        </TabsContent>
                        <TabsContent value="zeroBalance" className="mt-0">
                          {renderResults('zeroBalance')}
                        </TabsContent>
                        <TabsContent value="rateLimit" className="mt-0">
                          {renderResults('rateLimit')}
                        </TabsContent>
                        <TabsContent value="invalid" className="mt-0">
                          {renderResults('invalid')}
                        </TabsContent>
                        <TabsContent value="duplicate" className="mt-0">
                          {renderResults('duplicate')}
                        </TabsContent>
                      </div>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>

              {/* 统计信息面板 - 占据1/3空间 */}
              <div className="lg:col-span-1 space-y-4">
                {/* 统计信息 */}
                <Card className="gradient-card shadow-lg border-0">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">📈</span>
                      </div>
                      <div>
                        <CardTitle className="text-lg font-semibold">统计信息</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center py-3 px-4 bg-muted/30 rounded-lg">
                        <span className="font-medium text-sm">总计:</span>
                        <span className="font-bold text-lg">{Object.values(results).flat().length}</span>
                      </div>
                      <Separator className="my-3" />
                      <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 px-3 bg-green-50 rounded-lg">
                          <span className="text-green-600 font-medium text-sm">有效:</span>
                          <span className="font-semibold text-green-600 text-sm">{results.valid.length}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 bg-yellow-50 rounded-lg">
                          <span className="text-yellow-600 font-medium text-sm">低余额:</span>
                          <span className="font-semibold text-yellow-600 text-sm">{results.lowBalance.length}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 bg-orange-50 rounded-lg">
                          <span className="text-orange-600 font-medium text-sm">零余额:</span>
                          <span className="font-semibold text-orange-600 text-sm">{results.zeroBalance.length}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 bg-blue-50 rounded-lg">
                          <span className="text-blue-600 font-medium text-sm">限流:</span>
                          <span className="font-semibold text-blue-600 text-sm">{results.rateLimit.length}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 bg-red-50 rounded-lg">
                          <span className="text-red-600 font-medium text-sm">无效:</span>
                          <span className="font-semibold text-red-600 text-sm">{results.invalid.length}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600 font-medium text-sm">重复:</span>
                          <span className="font-semibold text-gray-600 text-sm">{results.duplicate.length}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-6">
                      <Button className="flex-1 h-10 gradient-primary text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm" onClick={exportResults}>
                        <Download className="h-4 w-4 mr-1" />
                        导出结果
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1 h-10 border-2 border-border/50 hover:border-primary/50 transition-colors text-sm" 
                        onClick={clearResults}
                        disabled={Object.values(results).flat().length === 0}
                      >
                        <span className="text-sm mr-1">🗑️</span>
                        清空结果
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* 快速操作 */}
                <Card className="gradient-card shadow-lg border-0">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">⚡</span>
                      </div>
                      <div>
                        <CardTitle className="text-lg font-semibold">快速操作</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full h-10 justify-start border-2 border-border/50 hover:border-primary/50 transition-colors text-sm"
                      onClick={() => {
                        const validKeys = results.valid.map(r => r.key).join('\n');
                        if (validKeys) {
                          copyToClipboard(validKeys);
                        }
                      }}
                      disabled={results.valid.length === 0}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      复制有效 Keys
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full h-10 justify-start border-2 border-border/50 hover:border-primary/50 transition-colors text-sm"
                      onClick={() => {
                        const allKeys = [
                          ...results.valid,
                          ...results.lowBalance,
                          ...results.zeroBalance,
                          ...results.rateLimit
                        ].map(r => r.key).join('\n');
                        if (allKeys) {
                          copyToClipboard(allKeys);
                        }
                      }}
                      disabled={[...results.valid, ...results.lowBalance, ...results.zeroBalance, ...results.rateLimit].length === 0}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      复制所有可用 Keys
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}