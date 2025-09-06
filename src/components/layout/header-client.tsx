
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { SevaSetuLogo } from "@/components/icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Settings, User } from "lucide-react"

const navItems = [
  { href: "/workers", label: "Workers" },
  { href: "/ai-match", label: "AI Match" },
  { href: "/diy-advisor", label: "DIY Advisor" },
  { href: "/estimator", label: "Estimator" },
  { href: "/emergency", label: "Emergency" },
];

export default function HeaderClient() {
  const pathname = usePathname();

  const NavLinks = () => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "transition-colors hover:text-foreground/80",
            pathname === item.href ? "text-foreground font-semibold" : "text-foreground/60",
             item.href === '/emergency' && 'text-destructive font-bold hover:text-destructive/80'
          )}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <SevaSetuLogo className="h-8 w-8 text-primary" />
            <span className="text-3xl hidden sm:inline-block font-bold"><span className="text-primary">S</span>&<span className="text-accent-foreground">S</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <NavLinks />
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
           <Link href="/account" className={cn(
            "transition-colors hover:text-foreground/80 ml-4",
            pathname === "/account" ? "text-foreground" : "text-foreground/60"
          )}>
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </Link>
           <Link href="/settings" className={cn(
            "transition-colors hover:text-foreground/80 ml-4",
            pathname === "/settings" ? "text-foreground" : "text-foreground/60"
          )}>
            <Settings className="h-5 w-5" />
            <span className="sr-only">Settings</span>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col h-full py-6">
                <Link href="/" className="flex items-center gap-2 mb-8">
                  <SevaSetuLogo className="h-6 w-6 text-primary" />
                  <span className="text-lg font-bold"><span className="text-primary">S</span>&<span className="text-accent-foreground">S</span></span>
                </Link>
                <nav className="flex flex-col gap-6 text-lg font-medium">
                  <NavLinks />
                   <Link href="/account" className={cn(
                    "transition-colors hover:text-foreground/80",
                    pathname === "/account" ? "text-foreground" : "text-foreground/60"
                    )}>Account</Link>
                   <Link href="/settings" className={cn(
                    "transition-colors hover:text-foreground/80",
                    pathname === "/settings" ? "text-foreground" : "text-foreground/60"
                    )}>Settings</Link>
                </nav>
                <div className="mt-auto flex flex-col gap-2">
                  <Button variant="outline" asChild>
                    <Link href="/login">Log In</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
