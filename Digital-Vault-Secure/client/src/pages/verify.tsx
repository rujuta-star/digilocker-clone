import { useRoute } from "wouter";
import { Navbar } from "@/components/Navbar";
import { useVerifyDocument } from "@/hooks/use-documents";
import { format } from "date-fns";
import { ShieldCheck, XCircle, FileText, CheckCircle2, User, Calendar, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Verify() {
  const [match, params] = useRoute("/verify/:id");
  const verificationId = params?.id || "";
  
  const { data: doc, isLoading, isError } = useVerifyDocument(verificationId);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-lg">
          {isLoading ? (
            <div className="bg-card rounded-3xl p-12 text-center border border-border shadow-xl flex flex-col items-center justify-center">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <h2 className="text-xl font-bold">Verifying Document...</h2>
              <p className="text-muted-foreground mt-2">Checking cryptographic signatures</p>
            </div>
          ) : isError || !doc ? (
            <div className="bg-card rounded-3xl p-12 text-center border border-red-100 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-2 bg-red-500" />
              <div className="w-20 h-20 rounded-full bg-red-100 text-red-500 flex items-center justify-center mb-6">
                <XCircle className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Verification Failed</h2>
              <p className="text-muted-foreground mb-8">
                This document is either invalid, not found, or has been revoked by the issuer.
              </p>
              <Link href="/" className="text-primary font-semibold hover:underline">
                Return to Home
              </Link>
            </div>
          ) : (
            <div className="bg-card rounded-3xl p-8 sm:p-12 text-center border border-green-100 shadow-xl shadow-green-900/5 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-2 bg-green-500" />
              
              <div className="w-24 h-24 rounded-full bg-green-50 border-8 border-white shadow-inner text-green-500 flex items-center justify-center mb-6 relative z-10">
                <ShieldCheck className="w-12 h-12" />
                <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center border-4 border-white">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-foreground mb-2">Authentic Document</h2>
              <p className="text-green-600 font-medium mb-8 bg-green-50 px-4 py-1.5 rounded-full text-sm">
                Successfully verified against blockchain records
              </p>
              
              <div className="w-full bg-secondary/50 rounded-2xl p-6 text-left space-y-4">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Document Name</p>
                    <p className="font-semibold text-foreground text-lg">{doc.name}</p>
                  </div>
                </div>
                
                <div className="h-px w-full bg-border/50" />
                
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Issued To</p>
                    <p className="font-medium text-foreground">{doc.ownerName}</p>
                  </div>
                </div>
                
                <div className="h-px w-full bg-border/50" />
                
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Issue Date</p>
                    <p className="font-medium text-foreground">
                      {doc.uploadDate ? format(new Date(doc.uploadDate), "MMMM do, yyyy") : "Unknown"}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 text-xs text-muted-foreground font-mono bg-muted px-4 py-2 rounded-lg break-all">
                ID: {doc.verificationId}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
