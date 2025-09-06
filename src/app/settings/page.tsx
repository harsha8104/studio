
"use client";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Bell, Palette, Lock, User, Languages, LifeBuoy, ChevronRight, Briefcase, CreditCard, ShieldCheck, ShieldAlert } from "lucide-react";
import Link from "next/link";
import LanguageSwitcher from "@/components/language-switcher";
import { useTheme } from "next-themes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const helpTopics = [
    {
        icon: User,
        title: "Account",
        description: "Manage your account settings, profile information, and password."
    },
    {
        icon: Briefcase,
        title: "Getting Started with Seva Setu",
        description: "Learn how to find professionals, book services, and use the platform effectively."
    },
    {
        icon: CreditCard,
        title: "Payment & Credits",
        description: "Find information about payment methods, refunds, and platform credits."
    },
    {
        icon: ShieldCheck,
        title: "Seva Setu Plus Membership",
        description: "Explore the benefits of our premium membership, including discounts and priority service."
    },
    {
        icon: ShieldAlert,
        title: "Platform Safety",
        description: "Read about our safety measures, worker verification, and how to report concerns."
    },
    {
        icon: LifeBuoy,
        title: "Claim Warranty",
        description: "Understand our service warranty and how to make a claim if something goes wrong."
    }
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; 
  }
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Settings</h1>
      
      <div className="space-y-8">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-6 w-6" /> Profile
            </CardTitle>
            <CardDescription>Manage your public profile and account details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">Your account information is managed on the account page.</p>
            <Button asChild variant="outline">
              <Link href="/account">Go to My Account</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-6 w-6" /> Appearance
            </CardTitle>
            <CardDescription>Customize the look and feel of the application.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <Label htmlFor="dark-mode-switch" className="flex-grow">
                <span className="font-semibold">Dark Mode</span>
                <p className="text-sm text-muted-foreground">Toggle between light and dark themes.</p>
              </Label>
              <Switch
                id="dark-mode-switch"
                checked={theme === 'dark'}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
            </div>
          </CardContent>
        </Card>
        
        {/* Language Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Languages className="h-6 w-6" /> Language
            </CardTitle>
            <CardDescription>Choose your preferred language for the application.</CardDescription>
          </CardHeader>
          <CardContent>
            <LanguageSwitcher />
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-6 w-6" /> Notifications
            </CardTitle>
            <CardDescription>Choose how you receive notifications.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifications" className="flex-grow">
                <span className="font-semibold">Email Notifications</span>
                <p className="text-sm text-muted-foreground">Receive updates about your bookings and messages.</p>
              </Label>
              <Switch id="email-notifications" defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <Label htmlFor="marketing-emails" className="flex-grow">
                <span className="font-semibold">Marketing & Promotions</span>
                <p className="text-sm text-muted-foreground">Get news, promotions, and special offers.</p>
              </Label>
              <Switch id="marketing-emails" />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-6 w-6" /> Security
            </CardTitle>
            <CardDescription>Manage your password and account security.</CardDescription>
          </CardHeader>
          <CardContent>
             <Button variant="outline">Change Password</Button>
          </CardContent>
        </Card>
        
        {/* Help Section */}
        <Card>
          <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LifeBuoy className="h-6 w-6" /> Help & Support
              </CardTitle>
              <CardDescription>Find answers to your questions below.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-6">
              {helpTopics.map((topic, index) => (
                 <div key={index} className="flex items-center p-3 rounded-lg hover:bg-secondary/50 transition-colors border-b">
                      <topic.icon className="w-5 h-5 mr-3 text-primary" />
                      <div className="flex-grow">
                        <p className="font-medium text-sm">{topic.title}</p>
                        <p className="text-xs text-muted-foreground">{topic.description}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                 </div>
              ))}
            </div>
            <Separator />
            <h4 className="font-semibold mt-6 mb-2">Frequently Asked Questions</h4>
             <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger>How do I book a service?</AccordionTrigger>
                    <AccordionContent>
                        You can book a service by browsing the worker directory, selecting a professional, and clicking the "Book Now" button on their profile. You can also use our AI Matchmaker to find the perfect pro for your job.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>Is there a guarantee for the services?</AccordionTrigger>
                    <AccordionContent>
                        Yes, we offer a warranty on all services booked through our platform. Please visit the "Claim Warranty" section for more details on what's covered and how to make a claim.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>How are the professionals verified?</AccordionTrigger>
                    <AccordionContent>
                        We have a rigorous verification process that includes background checks and license verification. Look for the "Verified Professional" badge on a worker's profile for added peace of mind.
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

