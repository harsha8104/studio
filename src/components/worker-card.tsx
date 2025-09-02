import Link from 'next/link';
import Image from 'next/image';
import { type WorkerProfile } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import StarRating from './star-rating';
import { Button } from './ui/button';
import { MapPin, DollarSign, CheckCircle2 } from 'lucide-react';

type WorkerCardProps = {
  worker: WorkerProfile;
};

export default function WorkerCard({ worker }: WorkerCardProps) {
  return (
    <Link href={`/workers/${worker.id}`} className="h-full">
      <Card className="h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-40">
            <Image
              src={worker.portfolio[0]?.url || 'https://picsum.photos/400/200'}
              alt={`${worker.name}'s work`}
              fill
              className="object-cover rounded-t-lg"
              data-ai-hint={worker.portfolio[0]?.hint || 'construction work'}
            />
            <Avatar className="absolute -bottom-10 left-4 w-20 h-20 border-4 border-background shadow-md">
              <AvatarImage src={worker.avatarUrl} alt={worker.name} />
              <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
            </Avatar>
             {worker.verificationStatus && (
              <Badge className="absolute top-2 right-2 gap-1" variant="secondary">
                <CheckCircle2 className="h-3 w-3 text-green-500"/> Verified
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-12 px-4 flex-grow">
          <h3 className="text-lg font-bold">{worker.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <StarRating rating={worker.averageRating} />
            <span className="text-xs text-muted-foreground">({worker.totalReviews} reviews)</span>
          </div>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{worker.bio}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {worker.skills.slice(0, 3).map(skill => (
              <Badge key={skill} variant="outline">{skill}</Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="px-4 pb-4 flex justify-between items-center text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                {worker.location}
            </div>
             <div className="flex items-center gap-1 font-semibold text-primary">
                <DollarSign className="w-4 h-4" />
                {worker.hourlyRate}/hr
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
