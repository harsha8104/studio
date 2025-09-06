"use client";

import { useState, useMemo } from 'react';
import { workers as allWorkers } from '@/lib/data';
import { type WorkerProfile } from '@/lib/types';
import WorkerCard from '@/components/worker-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, ListFilter, X } from 'lucide-react';

const allSkills = Array.from(new Set(allWorkers.flatMap(w => w.skills)));

export default function WorkersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [maxRate, setMaxRate] = useState(5000);
  const [minRating, setMinRating] = useState(0);

  const filteredWorkers = useMemo(() => {
    return allWorkers.filter(worker => {
      const matchesSearch = worker.name.toLowerCase().includes(searchTerm.toLowerCase()) || worker.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSkill = selectedSkill === 'all' || worker.skills.includes(selectedSkill);
      const matchesRate = worker.hourlyRate <= maxRate;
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

  return (
    <div className="container mx-auto py-12 px-4">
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
                placeholder="Search by name or location..."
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
              <label className="text-sm font-medium">Max Rate: ₹{maxRate}/hr</label>
              <Slider
                min={500}
                max={5000}
                step={100}
                value={[maxRate]}
                onValueChange={value => setMaxRate(value[0])}
              />
            </div>
            
             <div className="space-y-2">
              <label className="text-sm font-medium">Min Rating: {minRating} ★</label>
              <Slider
                min={0}
                max={5}
                step={0.5}
                value={[minRating]}
                onValueChange={value => setMinRating(value[0])}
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
