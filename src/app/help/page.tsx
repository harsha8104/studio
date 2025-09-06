
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { User, Briefcase, CreditCard, ShieldCheck, ShieldAlert, LifeBuoy, ChevronRight } from "lucide-react";
import Link from "next/link";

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

export default function HelpPage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 px-4">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold">Help & Support</h1>
                <p className="text-lg text-muted-foreground mt-2">We're here to help. Find answers to your questions below.</p>
            </div>

            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>All Topics</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {helpTopics.map((topic, index) => (
                           <Link href="#" key={index} className="flex items-center p-4 rounded-lg hover:bg-secondary/50 transition-colors border-b">
                                <topic.icon className="w-6 h-6 mr-4 text-primary" />
                                <span className="flex-grow font-medium">{topic.title}</span>
                                <ChevronRight className="w-5 h-5 text-muted-foreground" />
                           </Link>
                        ))}
                    </div>
                </CardContent>
            </Card>

             <Card className="mt-12 shadow-lg">
                <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent>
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
    );
}
