import { serviceCategoriesData } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';

type ServicesPageProps = {
  params: { category: string };
};

export default function ServicesPage({ params }: ServicesPageProps) {
  const category = serviceCategoriesData.find((c) => c.slug === params.category);

  if (!category) {
    notFound();
  }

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
          {category.subServices.map((service) => (
            <Link key={service.name} href={`/workers?skill=${encodeURIComponent(service.skill)}`}>
              <Card className="group transition-all duration-300 hover:shadow-xl hover:border-primary">
                <CardContent className="p-6 flex items-center justify-between">
                  <span className="text-lg font-medium">{service.name}</span>
                  <ChevronRight className="h-6 w-6 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
