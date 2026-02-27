import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Shield, FileCheck, QrCode, ArrowRight, Smartphone, Landmark, GraduationCap, HeartPulse, Bus, Building2, Briefcase, Trophy, ChevronRight } from "lucide-react";

const categories = [
  { title: "Identity Documents", icon: Shield, color: "text-blue-500", bg: "bg-blue-50" },
  { title: "Education and Learning", icon: GraduationCap, color: "text-amber-500", bg: "bg-amber-50" },
  { title: "Health and Wellness", icon: HeartPulse, color: "text-cyan-500", bg: "bg-cyan-50" },
  { title: "Transport & Infrastructure", icon: Bus, color: "text-rose-500", bg: "bg-rose-50" },
  { title: "Government & Public Sector", icon: Landmark, color: "text-indigo-500", bg: "bg-indigo-50" },
  { title: "Skill & Vocational Training", icon: Building2, color: "text-emerald-500", bg: "bg-emerald-50" },
  { title: "Industry & Private Sector", icon: Briefcase, color: "text-orange-500", bg: "bg-orange-50" },
  { title: "Sports & Culture", icon: Trophy, color: "text-sky-500", bg: "bg-sky-50" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F9FAFF] flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-[#1D4ED8] rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
              {/* Abstract decorative elements */}
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400/20 via-transparent to-transparent pointer-events-none" />
              
              <div className="md:max-w-[60%] z-10 text-center md:text-left">
                <h2 className="text-xl md:text-2xl font-semibold mb-4 opacity-90">NeGD Achieves Pan-India Integration</h2>
                <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                  of 2,000 e-Services of Government Departments
                </h1>
                <p className="text-lg md:text-xl font-medium opacity-80 mb-8 border-t border-white/20 pt-6">
                  on DigiLocker and e-District Platforms
                </p>
                
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <Link href="/register">
                    <button className="bg-white text-[#1D4ED8] hover:bg-blue-50 px-8 py-3 rounded-full font-bold transition-all shadow-lg">
                      Get Started
                    </button>
                  </Link>
                  <button className="bg-transparent border border-white/30 hover:bg-white/10 px-8 py-3 rounded-full font-bold transition-all">
                    Explore Now
                  </button>
                </div>
              </div>

              <div className="mt-12 md:mt-0 relative z-10 flex justify-center items-center">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-3xl border border-white/20 shadow-2xl">
                  <img 
                    src="https://www.digilocker.gov.in/assets/img/hero-mobile.png" 
                    alt="Mobile App" 
                    className="h-64 md:h-80 w-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-12 bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-primary font-bold text-lg uppercase tracking-widest mb-2 block">Explore</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2B3481]">Documents by Categories</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`${cat.bg} p-3 rounded-xl ${cat.color} group-hover:scale-110 transition-transform`}>
                      <cat.icon className="w-6 h-6" />
                    </div>
                    <span className="font-semibold text-slate-700">{cat.title}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
            
            <div className="mt-10 text-center">
              <button className="text-primary font-bold border-2 border-primary/20 hover:border-primary px-8 py-2 rounded-xl transition-all">
                More Categories
              </button>
            </div>
          </div>
        </section>

        {/* Status/Banner Section */}
        <section className="py-16 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="md:max-w-lg">
                 <h2 className="text-3xl font-bold text-[#2B3481] mb-6">New in DigiLocker</h2>
                 <p className="text-slate-600 leading-relaxed mb-8">
                   DigiLocker is a secure cloud-based platform for storage, sharing and verification of documents & certificates.
                 </p>
                 <div className="grid grid-cols-2 gap-4">
                   <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                     <span className="block text-2xl font-bold text-primary">150M+</span>
                     <span className="text-sm text-slate-500">Registered Users</span>
                   </div>
                   <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                     <span className="block text-2xl font-bold text-primary">5B+</span>
                     <span className="text-sm text-slate-500">Issued Documents</span>
                   </div>
                 </div>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto">
                 <div className="bg-[#5B5FC7] p-6 rounded-2xl text-white shadow-lg">
                   <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-4">
                     <Landmark className="w-5 h-5" />
                   </div>
                   <h3 className="font-bold text-lg mb-1">Government of India</h3>
                   <p className="text-sm opacity-80 mb-4">Official Document Repository</p>
                   <button className="bg-white text-[#5B5FC7] text-xs font-bold px-4 py-2 rounded-lg">Available Now</button>
                 </div>
                 <div className="bg-[#1D4ED8] p-6 rounded-2xl text-white shadow-lg">
                   <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-4">
                     <GraduationCap className="w-5 h-5" />
                   </div>
                   <h3 className="font-bold text-lg mb-1">Education Boards</h3>
                   <p className="text-sm opacity-80 mb-4">Marksheets & Certificates</p>
                   <button className="bg-white text-[#1D4ED8] text-xs font-bold px-4 py-2 rounded-lg">Available Now</button>
                 </div>
               </div>
             </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src="https://www.digilocker.gov.in/assets/img/digilocker-logo-white.png" alt="DigiLocker" className="h-10 invert opacity-80" />
              <span className="text-xl font-bold text-white">DigiLocker</span>
            </div>
            <p className="max-w-sm mb-6">
              DigiLocker is a flagship initiative of Ministry of Electronics & IT (MeitY) under Digital India programme.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
