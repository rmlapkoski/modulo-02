import Fastify from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import { Routes } from './routes.ts';
import type { ModelConfig } from './config.ts';

export const createServer = async (configOverride?: ModelConfig) => {
  const app = Fastify();
  const routes = new Routes(configOverride);

  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'Fastify API',
        description: 'POC API documentation',
        version: '1.0.0'
      }
    }
  });

  await app.register(fastifySwaggerUi, {
    routePrefix: '/docs'
  });

  await routes.register(app);
  return app;
};
