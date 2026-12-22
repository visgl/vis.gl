import React from 'react';
import Layout from '@theme/Layout';
import Blog from '../../../components/blog';

export default function BlogPage() {
  return (
    <Layout
      title="Blog"
      description="Releases, deep dives and showcases from the vis.gl frameworks."
    >
      <Blog />
    </Layout>
  );
}
