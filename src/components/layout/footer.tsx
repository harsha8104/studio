import { SevaSetuLogo } from "@/components/icons";
import { Twitter, Github, Facebook, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
                <SevaSetuLogo className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl">Seva Setu</span>
            </Link>
            <p className="text-muted-foreground text-sm">
                The Bridge of Service You Can Trust. Connecting you with reliable home service professionals.
            </p>
             <div className="flex gap-4 mt-2">
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="GitHub">
                <Github className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Contact</h4>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground"/>
                <span className="text-sm">contact@sevasetu.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground"/>
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h4 className="font-semibold">Subscribe to our newsletter</h4>
            <p className="text-sm text-muted-foreground">
              Get the latest updates on new features and professionals.
            </p>
            <form className="flex gap-2 mt-2">
                <Input type="email" placeholder="Enter your email" className="flex-1" />
                <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Seva Setu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
