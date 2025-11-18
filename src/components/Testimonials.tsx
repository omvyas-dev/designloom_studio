import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc',
    content: 'Working with this team transformed our online presence. Our organic traffic tripled in just 6 months, and our leads are higher quality than ever.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Marketing Director, GrowthCo',
    content: 'The ROI we\'ve seen from their SEO and PPC campaigns has been phenomenal. They truly understand digital marketing and know how to drive results.',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Founder, Local Boutique',
    content: 'As a small business owner, I was skeptical about SEO. But the results speak for themselves - we now dominate local search and our sales have doubled.',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            Testimonials
          </div>
          <h2 className="text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-600">
            We're proud to partner with amazing businesses and help them achieve their goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 relative">
              <CardContent className="pt-6">
                <Quote className="w-10 h-10 text-blue-600 opacity-20 absolute top-4 right-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6">{testimonial.content}</p>
                <div>
                  <div className="text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-500">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
