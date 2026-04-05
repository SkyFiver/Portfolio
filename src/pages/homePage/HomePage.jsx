import Header from '../../components/header/Header';
import Hero from '../../components/hero/Hero';
import About from '../../components/about/About';
import Projects from '../../components/projects/Projects';
import Experience from '../../components/experience/Experience';
import Skills from '../../components/skills/Skills';
import Strengths from '../../components/strengths/Strengths';
import Contact from '../../components/contact/Contact';
import Footer from '../../components/footer/Footer';
import styles from './HomePage.module.scss';

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Strengths />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
