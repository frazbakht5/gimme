import { sanity } from './client';

export async function getHomepage() {
  return sanity.fetch(`
    *[_type == "homepage"][0]{
      heroTitle,
      heroSubtitle,
      heroImage
    }
  `);
}
