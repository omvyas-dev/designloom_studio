import { ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const caseStudies = [
  {
    client: 'E-commerce Retailer',
    industry: 'Fashion & Apparel',
    result: '320% increase in organic traffic',
    timeframe: '6 months',
    metrics: [
      { label: 'Traffic Growth', value: '+320%' },
      { label: 'Revenue Increase', value: '+185%' },
      { label: 'Keyword Rankings', value: '150+ Top 10' }
    ]
  },
  {
    client: 'SaaS Company',
    industry: 'Software & Technology',
    result: '5x increase in qualified leads',
    timeframe: '8 months',
    metrics: [
      { label: 'Lead Generation', value: '+500%' },
      { label: 'Conversion Rate', value: '+240%' },
      { label: 'Cost per Lead', value: '-65%' }
    ]
  },
  {
    client: 'Local Services',
    industry: 'Home Services',
    result: 'Dominated local search rankings',
    timeframe: '4 months',
    metrics: [
      { label: 'Local Visibility', value: '+410%' },
      { label: 'Phone Calls', value: '+280%' },
      { label: 'Google Reviews', value: '4.9★ (200+)' }
    ]
  }
];

export function Results() {
  return (
    <section id="results" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            Success Stories
          </div>
          <h2 className="text-gray-900 mb-4">
            Real Results for Real Businesses
          </h2>
          <p className="text-gray-600">
            Don't just take our word for it. See how we've helped businesses like yours achieve remarkable growth through strategic SEO and digital marketing.
          </p>
        </div>

        <div className="mb-16">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1591696205602-2f950c417cb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aCUyMGNoYXJ0fGVufDF8fHx8MTc2MzQ2MDM4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Business Growth Analytics"
            className="rounded-2xl shadow-2xl w-full h-auto max-w-4xl mx-auto"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card key={index} className="border-2 hover:border-blue-600 transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full">
                    {study.industry}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-green-600" />
                </div>
                <CardTitle>{study.client}</CardTitle>
                <CardDescription>{study.result}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span className="text-gray-600">{metric.label}</span>
                      <span className="text-gray-900">{metric.value}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-gray-200">
                    <span className="text-gray-500">Timeline: {study.timeframe}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
