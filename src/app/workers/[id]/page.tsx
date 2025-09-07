
"use client";

import { workers } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Star, MapPin, Award, MessageSquare } from 'lucide-react';
import StarRating from '@/components/star-rating';
import { Calendar } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';

type WorkerProfilePageProps = {
  params: { id: string };
};

export default function WorkerProfilePage({ params }: WorkerProfilePageProps) {
  const [isMounted, setIsMounted] = useState(false);
  const worker = workers.find((w) => w.id === params.id);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!worker) {
    notFound();
  }
  
  if (!isMounted) {
    return null;
  }

  return (
    <div className="bg-secondary/30">
        <div className="container mx-auto px-4 py-12">
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Main Info & Booking */}
                <div className="lg:col-span-2 space-y-8">
                    <Card className="shadow-lg">
                        <CardContent className="pt-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                            <Avatar className="w-32 h-32 border-4 border-primary/50 shadow-md">
                                <AvatarImage src={worker.avatarUrl} alt={worker.name} data-ai-hint="person portrait" />
                                <AvatarFallback>{worker.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 text-center sm:text-left">
                                <h1 className="text-3xl font-bold">{worker.name}</h1>
                                {worker.verificationStatus && (
                                    <div className="flex items-center gap-2 text-green-600 mt-1 justify-center sm:justify-start">
                                        <CheckCircle2 className="w-5 h-5" />
                                        <span>Verified Professional</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-4 text-muted-foreground mt-2 justify-center sm:justify-start">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="w-4 h-4" /> {worker.location}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4" /> {worker.averageRating.toFixed(1)} ({worker.totalReviews} reviews)
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="font-bold">INR {worker.hourlyRate}/hr</span>
                                    </div>
                                </div>
                                <p className="mt-4 text-foreground/80">{worker.bio}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skills & Specialties */}
                    <Card className="shadow-lg">
                      <CardHeader>
                        <CardTitle>Skills & Specialties</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <div className="mb-4">
                            <h3 className="font-semibold mb-2">Top Skills</h3>
                            <div className="flex flex-wrap gap-2">
                              {worker.skills.map((skill) => (
                                <Badge key={skill} variant="secondary" className="text-base py-1">{skill}</Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold mb-2">Specialties</h3>
                            <div className="flex flex-wrap gap-2">
                              {worker.specialties.map((specialty) => (
                                <Badge key={specialty} variant="outline">{specialty}</Badge>
                              ))}
                            </div>
                          </div>
                      </CardContent>
                    </Card>

                    {/* Portfolio */}
                    <Card className="shadow-lg">
                      <CardHeader>
                        <CardTitle>Portfolio</CardTitle>
                      </CardHeader>
                      <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {worker.portfolio.map((item, index) => (
                          <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                            <Image src={item.url} alt={item.caption} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={item.hint}/>
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
                                <p className="text-white text-sm">{item.caption}</p>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Reviews */}
                    <Card className="shadow-lg">
                      <CardHeader>
                        <CardTitle>Customer Reviews</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {worker.reviews.map((review, index) => (
                          <div key={review.id}>
                            <div className="flex items-start gap-4">
                               <Avatar className="w-10 h-10 border">
                                    <AvatarImage src={`https://picsum.photos/seed/${review.id}/100`} alt={review.author} data-ai-hint="person avatar" />
                                    <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                               </Avatar>
                               <div className="flex-1">
                                   <div className="flex items-center justify-between">
                                      <h4 className="font-semibold">{review.author}</h4>
                                      <span className="text-xs text-muted-foreground">{review.date}</span>
                                   </div>
                                   <StarRating rating={review.rating} />
                                   <p className="mt-2 text-muted-foreground">{review.comment}</p>
                               </div>
                            </div>
                            {index < worker.reviews.length -1 && <Separator className="mt-6" />}
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                </div>
                
                {/* Right Column - Booking & Availability */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="shadow-lg sticky top-24">
                        <CardHeader>
                            <CardTitle className="text-center text-2xl">INR {worker.hourlyRate}<span className="text-base font-normal text-muted-foreground">/hour</span></CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center">
                            <p className="text-muted-foreground text-sm text-center mb-4">Check availability and book your service.</p>
                            <Calendar
                                mode="single"
                                selected={new Date()}
                                className="rounded-md border"
                            />
                            <Button size="lg" className="w-full mt-4 shadow-md">Book Now</Button>
                        </CardContent>
                    </Card>

                    <Card className="shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Award className="w-5 h-5 text-primary"/> Licenses & Experience
                        </CardTitle>
                      </CardHeader>
                       <CardContent>
                          <p className="font-semibold mb-2">{worker.experience}</p>
                          <ul className="list-disc list-inside text-muted-foreground space-y-1">
                            {worker.licenses.map(license => <li key={license}>{license}</li>)}
                          </ul>
                       </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  );
}
