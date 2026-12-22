import React from 'react';
import Thumbnail from './thumbnail';

export default function Showcase({showcases}) {
  return (
    <main className="wrap page">
      <div className="page-intro">
        <h1>Showcases</h1>
        <p>Applications built with the vis.gl frameworks.</p>
      </div>
      <div className="card-grid" style={{'--columns': 2}}>
        {showcases.map(({name, description, image, url}) => (
          <a key={name} className="project-card" href={url}>
            <Thumbnail src={image} />
            <h3>{name}</h3>
            <p>{description}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
