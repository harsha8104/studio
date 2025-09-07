

"use client";

import { useState, useMemo, useEffect } from 'react';
import { workers as allWorkers } from '@/lib/data';
import { type WorkerProfile } from '@/lib/types';
import WorkerCard from '@/components/worker-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, ListFilter, X, Sparkles, Paintbrush, Hammer, Droplets, Plug, Wind, SprayCan, User, Brush, PersonStanding, Scissors } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';


const allSkills = Array.from(new Set(allWorkers.flatMap(w => w.skills)));

const serviceCategories = [
  { name: "Women's Salon & Spa", href: "/workers?skill=Salon", icon: PersonStanding, hint: "woman salon", imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Men's Salon & Massage", href: "/workers?skill=Salon", icon: 'image', hint: "barber", imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "AC & Appliance Repair", href: "/workers?skill=AC%20Service%20%26%20Repair", icon: Wind, hint: "ac repair", imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Cleaning & Pest Control", href: "/workers?skill=Cleaning", icon: SprayCan, hint: "cleaning", imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Electrician, Plumber & Carpenter", href: "/workers?skill=Plumbing", icon: Hammer, hint: "plumber", imageUrl: "https://images.unsplash.com/photo-1562222496-431c20de74a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxlbGVjdHJpY2FpbiUyMGFuZCUyMHBsdW1iZXJ8ZW58MHx8fHwxNzU3MjIwMTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Water Purifier", href: "/workers?skill=Appliance%20Repair", icon: Droplets, hint: "water purifier", imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Painting & Waterproofing", href: "/workers?skill=Painting", icon: Paintbrush, hint: "painting", imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { name: "Wall Makeover", href: "/workers?skill=Carpentry", icon: Brush, hint: "wall makeover", imageUrl: "https://images.unsplash.com/photo-1751732255007-50915a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib=rb-4.1.0&q=80&w=1080" },
];


export default function WorkersPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [maxRate, setMaxRate] = useState(5000);
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    setIsMounted(true);
    const params = new URLSearchParams(window.location.search);
    const skill = params.get('skill');
    if (skill) {
        setSelectedSkill(skill);
    }
  }, []);

  const filteredWorkers = useMemo(() => {
    return allWorkers.filter(worker => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = worker.name.toLowerCase().includes(searchLower) || worker.location.toLowerCase().includes(searchLower) || worker.skills.some(s => s.toLowerCase().includes(searchLower));
      const matchesSkill = selectedSkill === 'all' || worker.skills.includes(selectedSkill);
      const matchesRate = worker.maxRate <= maxRate;
      const matchesRating = worker.averageRating >= minRating;
      return matchesSearch && matchesSkill && matchesRate && matchesRating;
    });
  }, [searchTerm, selectedSkill, maxRate, minRating]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedSkill('all');
    setMaxRate(5000);
    setMinRating(0);
  };
  
  const hasActiveFilters = searchTerm || selectedSkill !== 'all' || maxRate < 5000 || minRating > 0;
  
  const handleCategoryClick = (skill: string) => {
    setSearchTerm(''); // Reset search term
    setSelectedSkill(skill);
  };

  if (!isMounted) {
    // Render a placeholder or null on the server to avoid hydration errors
    return (
      <div className="container mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">What are you looking for?</h1>
        </div>
        {/* You can add skeleton loaders here */}
      </div>
    );
  }


  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">What are you looking for?</h1>
      </div>

      {/* Category Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-x-4 gap-y-6 mb-12">
        {serviceCategories.map((category) => (
           <button key={category.name} onClick={() => handleCategoryClick(category.href.split("=")[1])} className="text-center group" title={category.name}>
              <Card className="p-0 aspect-square transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-secondary/30 hover:bg-secondary/70 w-full overflow-hidden rounded-lg">
                <div className="relative w-full h-full">
                  <Image src={category.imageUrl} alt={category.name} fill className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105" data-ai-hint={category.hint} />
                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-2">
                        <span className="text-xs font-extrabold text-white transition-colors group-hover:text-primary">{category.name}</span>
                   </div>
                </div>
              </Card>
           </button>
        ))}
      </div>


      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Worker Directory</h1>
        <p className="text-lg text-muted-foreground mt-2">Find the perfect professional for your needs.</p>
      </div>

      <Card className="mb-8 shadow-lg">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, location, or skill..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedSkill} onValueChange={setSelectedSkill}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by skill" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Skills</SelectItem>
                {allSkills.map(skill => (
                  <SelectItem key={skill} value={skill}>{skill}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="space-y-2">
              <label className="text-sm font-medium">Max Rate: INR {maxRate}</label>
              <Slider
                min={500}
                max={5000}
                step={100}
                value={[maxRate]}
                onValueChange={(value) => setMaxRate(value[0])}
              />
            </div>
            
             <div className="space-y-2">
              <label className="text-sm font-medium">Min Rating: {minRating} ★</label>
              <Slider
                min={0}
                max={5}
                step={0.5}
                value={[minRating]}
                onValueChange={(value) => setMinRating(value[0])}
              />
            </div>
          </div>
          {hasActiveFilters && (
            <div className="flex justify-end mt-4">
              <Button variant="ghost" onClick={resetFilters}>
                <X className="mr-2 h-4 w-4" />
                Reset Filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      {filteredWorkers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredWorkers.map(worker => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <ListFilter className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 text-xl font-semibold">No Workers Found</h3>
            <p className="mt-2 text-muted-foreground">Try adjusting your filters or use our AI Matchmaker.</p>
            <Button asChild className="mt-4">
                <a href="/ai-match">Use AI Matchmaker</a>
            </Button>
        </div>
      )}
    </div>
  );
}
