import React from 'react';

/** Diagrams and marks, which must not be cropped to fill the tile. */
const CONTAINED_IMAGES = new Set([
  '/images/frameworks/math.png',
  '/images/frameworks/mjolnir.svg',
  '/images/logos/visgl-icon.svg',
  '/images/news/2019-05-urban-computing-foundation.webp',
  '/images/news/2021-07-foursquare-ucf.webp',
  '/images/news/meetup.png',
  '/images/news/opevis-openjs-keynote.jpeg',
  '/images/news/madrid-summit-2022.png'
]);

/** A 3:2 picture beside or above text that already names it, so it has no alt text. */
export default function Thumbnail({src}) {
  const image = <img className="thumbnail" src={src} alt="" loading="lazy" />;
  return CONTAINED_IMAGES.has(src) ? <span className="thumbnail-frame">{image}</span> : image;
}
