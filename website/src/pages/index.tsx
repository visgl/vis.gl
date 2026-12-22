import React from 'react';
import Layout from '@theme/Layout';
import Hero from '../../../components/hero';
import CommunitySection from '../../../components/community-section';
import ProjectCards from '../components/project-cards';

export default function IndexPage() {
  return (
    <Layout
      title="Open source geospatial visualization"
      description="Open source tools for geospatial visualization: composable frameworks for maps, graphics, and data."
    >
      <main>
        <Hero />
        <div className="wrap page">
          <h2 style={{maxWidth: '32em'}}>
            vis.gl is an open source suite of composable frameworks for geospatial visualization,
            with projects that work independently or together around{' '}
            <a href="https://deck.gl">deck.gl</a>.
          </h2>
          <ProjectCards />
          <CommunitySection />
        </div>
      </main>
    </Layout>
  );
}
