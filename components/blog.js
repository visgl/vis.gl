import React from 'react';
import blogYaml from '../content/blog.yaml';
import Entry from './entry';

export default function Blog() {
  return (
    <main className="wrap page">
      <div className="page-intro">
        <h1>Blog</h1>
        <p>
          Release introductions, technical deep dives and application showcases. Guest posts are
          welcome. You can also browse the posts on <a href="https://medium.com/vis-gl">Medium</a>.
        </p>
      </div>
      <ul className="entries">
        {blogYaml.map(({date, title, blurb, url, image}) => (
          <Entry key={url} title={title} url={url} image={image} meta={date}>
            {blurb}
          </Entry>
        ))}
      </ul>
    </main>
  );
}
