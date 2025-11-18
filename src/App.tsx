import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Results } from './components/Results';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import ChatBot from './components/Chatbot';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Services />
      <About />
      <Results />
      <Testimonials />
      <Contact />
      <Footer />

      {/* Floating Chatbot */}
      <ChatBot />
    </div>
  );
}
