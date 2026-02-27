import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useDocuments, useUpdateDocumentStatus } from "@/hooks/use-documents";
import { useUsers } from "@/hooks/use-users";
import { format } from "date-fns";
import { FileText, CheckCircle2, XCircle, Clock, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const [activeTab, setActiveTab] = useState<"docs" | "users">("docs");
  const { data: documents, isLoading: docsLoading } = useDocuments();
  const { data: users, isLoading: usersLoading } = useUsers();
  const updateStatus = useUpdateDocumentStatus();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage users and review document verification requests.</p>
        </div>

        <div className="flex border-b border-border mb-8">
          <button 
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'docs' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab("docs")}
          >
            Review Documents
          </button>
          <button 
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'users' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            onClick={() => setActiveTab("users")}
          >
            Registered Users
          </button>
        </div>

        {activeTab === "docs" && (
          <div className="bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
            {docsLoading ? (
              <div className="p-10 text-center text-muted-foreground animate-pulse">Loading documents...</div>
            ) : documents?.length === 0 ? (
              <div className="p-10 text-center text-muted-foreground">No documents found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-secondary/50 text-muted-foreground font-medium border-b border-border/50">
                    <tr>
                      <th className="px-6 py-4 rounded-tl-2xl">Document</th>
                      <th className="px-6 py-4">Uploaded</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right rounded-tr-2xl">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {documents?.map((doc: any) => (
                      <tr key={doc.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-primary/10 text-primary flex items-center justify-center shrink-0">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="font-semibold text-foreground">{doc.name}</div>
                              <div className="text-xs text-muted-foreground">User ID: {doc.ownerId}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {doc.uploadDate ? format(new Date(doc.uploadDate), "MMM d, yyyy") : "-"}
                        </td>
                        <td className="px-6 py-4">
                          {doc.status === "verified" && <span className="inline-flex items-center gap-1 text-green-600 bg-green-50 px-2.5 py-1 rounded-full font-medium"><CheckCircle2 className="w-3.5 h-3.5" /> Verified</span>}
                          {doc.status === "pending" && <span className="inline-flex items-center gap-1 text-yellow-600 bg-yellow-50 px-2.5 py-1 rounded-full font-medium"><Clock className="w-3.5 h-3.5" /> Pending</span>}
                          {doc.status === "rejected" && <span className="inline-flex items-center gap-1 text-red-600 bg-red-50 px-2.5 py-1 rounded-full font-medium"><XCircle className="w-3.5 h-3.5" /> Rejected</span>}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button 
                              size="sm" 
                              variant={doc.status === "verified" ? "secondary" : "outline"}
                              className={doc.status === "pending" ? "hover:bg-green-50 hover:text-green-700 hover:border-green-200" : ""}
                              disabled={doc.status === "verified" || updateStatus.isPending}
                              onClick={() => updateStatus.mutate({ id: doc.id, status: "verified" })}
                            >
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant={doc.status === "rejected" ? "secondary" : "outline"}
                              className={doc.status === "pending" ? "hover:bg-red-50 hover:text-red-700 hover:border-red-200" : ""}
                              disabled={doc.status === "rejected" || updateStatus.isPending}
                              onClick={() => updateStatus.mutate({ id: doc.id, status: "rejected" })}
                            >
                              Reject
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
            {usersLoading ? (
              <div className="p-10 text-center text-muted-foreground animate-pulse">Loading users...</div>
            ) : users?.length === 0 ? (
              <div className="p-10 text-center text-muted-foreground">No users found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-secondary/50 text-muted-foreground font-medium border-b border-border/50">
                    <tr>
                      <th className="px-6 py-4 rounded-tl-2xl">ID</th>
                      <th className="px-6 py-4">Username</th>
                      <th className="px-6 py-4 rounded-tr-2xl">Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {users?.map((u: any) => (
                      <tr key={u.id} className="hover:bg-secondary/20 transition-colors">
                        <td className="px-6 py-4 text-muted-foreground font-mono">{u.id}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                              <UserIcon className="w-4 h-4" />
                            </div>
                            <div className="font-semibold text-foreground">{u.username}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium uppercase tracking-wider ${
                            u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
