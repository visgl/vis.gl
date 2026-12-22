import React from 'react';
import Layout from '@theme/Layout';
import News from '../../../components/news';

export default function NewsPage() {
  return (
    <Layout title="News" description="Coverage, talks and meetups about the vis.gl frameworks.">
      <News />
    </Layout>
  );
}
