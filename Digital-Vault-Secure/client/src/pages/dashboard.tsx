import { useState, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { useDocuments, useUploadDocument, useDeleteDocument } from "@/hooks/use-documents";
import { format } from "date-fns";
import QRCode from "react-qr-code";
import { 
  FileText, Upload, Trash2, QrCode, 
  CheckCircle2, Clock, XCircle, File, Plus
} from "lucide-react";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { data: documents, isLoading } = useDocuments();
  const uploadMutation = useUploadDocument();
  const deleteMutation = useDeleteDocument();
  
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [docName, setDocName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName || !fileInputRef.current?.files?.[0]) return;
    
    const formData = new FormData();
    formData.append("name", docName);
    formData.append("file", fileInputRef.current.files[0]);
    
    uploadMutation.mutate(formData, {
      onSuccess: () => {
        setIsUploadOpen(false);
        setDocName("");
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200"><CheckCircle2 className="w-3.5 h-3.5" /> Verified</span>;
      case "rejected":
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200"><XCircle className="w-3.5 h-3.5" /> Rejected</span>;
      default:
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200"><Clock className="w-3.5 h-3.5" /> Pending</span>;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Documents</h1>
            <p className="text-muted-foreground mt-1">Manage and verify your uploaded credentials.</p>
          </div>
          
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 rounded-xl h-11 px-6 shadow-md" size="lg">
                <Upload className="w-4 h-4" /> Upload Document
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl">Upload New Document</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpload} className="space-y-6 mt-4">
                <div className="space-y-2">
                  <Label>Document Name</Label>
                  <Input 
                    value={docName} 
                    onChange={e => setDocName(e.target.value)} 
                    placeholder="e.g. High School Transcript" 
                    required 
                    className="h-11 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label>File</Label>
                  <Input 
                    type="file" 
                    ref={fileInputRef} 
                    required 
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 h-14 pt-2.5 cursor-pointer rounded-xl"
                  />
                </div>
                <div className="pt-2">
                  <Button 
                    type="submit" 
                    disabled={uploadMutation.isPending} 
                    className="w-full h-11 rounded-xl"
                  >
                    {uploadMutation.isPending ? "Uploading..." : "Submit for Verification"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-48 rounded-2xl bg-muted/50 animate-pulse border border-border" />
            ))}
          </div>
        ) : !documents?.length ? (
          <div className="text-center py-24 bg-card rounded-3xl border border-border/50 shadow-sm">
            <div className="w-16 h-16 bg-secondary text-muted-foreground rounded-2xl flex items-center justify-center mx-auto mb-4">
              <File className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">No documents yet</h3>
            <p className="text-muted-foreground max-w-sm mx-auto mb-6">
              Upload your first document to get it verified and generate a secure shareable QR code.
            </p>
            <Button onClick={() => setIsUploadOpen(true)} variant="outline" className="gap-2 rounded-xl">
              <Plus className="w-4 h-4" /> Upload Now
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc: any) => (
              <div key={doc.id} className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow relative group flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  {getStatusBadge(doc.status)}
                </div>
                
                <h3 className="font-bold text-lg mb-1 truncate" title={doc.name}>{doc.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Uploaded {doc.uploadDate ? format(new Date(doc.uploadDate), "MMM d, yyyy") : "Unknown"}
                </p>
                
                <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                  {doc.status === "verified" ? (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="flex-1 bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800 border-none rounded-xl gap-2">
                          <QrCode className="w-4 h-4" /> View QR
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-sm rounded-2xl text-center flex flex-col items-center py-10">
                        <DialogHeader className="mb-4">
                          <DialogTitle className="text-2xl">Verification QR</DialogTitle>
                        </DialogHeader>
                        <div className="bg-white p-4 rounded-2xl shadow-sm border">
                          <QRCode 
                            value={`${window.location.origin}/verify/${doc.verificationId}`} 
                            size={200}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground mt-6 px-4">
                          Scan this code to view the public verification page for <span className="font-bold text-foreground">{doc.name}</span>.
                        </p>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <div className="flex-1 text-sm text-muted-foreground text-center bg-secondary py-2 rounded-xl font-medium">
                      Verification Pending
                    </div>
                  )}
                  
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl"
                    onClick={() => {
                      if (confirm("Delete this document forever?")) {
                        deleteMutation.mutate(doc.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
