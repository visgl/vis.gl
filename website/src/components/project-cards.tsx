import React from 'react';
import Link from '@docusaurus/Link';
import Thumbnail from '../../../components/thumbnail';

const coreFrameworks = [
  {
    name: 'deck.gl',
    href: 'https://deck.gl',
    image: '/images/frameworks/deck.png',
    description: 'High-performance visualization layers for large-scale geospatial data.'
  },
  {
    name: 'luma.gl',
    href: 'https://luma.gl',
    image: '/images/frameworks/luma.png',
    description: 'WebGL and WebGPU tools for data visualization and GPU computing.'
  },
  {
    name: 'loaders.gl',
    href: 'https://loaders.gl',
    image: '/images/frameworks/loaders.png',
    description: 'Loaders and workers for geospatial, 3D, tabular, and imagery data.'
  }
];

const moreFrameworks = [
  {
    name: 'math.gl',
    href: '/math.gl/',
    image: '/images/frameworks/math.png',
    description: '3D and geospatial math utilities.'
  },
  {
    name: 'react-map-gl',
    href: '/react-map-gl/',
    image: '/images/frameworks/react-map-gl.png',
    description: 'React components for Mapbox GL JS and MapLibre GL JS.'
  },
  {
    name: 'react-google-maps',
    href: '/react-google-maps/',
    image: '/images/frameworks/react-google-maps.jpeg',
    description: 'React components and hooks for the Google Maps JavaScript API.'
  },
  {
    name: 'deck.gl-community',
    href: '/deck.gl-community/',
    image: '/images/frameworks/deck.gl-community.png',
    description: 'Community layers and basemaps for deck.gl.'
  },
  {
    name: 'tangram.gl',
    href: '/tangram.gl/',
    image: '/images/frameworks/tangram.png',
    description: 'Tangram rendering and deck.gl basemap integration.'
  },
  {
    name: 'probe.gl',
    href: '/probe.gl/',
    image: '/images/frameworks/probe.png',
    description: 'Logging, instrumentation, benchmarking and test utilities.'
  },
  {
    name: 'mjolnir.js',
    href: '/mjolnir.js/',
    image: '/images/frameworks/mjolnir.svg',
    description: 'Gesture recognition for mouse, touch, keyboard and pointer events.'
  },
  {
    name: 'dev-tools',
    href: '/dev-tools/',
    image: '/images/logos/visgl-icon.svg',
    description: 'Shared tools for building, testing and publishing vis.gl projects.'
  }
];

function CardGrid({projects, columns, className = ''}) {
  return (
    <div className={`card-grid ${className}`} style={{'--columns': columns} as React.CSSProperties}>
      {projects.map(({name, href, image, description}) => (
        // Plain anchors: the project sites are separate builds, not routes of this app.
        <a key={name} className="project-card" href={href}>
          <Thumbnail src={image} />
          <div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

export default function ProjectCards() {
  return (
    <section className="section" aria-labelledby="frameworks-title">
      <div className="section-heading">
        <h2 id="frameworks-title">Frameworks</h2>
        <Link to="/frameworks" className="tap-target">
          See the full catalog
        </Link>
      </div>
      <CardGrid projects={coreFrameworks} columns={3} />
      <CardGrid projects={moreFrameworks} columns={4} className="compact" />
    </section>
  );
}
