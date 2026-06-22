import { SiteTitle } from './types.js';

const DEFAULT_SITE_TITLE = 'PolyShopping';

export class SiteRepository {
  getTitle(): SiteTitle {
    return { title: process.env.SITE_TITLE ?? DEFAULT_SITE_TITLE };
  }
}

export const siteRepository = new SiteRepository();
