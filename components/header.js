import React, {useEffect, useState} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';

import links from '../content/links.yaml';

export default function Header() {
  const {pathname} = useLocation();
  const currentPath = pathname.replace(/\/+$/, '') || '/';
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header className="site-header on-field">
      <Head>
        {/* Lets color fields run under a notch or side toolbar; `.wrap` keeps content clear of them. */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <div className="wrap">
        <Link to="/" className="wordmark">
          <img src="/images/logos/visgl-icon-on-dark.svg" alt="" width={30} height={24} />
          vis.gl
        </Link>
        <button
          type="button"
          className="site-nav-toggle"
          aria-expanded={isOpen}
          aria-controls="site-nav"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Main" className={isOpen ? 'site-nav open' : 'site-nav'}>
          {links.navigation.map(({label, route}) => (
            <Link key={route} to={route} aria-current={route === currentPath ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
