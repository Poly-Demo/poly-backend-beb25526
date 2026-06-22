import { FastifyInstance, RouteShorthandOptions } from 'fastify';
import { siteService } from './service.js';

export async function siteRoutes(fastify: FastifyInstance) {
  const getSiteTitleOpts: RouteShorthandOptions = {
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            title: { type: 'string' },
          },
        },
      },
    },
  };

  fastify.get('/api/site-title', getSiteTitleOpts, async () => {
    return siteService.getTitle();
  });
}
