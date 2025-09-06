import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Hammer, Lightbulb, Bot, Star } from 'lucide-react';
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
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              మీరు విశ్వసించగల సేవా వారధి
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
              సేవా సేతు మిమ్మల్ని నమ్మకమైన, నైపుణ్యం కలిగిన మరియు ధృవీకరించబడిన గృహ సేవా నిపుణులతో కలుపుతుంది. మీ ఉద్యోగానికి సరైన వ్యక్తిని కనుగొనండి, అవాంతరాలు లేకుండా.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="shadow-lg">
                <Link href="/workers">నిపుణుడిని కనుగొనండి</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="shadow-lg">
                <Link href="/ai-match">AI మ్యాచ్‌మేకర్‌ను ఉపయోగించండి</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl order-first lg:order-last">
             <Image
              src="https://picsum.photos/seed/home-hero/1200/800"
              alt="విశ్వసనీయ ఒప్పందానికి ప్రతీకగా గట్టి కరచాలనం"
              data-ai-hint="handshake agreement"
              fill
              className="object-cover"
             />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">సేవా సేతు మీ కోసం ఎలా పనిచేస్తుంది</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              మీరు నియమించుకోవాలని చూస్తున్నా, సలహా కోరుతున్నా, లేదా తక్షణ సహాయం కావాలన్నా, మా ప్లాట్‌ఫారమ్‌లో మీకు కావలసినవన్నీ మీ చేతివేళ్ల వద్ద ఉన్నాయి.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl">
              <CardHeader className="items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <Hammer className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4">నిపుణుడిని కనుగొనండి</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p>మా పరిశీలించిన నిపుణుల డైరెక్టరీని బ్రౌజ్ చేయండి. మీ ఖచ్చితమైన సరిపోలికను కనుగొనడానికి నైపుణ్యం, బడ్జెట్ మరియు స్థానం ద్వారా ఫిల్టర్ చేయండి.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/workers">డైరెక్టరీని అన్వేషించండి &rarr;</Link></Button>
              </CardContent>
            </Card>
            <Card className="transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl">
              <CardHeader className="items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4">DIY లేదా కాదు?</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p>మీరు సహాయం తీసుకోవాలా వద్దా అని ఖచ్చితంగా తెలియదా? మా AI DIY సలహాదారు మీకు నిపుణుల మార్గదర్శకత్వం, దశలు మరియు భద్రతా హెచ్చరికలను అందిస్తుంది.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/diy-advisor">సలహా పొందండి &rarr;</Link></Button>
              </CardContent>
            </Card>
            <Card className="transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl">
              <CardHeader className="items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <Bot className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-4">AI- శక్తితో పనిచేసే సహాయం</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p>మీ ఉద్యోగానికి ఉత్తమ నిపుణుడిని కనుగొనడానికి మా AI మ్యాచ్‌మేకర్‌ను ఉపయోగించండి లేదా తక్షణ ప్లాట్‌ఫారమ్ మద్దతు కోసం మా సహాయకుడితో చాట్ చేయండి.</p>
                 <Button variant="link" asChild className="mt-4"><Link href="/ai-match">AI మ్యాచ్ ప్రయత్నించండి &rarr;</Link></Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">గృహ యజమానులచే విశ్వసించబడింది</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
              సేవా సేతు నిపుణులతో వారి అనుభవం గురించి మా వినియోగదారులు ఏమి చెబుతున్నారో చూడండి.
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
