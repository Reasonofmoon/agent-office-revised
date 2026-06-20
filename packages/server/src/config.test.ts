import { getServerConfig } from './config';

describe('getServerConfig', () => {
    const originalEnv = process.env;

    beforeEach(() => {
        process.env = { ...originalEnv };
    });

    afterAll(() => {
        process.env = originalEnv;
    });

    it('uses local Ollama defaults when no environment is set', () => {
        delete process.env.OLLAMA_URL;
        delete process.env.OLLAMA_MODEL;

        expect(getServerConfig()).toMatchObject({
            ollamaUrl: 'http://localhost:11434',
            ollamaModel: 'llama3.2:latest',
        });
    });

    it('reads Ollama settings from environment variables', () => {
        process.env.OLLAMA_URL = 'http://ollama:11434';
        process.env.OLLAMA_MODEL = 'qwen2.5:7b';

        expect(getServerConfig()).toMatchObject({
            ollamaUrl: 'http://ollama:11434',
            ollamaModel: 'qwen2.5:7b',
        });
    });
});
