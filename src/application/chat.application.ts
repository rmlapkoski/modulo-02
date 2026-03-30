import type { IExternalService } from '../domain/interfaces/external-service.interface.ts';
import type { LLMResponse } from '../domain/types/llm-response.type.ts';

export class ChatApplication {
  private externalService: IExternalService;

  constructor(externalService: IExternalService) {
    this.externalService = externalService
  }

  async execute(message: string): Promise<LLMResponse> {
    return this.externalService.generate(message);
  }
}
