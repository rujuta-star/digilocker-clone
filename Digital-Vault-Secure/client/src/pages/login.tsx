import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useSendOtp, useVerifyOtp } from "@/hooks/use-auth";
import { Loader2, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/Navbar";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

export default function Login() {
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  
  const sendOtpMutation = useSendOtp();
  const verifyOtpMutation = useVerifyOtp();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendOtpMutation.mutateAsync(mobile);
    setStep("otp");
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    verifyOtpMutation.mutate({ mobile, code: otp });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4FF]">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-2xl shadow-blue-900/5 relative overflow-hidden">
            {step === "mobile" ? (
              <>
                <div className="text-center mb-10">
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#2B3481] mb-2">Login or Create Account</h1>
                  <p className="text-slate-500">Enter your mobile number to proceed</p>
                </div>
                
                <form onSubmit={handleSendOtp} className="space-y-6">
                  <div className="flex border-2 border-[#C1C4FF] rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-primary/10 transition-all">
                    <div className="bg-slate-50 border-r border-slate-200 px-4 flex items-center text-slate-500 font-bold text-lg">
                      +91
                    </div>
                    <Input 
                      id="mobile" 
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Mobile number"
                      required
                      className="border-0 h-14 rounded-none focus-visible:ring-0 text-xl font-medium tracking-wider"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={sendOtpMutation.isPending}
                    className="w-full h-14 rounded-xl bg-[#C1C4FF] text-[#5B5FC7] font-bold text-lg hover:bg-[#B1B4FF] transition-all disabled:opacity-70 flex items-center justify-center shadow-lg shadow-blue-900/5"
                  >
                    {sendOtpMutation.isPending ? <Loader2 className="animate-spin" /> : "Continue"}
                  </button>
                </form>
              </>
            ) : (
              <>
                <button onClick={() => setStep("mobile")} className="mb-6 flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-medium">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <div className="text-center mb-8">
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#2B3481] mb-2">Verify OTP</h1>
                  <p className="text-slate-500 text-sm">
                    Please enter One Time Password (OTP) sent on your mobile number (******{mobile.slice(-4)})
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-8 flex flex-col items-center">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={setOtp}
                    className="gap-2"
                  >
                    <InputOTPGroup className="gap-2">
                      {[0,1,2,3,4,5].map(i => (
                        <InputOTPSlot key={i} index={i} className="w-12 h-14 text-xl font-bold border-2 rounded-xl" />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>

                  <div className="w-full space-y-4">
                    <button 
                      type="submit" 
                      disabled={verifyOtpMutation.isPending}
                      className="w-full h-14 rounded-xl bg-[#C1C4FF] text-[#5B5FC7] font-bold text-lg hover:bg-[#B1B4FF] transition-all disabled:opacity-70 flex items-center justify-center shadow-lg shadow-blue-900/5"
                    >
                      {verifyOtpMutation.isPending ? <Loader2 className="animate-spin" /> : "Verify"}
                    </button>
                    <p className="text-center text-sm text-slate-500">
                      Resend OTP in <span className="font-bold text-primary">01:55</span>
                    </p>
                  </div>
                </form>
              </>
            )}

            <div className="mt-8 pt-8 border-t border-slate-100 text-center">
              <p className="text-slate-500 text-sm mb-4">
                Facing trouble? <button className="text-primary font-bold hover:underline">Try using Aadhaar or VID</button>
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs text-slate-400">By continuing, I agree to the</span>
                <button className="text-xs text-primary font-bold hover:underline">Terms of Service</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
