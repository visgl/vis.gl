import React from 'react';

const CONTRIBUTORS = [
  {
    title: 'Lead contributors',
    logos: [
      {
        name: 'Unfolded',
        url: 'https://unfolded.ai',
        src: '/images/logos/unfolded-logo.png',
        width: 133,
        height: 32
      },
      {
        name: 'CARTO',
        url: 'https://carto.com',
        src: '/images/logos/CARTO-logo-positive.png',
        width: 102,
        height: 40
      },
      {
        name: 'Joby Aviation',
        url: 'https://www.jobyaviation.com',
        src: '/images/logos/joby.svg',
        width: 101,
        height: 28
      }
    ]
  },
  {
    title: 'Sponsors',
    logos: [
      {
        name: 'Foursquare',
        url: 'https://studio.foursquare.com',
        src: '/images/logos/foursquare.svg',
        width: 133,
        height: 16
      },
      {
        name: 'Esri',
        url: 'https://www.esri.com/',
        src: '/images/logos/esri-logo.png',
        width: 93,
        height: 32
      }
    ]
  },
  {
    title: 'Created by',
    logos: [
      {
        name: 'Uber',
        url: 'https://uber.com/',
        src: '/images/logos/uber-logo-black.jpg',
        width: 48,
        height: 48
      }
    ]
  }
];

const GOVERNANCE = [
  {
    name: 'OpenJS Foundation',
    url: 'https://openjsf.org/',
    src: '/images/logos/openjsf-color-textg.png',
    width: 152,
    height: 48
  },
  {
    name: 'Open Visualization Collaboration Space',
    url: 'https://www.openvisualization.org/',
    src: '/images/logos/openvis-logo.png',
    width: 158,
    height: 48
  }
];

function LogoRow({logos}) {
  return (
    <div className="logo-row">
      {logos.map(({name, url, src, width, height}) => (
        <a key={name} href={url}>
          <img src={src} alt={name} width={width} height={height} loading="lazy" />
        </a>
      ))}
    </div>
  );
}

/** Who builds, sponsors and governs vis.gl. */
export default function CommunitySection() {
  return (
    <>
      <section className="section split">
        <h2>Contributors</h2>
        <div>
          <p>
            vis.gl is built in the open. Contributions are welcome from individuals, companies, and
            research teams.
          </p>
          <div className="logo-groups">
            {CONTRIBUTORS.map(({title, logos}) => (
              <div key={title}>
                <p className="muted">{title}</p>
                <LogoRow logos={logos} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section split">
        <h2>Open governance</h2>
        <div>
          <p>
            vis.gl projects are developed in the open. Join planning meetings, contribute code, or
            help shape the technical roadmap.
          </p>
          <div className="logo-groups">
            <LogoRow logos={GOVERNANCE} />
          </div>
        </div>
      </section>
    </>
  );
}
