import { createImageUrlBuilder } from '@sanity/image-url';
import { sanity } from './client';

const builder = createImageUrlBuilder(sanity);

export function urlFor(source: any) {
  return builder.image(source);
}
