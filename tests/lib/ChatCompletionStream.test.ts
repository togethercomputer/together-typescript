import { ChatCompletionStream } from 'together-ai/lib/ChatCompletionStream';
import type { ChatCompletionChunk } from 'together-ai/resources/chat/completions';

function chunk(
  delta: ChatCompletionChunk.Choice.Delta,
  finish_reason: ChatCompletionChunk.Choice['finish_reason'] = null,
): ChatCompletionChunk {
  return {
    id: 'chunk',
    object: 'chat.completion.chunk',
    created: 0,
    model: 'Qwen/Qwen3.5-9B',
    choices: [{ index: 0, delta, finish_reason }],
  };
}

describe('ChatCompletionStream', () => {
  test('accumulates tool-call deltas that leave out id, type and function.name', async () => {
    // The tool-call deltas from the streaming example in
    // https://docs.together.ai/docs/inference/function-calling/single-call
    const chunks = [
      chunk({
        role: 'assistant',
        tool_calls: [
          {
            index: 0,
            id: 'call_fwbx4e156wigo9ayq7tszngh',
            type: 'function',
            function: { name: 'get_weather', arguments: '' },
          },
        ],
      }),
      chunk({
        role: 'assistant',
        tool_calls: [{ index: 0, function: { arguments: '{"location":"New York City, USA"}' } }],
      }),
      chunk({ role: 'assistant' }, 'tool_calls'),
    ];
    const body = chunks.map((c) => JSON.stringify(c) + '\n').join('');

    const stream = ChatCompletionStream.fromReadableStream(new Response(body).body!);
    const completion = await stream.finalChatCompletion();

    expect(completion.choices[0]?.message?.tool_calls).toEqual([
      {
        id: 'call_fwbx4e156wigo9ayq7tszngh',
        type: 'function',
        function: { name: 'get_weather', arguments: '{"location":"New York City, USA"}' },
      },
    ]);
  });
});
