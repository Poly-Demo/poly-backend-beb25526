import { describe, it, expect, vi, beforeEach } from 'vitest';
import Fastify, { FastifyInstance } from 'fastify';
import { siteRoutes } from './routes.js';

vi.mock('./service.js', () => ({
  siteService: {
    getTitle: vi.fn().mockReturnValue({ title: 'PolyShopping' }),
  },
}));

describe('Site Routes', () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    app = Fastify();
    await app.register(siteRoutes);
    await app.ready();
  });

  describe('GET /api/site-title', () => {
    it('should return the site title as JSON', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/site-title',
      });

      expect(response.statusCode).toBe(200);
      expect(response.headers['content-type']).toContain('application/json');
      const body = JSON.parse(response.body);
      expect(body).toEqual({ title: 'PolyShopping' });
    });
  });
});
