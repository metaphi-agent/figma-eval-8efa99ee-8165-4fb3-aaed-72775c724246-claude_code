import Navigation from './components/sections/Navigation';
import Hero from './components/sections/Hero';
import Logos from './components/sections/Logos';
import Services from './components/sections/Services';
import CTA from './components/sections/CTA';
import CaseStudies from './components/sections/CaseStudies';
import WorkingProcess from './components/sections/WorkingProcess';
import Team from './components/sections/Team';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Logos />
      <Services />
      <CTA />
      <CaseStudies />
      <WorkingProcess />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
