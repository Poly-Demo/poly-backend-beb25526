import { SiteTitle } from './types.js';
import { SiteRepository, siteRepository } from './repository.js';

export class SiteService {
  constructor(private repo: SiteRepository = siteRepository) {}

  getTitle(): SiteTitle {
    return this.repo.getTitle();
  }
}

export const siteService = new SiteService();
