import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { ShieldCheck, LogOut, LayoutDashboard, Settings, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col w-full">
      {/* Government of India Banner */}
      <div className="bg-slate-900 text-white py-1 px-4 sm:px-6 lg:px-8 flex justify-between items-center text-[10px] sm:text-xs">
        <div className="flex items-center gap-2">
          <img src="https://www.digilocker.gov.in/assets/img/indian-flag.png" alt="India Flag" className="h-3 w-4" />
          <span>Government of India</span>
        </div>
        <div className="flex gap-4 items-center">
          <button className="hover:underline">Skip to main content</button>
          <div className="flex gap-2 border-x border-slate-700 px-2">
            <button className="hover:font-bold">A+</button>
            <button className="hover:font-bold">A</button>
            <button className="hover:font-bold">A-</button>
          </div>
          <button className="flex items-center gap-1 hover:underline">
            English <Globe className="h-3 w-3" />
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-border bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <img src="https://www.digilocker.gov.in/assets/img/digilocker-logo.png" alt="DigiLocker" className="h-10 w-auto" />
              <div className="hidden sm:flex flex-col">
                <span className="font-bold text-xl text-[#2B3481]">DigiLocker</span>
                <span className="text-[9px] text-muted-foreground leading-tight">Document Wallet to Empower Citizens</span>
              </div>
            </div>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex items-center gap-4 mr-2">
              <Link href="/" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
                Explore DigiLocker
              </Link>
              <Link href="/" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
                Become a Partner
              </Link>
            </div>

            {!user ? (
              <>
                <Link href="/login">
                  <Button className="bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-full px-6 text-sm font-semibold">
                    Login / Register
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <div className="hidden sm:flex items-center gap-2 mr-4 border-r border-border pr-4">
                  <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center border border-border">
                    <span className="text-xs font-bold text-primary uppercase">
                      {user.username.substring(0, 2)}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold leading-none">{user.username}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{user.role}</span>
                  </div>
                </div>
                
                {user.role === "admin" ? (
                  <Link href="/admin">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Settings className="w-4 h-4" />
                      <span className="hidden sm:inline">Admin Panel</span>
                    </Button>
                  </Link>
                ) : (
                  <Link href="/dashboard">
                    <Button variant="ghost" size="sm" className="gap-2 text-[#2B3481]">
                      <LayoutDashboard className="w-4 h-4" />
                      <span className="hidden sm:inline">Dashboard</span>
                    </Button>
                  </Link>
                )}
                
                <Button variant="outline" size="sm" onClick={() => logout()} className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/5">
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>
    </div>
  );
}
