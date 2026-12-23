import React from 'react';
import newsYaml from '../content/news.yaml';
import Entry from './entry';

const newsItems = [...newsYaml].sort((a, b) => new Date(b.date) - new Date(a.date));

export default function News() {
  return (
    <main className="wrap page">
      <div className="page-intro">
        <h1>News and events</h1>
        <p>Announcements, summits, talks and press about the vis.gl frameworks.</p>
      </div>
      <ul className="entries">
        {newsItems.map(({publication, date, title, url, image}) => (
          <Entry key={url} title={title} url={url} image={image} meta={`${publication}, ${date}`} />
        ))}
      </ul>
    </main>
  );
}
