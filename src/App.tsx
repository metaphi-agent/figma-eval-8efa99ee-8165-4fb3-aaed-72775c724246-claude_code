import { Header } from './components/blocks/Header';
import { Hero } from './components/blocks/Hero';
import { Logos } from './components/blocks/Logos';
import { Services } from './components/blocks/Services';
import { CTA } from './components/blocks/CTA';
import { CaseStudies } from './components/blocks/CaseStudies';
import { Process } from './components/blocks/Process';
import { Team } from './components/blocks/Team';
import { Testimonials } from './components/blocks/Testimonials';
import { Contact } from './components/blocks/Contact';
import { Footer } from './components/blocks/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Logos />
        <Services />
        <CTA />
        <CaseStudies />
        <Process />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
