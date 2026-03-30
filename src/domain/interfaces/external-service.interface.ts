import type { LLMResponse } from '../types/llm-response.type.ts';

export interface IExternalService {
  generate(prompt: string): Promise<LLMResponse>;
}
