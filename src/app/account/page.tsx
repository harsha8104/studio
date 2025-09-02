import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Phone, Clock } from "lucide-react";

export default function AccountPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">My Account</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src="https://picsum.photos/200" alt="User Avatar" data-ai-hint="person" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <CardTitle>Jane Doe</CardTitle>
              <CardDescription>Member since 2023</CardDescription>
            </CardHeader>
            <CardContent>
              <Separator />
              <div className="mt-4 space-y-3">
                 <div className="flex items-center gap-3">
                   <Mail className="w-5 h-5 text-muted-foreground" />
                   <span className="text-sm">jane.doe@example.com</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm">+1 (123) 456-7890</span>
                 </div>
              </div>
            </CardContent>
          </Card>
          <Button className="w-full mt-4">Edit Profile</Button>
          <Button variant="outline" className="w-full mt-2">Change Password</Button>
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
