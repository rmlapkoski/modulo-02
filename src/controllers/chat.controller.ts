import type { FastifyRequest, FastifyReply } from 'fastify';
import { ChatApplication } from '../application/chat.application.ts';

export class ChatController {
  private chatApplication: ChatApplication;

  constructor(chatApplication: ChatApplication) {
    this.chatApplication = chatApplication
  }

  handlePost = async (request: FastifyRequest, reply: FastifyReply) => {
    const { message } = request.body as { message: string };

    const result = await this.chatApplication.execute(message);

    return reply.status(200).send(result);
  };
}
