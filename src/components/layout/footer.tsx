
import { Hammer, Twitter, Github, Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import Image from "next/image";

const footerLinks = {
  company: [
    { name: "About us", href: "#" },
  ],
  customers: [
    { name: "seva setu reviews", href: "/reviews" },
  ],
  professionals: [
    { name: "Register as a professional", href: "https://docs.google.com/forms/d/e/1FAIpQLSdgZrUbPkRy4L47a56mZ3U_lxeEYxU_RrgfEFLRvccLXqJkMw/viewform?usp=sharing&ouid=107320834078395475702", target: "_blank", rel: "noopener noreferrer" },
  ],
};


export default function Footer() {
  return (
    <footer id="footer" className="relative border-t">
       <div className="absolute inset-0 z-0">
            <Image
                src="https://picsum.photos/seed/features-bg/1920/400"
                alt="Abstract background for footer"
                fill
                className="object-cover"
                data-ai-hint="abstract texture"
            />
            <div className="absolute inset-0 bg-background/90"></div>
        </div>
      <div className="container relative z-10 mx-auto px-4 py-12">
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
                        <Link href={link.href} target={link.target} rel={link.rel} className="text-sm text-muted-foreground hover:text-primary transition-colors">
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
            </div>

        </div>

        <div className="border-t mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
             <div className="flex items-center gap-2 mb-4 md:mb-0">
                <Hammer className="h-6 w-6 text-primary" />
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
