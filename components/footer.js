import React from 'react';
import Link from '@docusaurus/Link';

import links from '../content/links.yaml';

function LinkColumn({title, items, className}) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul className={className}>
        {items.map(({label, url}) => (
          <li key={url}>
            <a href={url}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer on-field">
      <div className="wrap">
        <div className="footer-columns">
          <div>
            <Link to="/" className="wordmark">
              <img src="/images/logos/visgl-icon-on-dark.svg" alt="" width={30} height={24} />
              vis.gl
            </Link>
          </div>
          <LinkColumn title="Frameworks" items={links.frameworks} className="two-up" />
          <LinkColumn title="Community" items={links.community} />
        </div>
        <div className="footer-legal">
          <p>
            Copyright <a href="https://openjsf.org">OpenJS Foundation</a> and vis.gl contributors.
            All rights reserved. The <a href="https://openjsf.org">OpenJS Foundation</a> has
            registered trademarks and uses trademarks. For a list of trademarks of the{' '}
            <a href="https://openjsf.org">OpenJS Foundation</a>, please see our{' '}
            <a href="https://trademark-policy.openjsf.org">Trademark Policy</a> and{' '}
            <a href="https://trademark-list.openjsf.org">Trademark List</a>. Trademarks and logos
            not indicated on the{' '}
            <a href="https://trademark-list.openjsf.org">list of OpenJS Foundation trademarks</a>{' '}
            are trademarks&trade; or registered&reg; trademarks of their respective holders. Use of
            them does not imply any affiliation with or endorsement by them.
          </p>
          <div className="logo-row">
            <a href="https://openjsf.org">
              <img
                src="/images/logos/openjsf-color-textw.svg"
                alt="OpenJS Foundation"
                width={127}
                height={40}
              />
            </a>
            <a href="https://www.netlify.com">
              <img
                src="/images/netlify-dark.svg"
                alt="Deploys by Netlify"
                width={114}
                height={40}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
