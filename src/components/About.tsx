import { CheckCircle2, Award, Users, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const features = [
  {
    icon: Award,
    title: 'Proven Expertise',
    description: 'Years of experience delivering results for businesses across industries'
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: 'Certified specialists in SEO, PPC, content, and analytics'
  },
  {
    icon: Zap,
    title: 'Data-Driven Approach',
    description: 'Every decision backed by analytics and performance metrics'
  }
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-3xl opacity-20"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYzMzk2MjI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Our Office"
              className="relative rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
          
          <div className="space-y-8">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
              Why Choose Us
            </div>
            <h2 className="text-gray-900">
              Your Partner in Digital Success
            </h2>
            <p className="text-gray-600">
              We're not just another digital marketing agency. We're your growth partner, committed to understanding your business goals and delivering measurable results that drive real impact.
            </p>
            
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">100% Transparent Reporting</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">No Long-term Contracts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Money-back Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
