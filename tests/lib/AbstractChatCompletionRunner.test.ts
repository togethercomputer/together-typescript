import { ChatCompletionRunner } from 'together-ai/lib/ChatCompletionRunner';
import { AbstractChatCompletionRunner } from 'together-ai/lib/AbstractChatCompletionRunner';
import { TogetherError } from 'together-ai/error';
import type { ChatCompletion, Completions } from 'together-ai/resources/chat/completions';

class TestRunner extends AbstractChatCompletionRunner {
  run(executor: () => Promise<any>) {
    this._run(executor);
  }

  emitFinalThatThrows() {
    this._emitFinal = () => {
      throw new TypeError('emitFinal blew up');
    };
  }
}

function toolCallCompletion(name: string, args: string): ChatCompletion {
  return {
    id: 'chatcmpl-test',
    object: 'chat.completion',
    created: 0,
    model: 'test-model',
    prompt: [],
    choices: [
      {
        index: 0,
        finish_reason: 'tool_calls',
        message: {
          role: 'assistant',
          content: null,
          tool_calls: [
            {
              id: 'call_1',
              type: 'function',
              index: 0,
              function: { name, arguments: args },
            },
          ],
        },
      },
    ],
  };
}

describe('AbstractChatCompletionRunner error handling', () => {
  test('#handleError wraps plain Errors without throwing (no process crash)', async () => {
    const runner = new TestRunner();
    const seen: TogetherError[] = [];
    runner.on('error', (err) => seen.push(err));

    runner.run(async () => {
      throw new TypeError('tool exploded');
    });

    await expect(runner.done()).rejects.toBeInstanceOf(TogetherError);
    expect(seen).toHaveLength(1);
    expect(seen[0]).toBeInstanceOf(TogetherError);
    expect(seen[0]!.message).toBe('tool exploded');
    // @ts-expect-error cause is not typed on TogetherError
    expect(seen[0]!.cause).toBeInstanceOf(TypeError);
    expect(runner.errored).toBe(true);
    expect(runner.ended).toBe(true);
  });

  test('#handleError wraps non-Error throws', async () => {
    const runner = new TestRunner();
    const seen: TogetherError[] = [];
    runner.on('error', (err) => seen.push(err));

    runner.run(async () => {
      throw 'string failure';
    });

    await expect(runner.done()).rejects.toBeInstanceOf(TogetherError);
    expect(seen[0]!.message).toBe('string failure');
  });

  test('exceptions from _emitFinal go through #handleError so end promise settles', async () => {
    const runner = new TestRunner();
    runner.emitFinalThatThrows();
    const seen: TogetherError[] = [];
    runner.on('error', (err) => seen.push(err));

    runner.run(async () => {});

    await expect(runner.done()).rejects.toBeInstanceOf(TogetherError);
    expect(seen[0]!.message).toBe('emitFinal blew up');
    expect(runner.ended).toBe(true);
  });

  test('a throwing tool does not crash the process; error reaches caller handlers', async () => {
    const create = jest.fn().mockResolvedValue(toolCallCompletion('boom', '{}'));
    const completions = { create } as unknown as Completions;

    const runner = ChatCompletionRunner.runTools(completions, {
      model: 'test-model',
      messages: [{ role: 'user', content: 'hi' }],
      tools: [
        {
          type: 'function',
          function: {
            name: 'boom',
            description: 'throws',
            parameters: { type: 'object', properties: {} },
            function: () => {
              throw new Error('tool intentionally failed');
            },
          },
        },
      ],
    });

    const seen: TogetherError[] = [];
    runner.on('error', (err) => seen.push(err));

    await expect(runner.done()).rejects.toMatchObject({
      message: 'tool intentionally failed',
    });
    expect(seen).toHaveLength(1);
    expect(seen[0]).toBeInstanceOf(TogetherError);
    // @ts-expect-error cause is not typed on TogetherError
    expect(seen[0]!.cause).toBeInstanceOf(Error);
    expect(runner.errored).toBe(true);
    expect(runner.ended).toBe(true);
    expect(create).toHaveBeenCalled();
  });
});
