import { Button } from './ui/button';
import { ArrowRight, Search, TrendingUp, Sparkles, BarChart, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>

      {/* Navigation */}
      <nav className="relative container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Search className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900">SEO Masters</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-gray-900 transition-colors">Services</a>
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
            <a href="#results" className="text-gray-600 hover:text-gray-900 transition-colors">Results</a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>

            {/* ⭐ Chatbot Link Now Works */}
            <span
              onClick={() => window.openChatbot()}
              className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
            >
              Chatbot
            </span>
          </div>

          <Button onClick={scrollToContact} className="bg-gradient-to-r from-blue-600 to-purple-600">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Content */}
      {/* (rest of your hero content stays unchanged) */}
    </section>
  );
}
