import React from 'react';
import Layout from '@theme/Layout';
import Header from '@site/src/components/Header';
import Hero from '@site/src/components/Hero';
import MySkills from '@site/src/components/my-skills';
import Projects from '@site/src/components/Projects';
import Contact from '@site/src/components/Contact';
import Footer from '@site/src/components/Footer';

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Portfolio"
      description="DevSecOps Engineer Portfolio"
      noFooter={true}>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main style={{ flex: 1 }}>
          <Hero />
          <MySkills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </Layout>
  );
}
