import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SiteService } from './service.js';
import { SiteRepository } from './repository.js';

describe('SiteService', () => {
  let service: SiteService;
  let mockRepo: SiteRepository;

  beforeEach(() => {
    mockRepo = {
      getTitle: vi.fn().mockReturnValue({ title: 'PolyShopping' }),
    } as unknown as SiteRepository;

    service = new SiteService(mockRepo);
  });

  describe('getTitle', () => {
    it('should return the title from the repository', () => {
      const result = service.getTitle();
      expect(result).toEqual({ title: 'PolyShopping' });
      expect(mockRepo.getTitle).toHaveBeenCalledOnce();
    });
  });
});
