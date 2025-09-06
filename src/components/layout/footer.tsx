import { SevaSetuLogo } from "@/components/icons";
import { Twitter, Github, Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import Image from "next/image";

const footerLinks = {
  company: [
    { name: "About us", href: "#" },
    { name: "Investor Relations", href: "#" },
    { name: "Terms & conditions", href: "#" },
    { name: "Privacy policy", href: "#" },
    { name: "Anti-discrimination policy", href: "#" },
    { name: "ESG Impact", href: "#" },
    { name: "Careers", href: "#" },
  ],
  customers: [
    { name: "seva setu reviews", href: "#" },
    { name: "Categories near you", href: "#" },
    { name: "Contact us", href: "#" },
  ],
  professionals: [
    { name: "Register as a professional", href: "#" },
  ],
};


export default function Footer() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Links */}
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                    <li key={link.name}>
                        <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            {link.name}
                        </Link>
                    </li>
                ))}
              </ul>
            </div>

            {/* For Customers */}
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">For customers</h4>
              <ul className="space-y-2">
                {footerLinks.customers.map((link) => (
                    <li key={link.name}>
                        <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            {link.name}
                        </Link>
                    </li>
                ))}
              </ul>
            </div>

            {/* For Professionals */}
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">For professionals</h4>
              <ul className="space-y-2">
                {footerLinks.professionals.map((link) => (
                    <li key={link.name}>
                        <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            {link.name}
                        </Link>
                    </li>
                ))}
              </ul>
            </div>
            
            {/* Social Links & App Downloads */}
            <div className="lg:col-span-2 flex flex-col gap-3">
                <h4 className="font-semibold">Social links</h4>
                <div className="flex gap-4">
                    <Link href="#" aria-label="Twitter">
                        <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                    </Link>
                    <Link href="#" aria-label="Facebook">
                        <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                    </Link>
                    <Link href="#" aria-label="Instagram">
                        <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                    </Link>
                    <Link href="#" aria-label="LinkedIn">
                        <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                    </Link>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-4 mt-4">
                    <Link href="#" aria-label="Download on the App Store">
                        <Image src="/placeholders/app-store.svg" alt="Download on the App Store" width={120} height={40} />
                    </Link>
                     <Link href="#" aria-label="Get it on Google Play">
                        <Image src="/placeholders/google-play.svg" alt="Get it on Google Play" width={135} height={40} />
                    </Link>
                </div>
            </div>

        </div>

        <div className="border-t mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
             <div className="flex items-center gap-2 mb-4 md:mb-0">
                <SevaSetuLogo className="h-6 w-6 text-primary" />
                <span className="font-bold">Seva Setu</span>
                 <p className="md:ml-4">© {new Date().getFullYear()} Seva Setu. All rights reserved.</p>
            </div>
             <div className="flex gap-4">
                <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4"/>
                    <span>contact@sevasetu.com</span>
                </div>
                <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4"/>
                    <span>7093528048</span>
                </div>
              </div>
        </div>
      </div>
    </footer>
  );
}
