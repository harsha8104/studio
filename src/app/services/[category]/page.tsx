

import { serviceCategoriesData, workers } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { type WorkerProfile } from '@/lib/types';
import { Button } from '@/components/ui/button';

type ServicesPageProps = {
  params: { category: string };
};

export default function ServicesPage({ params }: ServicesPageProps) {
  const category = serviceCategoriesData.find((c) => c.slug === params.category);

  if (!category) {
    notFound();
  }

  const findBestWorkerForSkill = (skill: string): WorkerProfile | null => {
    const matchingWorkers = workers.filter(worker => 
      worker.skills.includes(skill) && 
      (worker.availability === 'Full-time' || worker.availability === 'Part-time')
    );

    if (matchingWorkers.length === 0) {
      return null;
    }

    matchingWorkers.sort((a, b) => b.averageRating - a.averageRating);

    return matchingWorkers[0];
  };

  return (
    <div className="bg-secondary/30">
      <div className="relative h-64 md:h-80">
        <Image
          src={category.imageUrl}
          alt={category.name}
          fill
          className="object-cover"
          data-ai-hint={category.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white shadow-2xl">{category.name}</h1>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Services Available</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.subServices.map((service) => {
            const bestWorker = findBestWorkerForSkill(service.skill);
            const href = bestWorker ? `/workers/${bestWorker.id}` : `/workers?skill=${encodeURIComponent(service.skill)}`;
            
            return (
              <Card key={service.name} className="group transition-all duration-300 hover:shadow-xl hover:border-primary flex flex-col">
                <CardContent className="p-6 flex-grow">
                  <span className="text-lg font-medium">{service.name}</span>
                  {bestWorker ? (
                    <p className="text-sm text-muted-foreground mt-2">
                      Top Pro: {bestWorker.name} ({bestWorker.averageRating} ★)
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground mt-2">
                      View available pros
                    </p>
                  )}
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild className="w-full">
                    <Link href={href}>
                      {bestWorker ? 'Book Now' : 'See Options'}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
