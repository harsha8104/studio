
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Star, ShieldAlert } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { testimonials } from '@/lib/data';
import TestimonialCard from '@/components/testimonial-card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="w-full bg-secondary/50">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center px-4 py-20 md:py-32">
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              <span className="block"><span className="text-primary font-headline">Seva</span> <span className="font-headline text-accent">Setu</span></span>
              <span className="block text-2xl md:text-4xl text-muted-foreground font-normal mt-2">The Bridge to Service You Can Trust</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              Seva Setu connects you with reliable, skilled, and verified home service professionals. Find the right person for your job, hassle-free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="shadow-lg">
                <Link href="/workers">Find a Professional</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="shadow-lg">
                <Link href="/ai-match">Use AI Matchmaker</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 [perspective:1000px] order-first lg:order-last">
             <div className="aspect-square relative transition-transform duration-500 [transform-style:preserve-3d] hover:rotate-y-[-10deg]">
                 <Image
                  src="https://images.unsplash.com/photo-1749532125405-70950966b0e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwbHVtYmVyfGVufDB8fHx8MTc1NzE2NzIxMXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Plumber working on pipes"
                  data-ai-hint="plumber"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full rounded-2xl shadow-lg"
                 />
             </div>
              <div className="aspect-square relative transition-transform duration-500 [transform-style:preserve-3d] hover:rotate-y-[-10deg] lg:translate-y-4">
                  <Image
                  src="https://images.unsplash.com/photo-1505798577917-a65157d3320a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Carpenter working on wood"
                  data-ai-hint="carpenter"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full rounded-2xl shadow-lg"
                 />
              </div>
              <div className="aspect-square relative transition-transform duration-500 [transform-style:preserve-3d] hover:rotate-y-[-10deg]">
                 <Image
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8d29ya2VyfGVufDB8fHx8MTc1NzIxNDI3MXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Gardener tending to plants"
                  data-ai-hint="gardening"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full rounded-2xl shadow-lg"
                 />
              </div>
              <div className="aspect-square relative transition-transform duration-500 [transform-style:preserve-3d] hover:rotate-y-[-10deg] lg:translate-y-4">
                <Image
                  src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtZW4lMjBzYWxvbnxlbnwwfHx8fDE3NTcyMjEyMTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="A person in a salon"
                  data-ai-hint="men salon"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full rounded-2xl shadow-lg"
                />
              </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative w-full py-16 md:py-24">
        <div className="absolute inset-0 z-0">
            <Image
                src="https://picsum.photos/seed/features-bg/1920/1080"
                alt="Abstract background"
                fill
                className="object-cover"
                data-ai-hint="abstract texture"
            />
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">How Seva Setu Works for You</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              Whether you're looking to hire, seeking advice, or need instant help, our platform has everything you need at your fingertips.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl bg-background/80 overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1672748341520-6a839e6c05bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHx3b3JrZXJ8ZW58MHx8fHwxNzU3MjE0MjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="A professional worker with tools"
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint="worker portrait"
                />
              <CardHeader className="text-center">
                <CardTitle>Find a Pro</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p>Browse our directory of vetted professionals. Filter by skill, budget, and location to find your perfect match.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/workers">Explore Directory &rarr;</Link></Button>
              </CardContent>
            </Card>
            <Card className="transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl bg-background/80 overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx0b29scyUyMHxlbnwwfHx8fDE3NTcyMTQzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Person looking at instructions"
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint="person thinking"
                />
              <CardHeader className="text-center">
                <CardTitle>To DIY or Not?</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p>Not sure if you should call for help? Our AI DIY Advisor provides you with expert guidance, steps, and safety warnings.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/diy-advisor">Get Advice &rarr;</Link></Button>
              </CardContent>
            </Card>
             <Card className="transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl bg-background/80 overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1716637644831-e046c73be197?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxhaXxlbnwwfHx8fDE3NTcxOTY0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Abstract AI brain"
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint="ai abstract"
                />
              <CardHeader className="text-center">
                <CardTitle>AI-Powered Assistance</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p>Use our AI Matchmaker to find the best professional for your job, or chat with our assistant for instant platform support.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/ai-match">Try AI Match &rarr;</Link></Button>
              </CardContent>
            </Card>
            <Card className="transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl bg-background/80 overflow-hidden border-2 border-destructive/50">
                <Image
                    src="https://images.unsplash.com/photo-1635990438528-d938eb06cf16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyZWQlMjBhbmQlMjBibHVlJTIwZW1lcmdlbmN5fGVufDB8fHx8MTc1NzIxNDQ2M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Emergency vehicle lights"
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint="siren light"
                />
              <CardHeader className="text-center">
                <CardTitle className="text-destructive flex items-center justify-center gap-2"> <ShieldAlert/> Emergency?</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p>Have an urgent problem? Our SOS mode connects you with the nearest available pro in minutes.</p>
                 <Button variant="destructive" asChild className="mt-4"><Link href="/emergency">SOS Mode &rarr;</Link></Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative w-full py-16 md:py-24">
        <div className="absolute inset-0 z-0">
            <Image
                src="https://picsum.photos/seed/testimonials-bg/1920/1080"
                alt="Abstract background for testimonials"
                fill
                className="object-cover"
                data-ai-hint="abstract texture"
            />
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Trusted by Homeowners</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              See what our users are saying about their experience with Seva Setu professionals.
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
