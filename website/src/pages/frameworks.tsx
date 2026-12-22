import React from 'react';
import Layout from '@theme/Layout';
import Entry from '../../../components/entry';
import frameworksYaml from '../../../content/frameworks.yaml';

export default function FrameworksPage() {
  return (
    <Layout title="Frameworks" description="The catalog of vis.gl frameworks.">
      <main className="wrap page">
        {frameworksYaml.frameworkGroups.map(({title, description, entries}, index) => (
          <section key={title} className={index ? 'section' : undefined}>
            <div className="page-intro">
              {index ? <h2>{title}</h2> : <h1>{title}</h1>}
              <p>{description}</p>
            </div>
            <ul className="entries long-text">
              {entries.map(({name, url, image, description: details}) => (
                <Entry key={name} title={name} url={url} image={image}>
                  {details}
                </Entry>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
