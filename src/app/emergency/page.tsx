
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Siren, MapPin, Search, Phone, Zap, Wrench } from "lucide-react";

export default function EmergencyPage() {
    const [step, setStep] = useState(1);
    const [location, setLocation] = useState("");
    const [service, setService] = useState("");
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (step === 2) {
            timer = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(timer);
                        setStep(3);
                        return 100;
                    }
                    return prev + 1;
                });
            }, 80);
        }
        return () => clearInterval(timer);
    }, [step]);
    
    const handleFindHelp = () => {
        if (location && service) {
            setStep(2);
        }
    };

    const renderStepContent = () => {
        switch (step) {
            case 1:
                return (
                    <Card className="w-full max-w-lg shadow-2xl">
                        <CardHeader className="text-center">
                            <Siren className="mx-auto h-12 w-12 text-destructive" />
                            <CardTitle className="text-3xl mt-4">SOS Mode</CardTitle>
                            <CardDescription>Get urgent help now. We'll connect you with the nearest available professional in minutes.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="location" className="flex items-center gap-2 font-semibold">
                                    <MapPin className="h-5 w-5" /> Your Location
                                </Label>
                                <Input id="location" placeholder="e.g., '123 Main St, Anytown'" value={location} onChange={(e) => setLocation(e.target.value)} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="service" className="flex items-center gap-2 font-semibold">
                                    <Wrench className="h-5 w-5" /> What is the emergency?
                                </Label>
                                <Select value={service} onValueChange={setService}>
                                    <SelectTrigger id="service">
                                        <SelectValue placeholder="Select service type..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="plumber"><Wrench className="mr-2 h-4 w-4" /> Plumbing Emergency (Leak, Burst Pipe)</SelectItem>
                                        <SelectItem value="electrician"><Zap className="mr-2 h-4 w-4" /> Electrical Emergency (Outage, Sparks)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button size="lg" className="w-full bg-destructive hover:bg-destructive/90" onClick={handleFindHelp} disabled={!location || !service}>Find Help Now</Button>
                        </CardContent>
                    </Card>
                );
            case 2:
                return (
                     <Card className="w-full max-w-lg shadow-2xl text-center">
                        <CardHeader>
                            <CardTitle className="text-2xl">Contacting Nearby Professionals...</CardTitle>
                            <CardDescription>Please wait while we find the best available person for your {service} emergency.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-6">
                             <div className="relative h-32 w-32">
                                <div className="absolute inset-0 border-4 border-muted rounded-full"></div>
                                <div style={{ transform: `rotate(${progress * 3.6}deg)` }} className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent transition-transform"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Search className="h-12 w-12 text-primary animate-pulse" />
                                </div>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2.5">
                                <div className="bg-primary h-2.5 rounded-full" style={{width: `${progress}%`}}></div>
                            </div>
                            <p className="text-muted-foreground animate-pulse">This should only take a moment...</p>
                        </CardContent>
                     </Card>
                );
            case 3:
                return (
                    <Card className="w-full max-w-lg shadow-2xl text-center">
                        <CardHeader>
                           <CardTitle className="text-3xl text-green-600">We Found Help!</CardTitle>
                           <CardDescription>A professional is on their way. Expect a call shortly.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-4">
                            <div className="bg-secondary p-6 rounded-lg w-full">
                                <h3 className="text-xl font-bold">Arjun Kumar</h3>
                                <p className="text-muted-foreground">{service === 'plumber' ? 'Master Plumber' : 'Certified Electrician'}</p>
                                <p className="text-2xl font-bold mt-2">ETA: 15 Minutes</p>
                            </div>
                            <Button size="lg" className="w-full">
                                <Phone className="mr-2 h-4 w-4" /> Call Professional
                            </Button>
                             <Button size="lg" variant="outline" className="w-full" onClick={() => setStep(1)}>
                                Cancel Request
                            </Button>
                        </CardContent>
                    </Card>
                );
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] bg-red-500/10 py-12 px-4">
            {renderStepContent()}
        </div>
    );
}
