'use client';

import { useState } from 'react';

const projects = [
  { title: 'Ghonsi Proof', type: 'Product case study', text: 'A clear, accessible product experience built around trust and useful information.', href: '#' },
  { title: 'Course Data App', type: 'React and TypeScript', text: 'A focused learning interface for exploring course information quickly.', href: 'https://github.com/gunduorv29/Course-data-app' },
  { title: 'Porthole', type: 'Mobile experience', text: 'A mobile-first interface designed to make everyday actions feel simple.', href: 'https://github.com/gunduorv29/Porthole-mobile-app' }
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className={dark ? 'dark' : ''}>
      <header className="site-header">
        <a className="brand" href="#top">VG<span>.</span></a>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="theme-button" onClick={() => setDark(!dark)} aria-label="Toggle colour theme">{dark ? '☼' : '☾'}</button>
      </header>

      <section id="top" className="hero section-wrap">
        <p className="eyebrow">Frontend developer · Lagos, Nigeria</p>
        <h1>I build digital products that feel <em>clear.</em></h1>
        <p className="hero-copy">I work with JavaScript, TypeScript, React and Next.js to turn good ideas into fast, accessible experiences.</p>
        <div className="actions"><a className="button primary" href="#work">See my work</a><a className="button" href="#contact">Let&apos;s talk</a></div>
      </section>

      <section id="about" className="section-wrap split-section">
        <p className="eyebrow">01 / About</p>
        <div><h2>Thoughtful code. Useful design.</h2><p>I care about the details that make a product easier to understand and better to use. My work combines clean interfaces, solid frontend foundations and a curious approach to problem solving.</p></div>
      </section>

      <section id="work" className="section-wrap">
        <p className="eyebrow">02 / Selected work</p>
        <div className="project-grid">{projects.map((project) => <a className="project-card" href={project.href} key={project.title}><span>{project.type}</span><h3>{project.title} ↗</h3><p>{project.text}</p></a>)}</div>
      </section>

      <section id="skills" className="section-wrap skills"><p className="eyebrow">03 / Toolkit</p><div className="skill-list"><span>JavaScript</span><span>TypeScript</span><span>Next.js</span><span>React</span><span>HTML &amp; CSS</span><span>Accessibility</span></div></section>

      <section id="contact" className="contact section-wrap"><p className="eyebrow">04 / Contact</p><h2>Have an idea? Let&apos;s make it real.</h2><a className="email" href="mailto:victorgunduor@gmail.com">victorgunduor@gmail.com ↗</a></section>
      <footer className="section-wrap footer"><span>© {new Date().getFullYear()} Victor Gunduor</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
