export interface ServerConfig {
    ollamaUrl: string;
    ollamaModel: string;
}

export function getServerConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
    return {
        ollamaUrl: env.OLLAMA_URL?.trim() || 'http://localhost:11434',
        ollamaModel: env.OLLAMA_MODEL?.trim() || 'llama3.2:latest',
    };
}
