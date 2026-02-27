import { useState } from "react";
import { Link } from "wouter";
import { useRegister } from "@/hooks/use-auth";
import { ShieldCheck, Loader2, KeyRound, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Register() {
  const registerMutation = useRegister();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "admin">("student");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate({ username, password, role });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 group mb-6">
            <div className="bg-primary/10 p-3 rounded-2xl group-hover:bg-primary/20 transition-colors">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Create account</h1>
          <p className="text-muted-foreground mt-2">Start securing your documents today</p>
        </div>

        <div className="bg-card border border-border rounded-3xl p-8 shadow-xl shadow-black/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />
          
          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div className="space-y-2">
              <Label htmlFor="username" className="font-medium">Username</Label>
              <div className="relative">
                <Input 
                  id="username" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  required
                  className="h-12 bg-background border-border/80 focus:border-primary focus:ring-primary/20 rounded-xl pl-10"
                />
                <User className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="font-medium">Password</Label>
              <div className="relative">
                <Input 
                  id="password" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  required
                  className="h-12 bg-background border-border/80 focus:border-primary focus:ring-primary/20 rounded-xl pl-10"
                />
                <KeyRound className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-2 pb-2">
              <Label className="font-medium">Account Type</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  className={`h-11 rounded-xl font-medium border transition-all ${
                    role === "student" 
                      ? "border-primary bg-primary/10 text-primary" 
                      : "border-border bg-background text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole("admin")}
                  className={`h-11 rounded-xl font-medium border transition-all ${
                    role === "admin" 
                      ? "border-primary bg-primary/10 text-primary" 
                      : "border-border bg-background text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={registerMutation.isPending}
              className="w-full h-12 mt-2 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:pointer-events-none shadow-md shadow-primary/20"
            >
              {registerMutation.isPending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Already have an account?{' '}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
