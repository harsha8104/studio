
"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { auth } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider, OAuthProvider, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Phone, Mail } from "lucide-react";


const GoogleIcon = () => (
  <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.521-3.108-11.182-7.482l-6.571,4.819C9.656,39.663,16.318,44,24,44z"></path>
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C39.99,34.556,44,29.861,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
  </svg>
);

const MicrosoftIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 21 21">
        <path fill="#f25022" d="M1 1h9v9H1z"/>
        <path fill="#00a4ef" d="M1 11h9v9H1z"/>
        <path fill="#7fba00" d="M11 1h9v9h-9z"/>
        <path fill="#ffb900" d="M11 11h9v9h-9z"/>
  </svg>
)

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState<"google" | "microsoft" | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !("recaptchaVerifier" in window)) {
        (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
          'size': 'invisible'
        });
    }
  }, [isMounted]);

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Passwords do not match.",
      });
      return;
    }
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      toast({ title: "Success", description: "Account created successfully!" });
      router.push("/account");
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Sign Up Failed",
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
        const appVerifier = (window as any).recaptchaVerifier;
        const result = await signInWithPhoneNumber(auth, `+91${phone}`, appVerifier);
        setConfirmationResult(result);
        toast({ title: "OTP Sent", description: "Please check your phone for the OTP." });
    } catch (error: any) {
         toast({
            variant: "destructive",
            title: "Failed to send OTP",
            description: error.message,
        });
    } finally {
        setIsLoading(false);
    }
  }

   const handleVerifyOtp = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!confirmationResult) return;
      setIsLoading(true);
      try {
          const userCredential = await confirmationResult.confirm(otp);
          await updateProfile(userCredential.user, { displayName: name });
          toast({ title: "Success", description: "Account created successfully!" });
          router.push("/account");
      } catch (error: any) {
           toast({
              variant: "destructive",
              title: "Sign up Failed",
              description: "Invalid OTP or another issue occurred.",
          });
      } finally {
        setIsLoading(false);
      }
  }

  const handleSocialLogin = async (providerName: "google" | "microsoft") => {
    setIsSocialLoading(providerName);
    const provider = providerName === "google" ? new GoogleAuthProvider() : new OAuthProvider('microsoft.com');

    try {
      await signInWithPopup(auth, provider);
      toast({ title: "Success", description: `Signed up with ${providerName} successfully!`});
      router.push("/account");
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Sign up Failed",
        description: error.message,
      });
    } finally {
      setIsSocialLoading(null);
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] bg-secondary/50 py-12 px-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Create an Account</CardTitle>
          <CardDescription>Join Seva Setu to find trusted professionals.</CardDescription>
        </CardHeader>
        <div id="recaptcha-container"></div>
        <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="email"><Mail className="mr-2"/>Email</TabsTrigger>
                <TabsTrigger value="phone"><Phone className="mr-2"/>Phone</TabsTrigger>
            </TabsList>
            <TabsContent value="email">
              <form onSubmit={handleEmailSignUp}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name-email">Full Name</Label>
                    <Input id="name-email" type="text" placeholder="Jane Doe" required value={name} onChange={(e) => setName(e.target.value)} disabled={isLoading || !!isSocialLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading || !!isSocialLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading || !!isSocialLoading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input id="confirm-password" type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={isLoading || !!isSocialLoading} />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button type="submit" className="w-full" disabled={isLoading || !!isSocialLoading}>
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Button>
                </CardFooter>
              </form>
            </TabsContent>
            <TabsContent value="phone">
               { !confirmationResult ? (
                    <form onSubmit={handlePhoneLogin}>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="name-phone">Full Name</Label>
                                <Input id="name-phone" type="text" placeholder="Jane Doe" required value={name} onChange={(e) => setName(e.target.value)} disabled={isLoading}/>
                             </div>
                             <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <div className="flex items-center gap-2">
                                    <span className="p-2 border rounded-md bg-muted">+91</span>
                                    <Input id="phone" type="tel" placeholder="Your 10-digit number" required value={phone} onChange={(e) => setPhone(e.target.value)} disabled={isLoading}/>
                                </div>
                             </div>
                        </CardContent>
                         <CardFooter>
                            <Button type="submit" className="w-full" disabled={isLoading || phone.length !== 10 || name.length === 0}>
                              {isLoading ? "Sending OTP..." : "Send OTP"}
                            </Button>
                         </CardFooter>
                    </form>
                 ) : (
                    <form onSubmit={handleVerifyOtp}>
                        <CardContent className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="otp">Enter OTP</Label>
                                <Input id="otp" type="text" placeholder="6-digit code" required value={otp} onChange={(e) => setOtp(e.target.value)} disabled={isLoading}/>
                             </div>
                        </CardContent>
                         <CardFooter className="flex-col gap-2">
                            <Button type="submit" className="w-full" disabled={isLoading || otp.length !== 6}>
                              {isLoading ? "Verifying..." : "Verify OTP & Sign Up"}
                            </Button>
                            <Button variant="link" onClick={() => setConfirmationResult(null)}>
                                Back
                            </Button>
                         </CardFooter>
                    </form>
                 )}
            </TabsContent>
        </Tabs>
        
        <div className="px-6 pb-6">
            <div className="relative my-4">
                <Separator />
                <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-card px-2 text-sm text-muted-foreground">OR</span>
            </div>

            <div className="space-y-2">
                <Button variant="outline" className="w-full" onClick={() => handleSocialLogin("google")} disabled={!!isSocialLoading}>
                    {isSocialLoading === "google" ? <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div> : <GoogleIcon />}
                    Continue with Google
                </Button>
                <Button variant="outline" className="w-full" onClick={() => handleSocialLogin("microsoft")} disabled={!!isSocialLoading}>
                    {isSocialLoading === "microsoft" ? <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div> : <MicrosoftIcon />}
                    Continue with Microsoft
                </Button>
            </div>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Log In
              </Link>
            </div>
        </div>

      </Card>
    </div>
  )
}

    