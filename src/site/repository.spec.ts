import { describe, it, expect, afterEach } from 'vitest';
import { SiteRepository, siteRepository } from './repository.js';

describe('SiteRepository', () => {
  afterEach(() => {
    delete process.env.SITE_TITLE;
  });

  describe('getTitle', () => {
    it('should return the default title', () => {
      expect(siteRepository.getTitle()).toEqual({ title: 'PolyShopping' });
    });

    it('should honor the SITE_TITLE env override', () => {
      process.env.SITE_TITLE = 'CustomShop';
      const repo = new SiteRepository();
      expect(repo.getTitle()).toEqual({ title: 'CustomShop' });
    });
  });

  describe('instance creation', () => {
    it('should create new repository instance', () => {
      const repo = new SiteRepository();
      expect(repo.getTitle().title).toBe('PolyShopping');
    });
  });
});
