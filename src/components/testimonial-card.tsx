import { type Testimonial } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import StarRating from './star-rating';
import { Quote } from 'lucide-react';

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full flex flex-col p-6 text-left">
      <CardContent className="p-0 flex-grow">
        <Quote className="w-8 h-8 text-primary/30 mb-4 transform -scale-x-100" />
        <p className="text-muted-foreground italic mb-6 flex-grow">"{testimonial.quote}"</p>
      </CardContent>
      <div className="flex items-center gap-4 mt-auto">
        <Avatar>
          <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} data-ai-hint="person avatar" />
          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h4 className="font-semibold">{testimonial.name}</h4>
          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
        </div>
        <div className="hidden sm:block">
            <StarRating rating={testimonial.rating} />
        </div>
      </div>
    </Card>
  );
}
