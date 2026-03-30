import type { FastifyInstance } from 'fastify';
import { ChatController } from './controllers/chat.controller.ts';
import { ChatApplication } from './application/chat.application.ts';
import { ExternalService } from './infrastructure/services/external.service.ts';
import { config, type ModelConfig } from "./config.ts";

export class Routes {
  private chatController: ChatController;

  constructor(configOverride?: ModelConfig) {
    const externalService = new ExternalService(configOverride ?? config);
    const chatApplication = new ChatApplication(externalService);
    this.chatController = new ChatController(chatApplication);
  }

  public async register(fastify: FastifyInstance) {
    fastify.post('/chat', {
      schema: {
        description: 'Post a message to chat',
        body: {
          type: 'object',
          properties: {
            message: { type: 'string' }
          },
          required: ['message']
        },
        response: {
          200: {
            type: 'object',
            properties: {
              model: { type: 'string' },
              content: { type: 'string' },
            }
          }
        }
      }
    }, this.chatController.handlePost);
  }
}
