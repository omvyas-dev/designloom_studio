import { Search, Target, PenTool, BarChart3, Globe, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const services = [
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Comprehensive on-page and off-page SEO strategies to boost your search engine rankings and organic visibility.',
    features: ['Keyword Research', 'Technical SEO', 'Link Building']
  },
  {
    icon: Target,
    title: 'PPC Advertising',
    description: 'Data-driven paid advertising campaigns across Google Ads, Facebook, and other platforms to maximize ROI.',
    features: ['Campaign Management', 'A/B Testing', 'Conversion Tracking']
  },
  {
    icon: PenTool,
    title: 'Content Marketing',
    description: 'Engaging, SEO-optimized content that attracts your target audience and establishes your brand authority.',
    features: ['Blog Writing', 'Copywriting', 'Content Strategy']
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Detailed insights and transparent reporting to track your campaign performance and measure success.',
    features: ['Google Analytics', 'Custom Reports', 'KPI Tracking']
  },
  {
    icon: Globe,
    title: 'Social Media Marketing',
    description: 'Build and engage your community across all major social platforms with strategic content and campaigns.',
    features: ['Social Strategy', 'Community Management', 'Paid Social']
  },
  {
    icon: TrendingUp,
    title: 'Conversion Optimization',
    description: 'Improve your website\'s conversion rate with data-backed UX improvements and testing strategies.',
    features: ['CRO Audits', 'Landing Pages', 'User Testing']
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            Our Services
          </div>
          <h2 className="text-gray-900 mb-4">
            Comprehensive Digital Marketing Solutions
          </h2>
          <p className="text-gray-600">
            From SEO to PPC, content marketing to analytics, we offer a full suite of services to help your business thrive online.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-blue-600 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}