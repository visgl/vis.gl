import React from 'react';
import Thumbnail from './thumbnail';

/** One row of a picture list: a linked title with details under it. */
export default function Entry({title, url, image, meta, children}) {
  return (
    <li className="entry">
      <Thumbnail src={image} />
      <div>
        <h3>
          <a className="entry-link" href={url}>
            {title}
          </a>
        </h3>
        {children ? <p>{children}</p> : null}
        {meta ? <p className="muted">{meta}</p> : null}
      </div>
    </li>
  );
}
