export type Provider = 'OpenAI' | 'Google' | 'Anthropic' | 'Meta' | 'DeepSeek' | 'Mistral' | 'xAI';

export interface AIModel {
    id: string;
    name: string;
    provider: Provider;
    qualityScore: number; // e.g., MMLU or a blended score (0-100)
    contextWindow: number; // in tokens
    inputPrice: number; // USD per 1M tokens
    outputPrice: number; // USD per 1M tokens
    speedTps: number; // Tokens per second (Output Speed)
    latencyTtft: number; // Latency (Time to First Token) in seconds
    isReasoning?: boolean; // Highlight reasoning models
    isOpenSource?: boolean;
}

export const modelsData: AIModel[] = [
    // OpenAI
    {
        id: 'gpt-4o',
        name: 'GPT-4o',
        provider: 'OpenAI',
        qualityScore: 88.7,
        contextWindow: 128000,
        inputPrice: 5.0,
        outputPrice: 15.0,
        speedTps: 105,
        latencyTtft: 0.35,
    },
    {
        id: 'gpt-4o-mini',
        name: 'GPT-4o mini',
        provider: 'OpenAI',
        qualityScore: 82.0,
        contextWindow: 128000,
        inputPrice: 0.15,
        outputPrice: 0.60,
        speedTps: 150,
        latencyTtft: 0.25,
    },
    {
        id: 'o1',
        name: 'o1',
        provider: 'OpenAI',
        qualityScore: 92.3,
        contextWindow: 128000,
        inputPrice: 15.0,
        outputPrice: 60.0,
        speedTps: 45,
        latencyTtft: 1.2,
        isReasoning: true,
    },
    {
        id: 'o3-mini',
        name: 'o3-mini',
        provider: 'OpenAI',
        qualityScore: 89.1,
        contextWindow: 200000,
        inputPrice: 1.10,
        outputPrice: 4.40,
        speedTps: 70,
        latencyTtft: 0.8,
        isReasoning: true,
    },

    // Anthropic
    {
        id: 'claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        provider: 'Anthropic',
        qualityScore: 88.3,
        contextWindow: 200000,
        inputPrice: 3.0,
        outputPrice: 15.0,
        speedTps: 85,
        latencyTtft: 0.42,
    },
    {
        id: 'claude-3-5-haiku',
        name: 'Claude 3.5 Haiku',
        provider: 'Anthropic',
        qualityScore: 81.5,
        contextWindow: 200000,
        inputPrice: 0.8,
        outputPrice: 4.0,
        speedTps: 130,
        latencyTtft: 0.30,
    },
    {
        id: 'claude-3-opus',
        name: 'Claude 3 Opus',
        provider: 'Anthropic',
        qualityScore: 86.8,
        contextWindow: 200000,
        inputPrice: 15.0,
        outputPrice: 75.0,
        speedTps: 40,
        latencyTtft: 0.85,
    },

    // Google
    {
        id: 'gemini-1-5-pro',
        name: 'Gemini 1.5 Pro',
        provider: 'Google',
        qualityScore: 85.9,
        contextWindow: 2000000,
        inputPrice: 3.5,
        outputPrice: 10.5,
        speedTps: 90,
        latencyTtft: 0.55,
    },
    {
        id: 'gemini-1-5-flash',
        name: 'Gemini 1.5 Flash',
        provider: 'Google',
        qualityScore: 78.9,
        contextWindow: 1000000,
        inputPrice: 0.075,
        outputPrice: 0.3,
        speedTps: 160,
        latencyTtft: 0.35,
    },
    {
        id: 'gemini-2-0-flash',
        name: 'Gemini 2.0 Flash',
        provider: 'Google',
        qualityScore: 84.1,
        contextWindow: 1000000,
        inputPrice: 0.1,
        outputPrice: 0.4,
        speedTps: 175,
        latencyTtft: 0.28,
    },

    // DeepSeek
    {
        id: 'deepseek-v3',
        name: 'DeepSeek-V3',
        provider: 'DeepSeek',
        qualityScore: 88.5,
        contextWindow: 64000,
        inputPrice: 0.27,
        outputPrice: 1.10,
        speedTps: 110,
        latencyTtft: 0.4,
        isOpenSource: true,
    },
    {
        id: 'deepseek-r1',
        name: 'DeepSeek-R1',
        provider: 'DeepSeek',
        qualityScore: 91.8,
        contextWindow: 64000,
        inputPrice: 0.55,
        outputPrice: 2.19,
        speedTps: 65,
        latencyTtft: 0.9,
        isReasoning: true,
        isOpenSource: true,
    },

    // Meta
    {
        id: 'llama-3-1-405b',
        name: 'Llama 3.1 405B',
        provider: 'Meta',
        qualityScore: 88.6,
        contextWindow: 128000,
        inputPrice: 2.7,
        outputPrice: 2.7,
        speedTps: 55,
        latencyTtft: 0.6,
        isOpenSource: true,
    },
    {
        id: 'llama-3-3-70b',
        name: 'Llama 3.3 70B',
        provider: 'Meta',
        qualityScore: 86.2,
        contextWindow: 128000,
        inputPrice: 0.7,
        outputPrice: 0.7,
        speedTps: 80,
        latencyTtft: 0.45,
        isOpenSource: true,
    },
    {
        id: 'llama-3-1-8b',
        name: 'Llama 3.1 8B',
        provider: 'Meta',
        qualityScore: 73.0,
        contextWindow: 128000,
        inputPrice: 0.1,
        outputPrice: 0.1,
        speedTps: 200,
        latencyTtft: 0.2,
        isOpenSource: true,
    },

    // Mistral
    {
        id: 'mistral-large-2',
        name: 'Mistral Large 2',
        provider: 'Mistral',
        qualityScore: 84.0,
        contextWindow: 128000,
        inputPrice: 2.0,
        outputPrice: 6.0,
        speedTps: 75,
        latencyTtft: 0.5,
    },

    // xAI
    {
        id: 'grok-2',
        name: 'Grok 2',
        provider: 'xAI',
        qualityScore: 87.5,
        contextWindow: 128000,
        inputPrice: 2.0,
        outputPrice: 10.0,
        speedTps: 85,
        latencyTtft: 0.45,
    }
];

export const getProviderColor = (provider: Provider): string => {
    switch (provider) {
        case 'OpenAI': return 'var(--color-openai)';
        case 'Google': return 'var(--color-google)';
        case 'Anthropic': return 'var(--color-anthropic)';
        case 'DeepSeek': return 'var(--color-deepseek)';
        case 'Meta': return 'var(--color-meta)';
        case 'Mistral': return '#fbc02d'; // Yellow-ish
        case 'xAI': return '#ffffff'; // White/Black depending on theme
        default: return 'var(--text-secondary)';
    }
};
