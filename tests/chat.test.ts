import assert from 'node:assert';
import { createServer } from '../src/server.ts';
import { describe, it } from 'node:test';
import { config } from '../src/config.ts'
import type { LLMResponse } from '../src/domain/types/llm-response.type.ts';

describe('Chat Endpoint', () => {
  it('should return 200 on POST /chat', async () => {
    const app = await createServer();

    const response = await app.inject({
      method: 'POST',
      url: '/chat',
      payload: {
        message: 'Hello from native test!'
      }
    });

    assert.equal(response.statusCode, 200);
  });

  it('should return the cheaper model', async () => {
    const customConfig = {
      ...config,
      provider: {
        ...config.provider,
        sort: {
          ...config.provider.sort,
          by: 'price'
        }
      }
    }

    const app = await createServer(customConfig);

    const response = await app.inject({
      method: 'POST',
      url: '/chat',
      payload: {
        message: 'Hello'
      }
    });

    assert.equal(response.statusCode, 200);
    const body = response.json() as LLMResponse
    assert.equal(body.model, 'arcee-ai/trinity-large-preview:free')
  });

  it('should return the model throughput', async () => {
    const customConfig = {
      ...config,
      provider: {
        ...config.provider,
        sort: {
          ...config.provider.sort,
          by: 'throughput'
        }
      }
    }

    const app = await createServer(customConfig);

    const response = await app.inject({
      method: 'POST',
      url: '/chat',
      payload: {
        message: 'Hello'
      }
    });

    assert.equal(response.statusCode, 200);
    const body = response.json() as LLMResponse
    assert.equal(body.model, 'nvidia/nemotron-3-nano-30b-a3b:free')
  });
});
