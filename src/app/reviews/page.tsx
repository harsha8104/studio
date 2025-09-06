
import { testimonials } from '@/lib/data';
import TestimonialCard from '@/components/testimonial-card';
import { Star } from 'lucide-react';

export default function ReviewsPage() {
  return (
    <div className="bg-secondary/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Star className="mx-auto h-12 w-12 text-primary" />
          <h1 className="text-4xl font-bold mt-4">What Our Customers Say</h1>
          <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
            Real stories from homeowners who trust Seva Setu for their service needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
}
