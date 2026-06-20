import { ToolExecutor } from './ToolExecutor';

describe('ToolExecutor', () => {
    it('executes simple JavaScript expressions', async () => {
        const executor = new ToolExecutor();

        const result = await executor.execute('code_execute', {
            language: 'javascript',
            code: 'return 2 + 3;',
        });

        expect(result).toEqual({ success: true, output: '5' });
    });

    it('does not expose Node process globals to executed code', async () => {
        const executor = new ToolExecutor();

        const result = await executor.execute('code_execute', {
            language: 'javascript',
            code: 'return typeof process;',
        });

        expect(result).toEqual({ success: true, output: '"undefined"' });
    });
});
