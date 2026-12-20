import { useEffect } from "react";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Clients from './sections/Clients';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Chatbot from './components/chatbot/Chatbot';
import Lab from './sections/Lab';
import CaseStudy from './sections/CaseStudy';
import { studies } from './data/studies';
import './styles/showcase.css';

function App() {
  const slug = new URLSearchParams(window.location.search).get('case');
  const study = studies.find(item => item.slug === slug);
  useEffect(() => {
    // On a direct visit React mounts the anchor after the browser resolves the URL.
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) {
      anchor.scrollIntoView({ behavior: "instant" });
      document.fonts.ready.then(() => {
        if (location.hash === "#" + anchor.id) anchor.scrollIntoView({ behavior: "instant" });
      });
    }
  }, []);
  return (
    <>
      <Navbar casePage={Boolean(study)} />
      <main>
        {study ? <CaseStudy study={study} /> : (
          <>
            <Hero />
            <Experience />
            <Projects />
            <Lab />
            <Clients />
            <Skills />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}

export default App;
