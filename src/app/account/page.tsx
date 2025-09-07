
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Phone, Clock, LogOut } from "lucide-react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, type User as FirebaseUser } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";


export default function AccountPage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/login");
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
      router.push("/login");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Logout Failed",
        description: error.message,
      });
    }
  };

  if (!isMounted || isLoading) {
    return (
       <div className="container mx-auto max-w-4xl py-12 px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">My Account</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <Card>
              <CardHeader className="items-center text-center">
                <Skeleton className="w-24 h-24 rounded-full mb-4" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-px w-full" />
                <div className="mt-4 space-y-4">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-full" />
                </div>
              </CardContent>
            </Card>
             <Skeleton className="h-10 w-full mt-4" />
             <Skeleton className="h-10 w-full mt-2" />
          </div>
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Booking History</h2>
            <Card className="min-h-[400px]">
                <CardContent className="pt-6 flex flex-col items-center justify-center h-full text-center">
                    <Clock className="w-16 h-16 text-muted-foreground/50 mb-4" />
                    <h3 className="text-xl font-semibold">Loading Bookings...</h3>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }
  
  if (!user) {
    return null; 
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">My Account</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src={user.photoURL || "https://picsum.photos/200"} alt="User Avatar" data-ai-hint="person" />
                <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle>{user.displayName || "User"}</CardTitle>
              <CardDescription>Joined on {user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</CardDescription>
            </CardHeader>
            <CardContent>
              <Separator />
              <div className="mt-4 space-y-3">
                 <div className="flex items-center gap-3">
                   <Mail className="w-5 h-5 text-muted-foreground" />
                   <span className="text-sm">{user.email}</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm">{user.phoneNumber || "Not provided"}</span>
                 </div>
              </div>
            </CardContent>
          </Card>
          <Button className="w-full mt-4">Edit Profile</Button>
          <Button variant="outline" className="w-full mt-2">Change Password</Button>
          <Button variant="destructive" className="w-full mt-2" onClick={handleLogout}>
             <LogOut className="mr-2 h-4 w-4" /> Log Out
          </Button>
        </div>
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Booking History</h2>
            <Card className="min-h-[400px]">
                <CardContent className="pt-6 flex flex-col items-center justify-center h-full text-center">
                    <Clock className="w-16 h-16 text-muted-foreground/50 mb-4" />
                    <h3 className="text-xl font-semibold">No Bookings Yet</h3>
                    <p className="text-muted-foreground mt-2">Your past and upcoming bookings will appear here.</p>
                    <Button asChild className="mt-6">
                        <a href="/workers">Find a Service</a>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
