import { useState } from "react";
import { useVerifyAadhaar } from "@/hooks/use-auth";
import { Loader2, Fingerprint, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/Navbar";
import { useLocation } from "wouter";

export default function VerifyIdentity() {
  const [aadhaar, setAadhaar] = useState("");
  const verifyAadhaarMutation = useVerifyAadhaar();
  const [_, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyAadhaarMutation.mutate(aadhaar);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4FF]">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl">
          <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl shadow-blue-900/5 overflow-hidden flex flex-col md:flex-row">
            <div className="p-8 sm:p-12 flex-1">
              <div className="mb-10">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#2B3481] mb-2">Verify your Identity</h1>
                <p className="text-slate-500">Enter your Aadhaar or VID number to proceed</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <div className="flex border-2 border-[#C1C4FF] rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-primary/10 transition-all items-center px-4">
                    <Fingerprint className="w-6 h-6 text-orange-400" />
                    <Input 
                      id="aadhaar" 
                      value={aadhaar}
                      onChange={(e) => setAadhaar(e.target.value)}
                      placeholder="Enter your Aadhaar or VID"
                      required
                      className="border-0 h-14 focus-visible:ring-0 text-lg font-medium tracking-widest pl-4"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400">
                    We will send an OTP on the number associated with the Aadhaar/VID entered above
                  </p>
                </div>

                <div className="space-y-4">
                  <button 
                    type="submit" 
                    disabled={verifyAadhaarMutation.isPending}
                    className="w-full h-14 rounded-xl bg-[#C1C4FF] text-[#5B5FC7] font-bold text-lg hover:bg-[#B1B4FF] transition-all disabled:opacity-70 flex items-center justify-center shadow-lg shadow-blue-900/5"
                  >
                    {verifyAadhaarMutation.isPending ? <Loader2 className="animate-spin" /> : "Verify"}
                  </button>
                  
                  <button 
                    type="button"
                    onClick={() => setLocation("/dashboard")}
                    className="w-full text-slate-400 font-bold hover:text-slate-600 transition-colors py-2"
                  >
                    Skip for now
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-[#F8F9FF] p-8 sm:p-12 w-full md:w-80 border-t md:border-t-0 md:border-l border-slate-100">
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-[#2B3481]">Benefits of verification</h3>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Access to authentic documents.",
                  "Enhance security & additional login options.",
                  "Secure your digital assets by assigning a nominee in DigiLocker.",
                  "eSign your documents stored in DigiLocker Drive"
                ].map((text, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
