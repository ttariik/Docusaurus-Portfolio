import React from 'react';
import Layout from '@theme/Layout';
import Header from '@site/src/components/Header/Header';
import Hero from '@site/src/components/Hero/Hero';
import MySkills from '@site/src/components/MySkills/MySkills';
import Projects from '@site/src/components/Projects/Projects';
import Contact from '@site/src/components/Contact/Contact';

export default function Home(): JSX.Element {
  return (
    <Layout
      title="Portfolio"
      description="DevSecOps Engineer & Full Stack Developer Portfolio">
      <Header />
      <main>
        <Hero />
        <MySkills />
        <Projects />
        <Contact />
      </main>
    </Layout>
  );
}

