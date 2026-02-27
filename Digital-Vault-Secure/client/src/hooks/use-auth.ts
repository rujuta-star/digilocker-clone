import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

export function useAuth() {
  const [_, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: user, isLoading, error } = useQuery({
    queryKey: [api.auth.me.path],
    queryFn: async () => {
      const token = localStorage.getItem("jwt_token");
      if (!token) return null;
      
      const res = await fetch(api.auth.me.path, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem("jwt_token");
        }
        return null;
      }
      return await res.json();
    },
    retry: false,
  });

  const logout = () => {
    localStorage.removeItem("jwt_token");
    queryClient.setQueryData([api.auth.me.path], null);
    queryClient.clear();
    setLocation("/login");
  };

  return { user, isLoading, error, logout };
}

export function useSendOtp() {
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (mobile: string) => {
      await apiRequest("POST", api.auth.sendOtp.path, { mobile });
    },
    onSuccess: () => {
      toast({ title: "OTP Sent", description: "Use 123456 as your mock OTP." });
    },
    onError: (err: Error) => {
      toast({ title: "Failed", description: err.message, variant: "destructive" });
    }
  });
}

export function useVerifyOtp() {
  const { toast } = useToast();
  const [_, setLocation] = useLocation();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { mobile: string; code: string }) => {
      const res = await apiRequest("POST", api.auth.verifyOtp.path, data);
      return await res.json();
    },
    onSuccess: (data) => {
      localStorage.setItem("jwt_token", data.token);
      queryClient.setQueryData([api.auth.me.path], data.user);
      toast({ title: "Welcome", description: "Successfully verified." });
      if (!data.user.aadhaar) {
        setLocation("/verify-identity");
      } else {
        setLocation("/dashboard");
      }
    },
    onError: (err: Error) => {
      toast({ title: "Verification failed", description: "Invalid OTP.", variant: "destructive" });
    }
  });
}

export function useVerifyAadhaar() {
  const { toast } = useToast();
  const [_, setLocation] = useLocation();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (aadhaar: string) => {
      await apiRequest("POST", api.auth.verifyAadhaar.path, { aadhaar });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.auth.me.path] });
      toast({ title: "Identity Verified", description: "Your Aadhaar has been linked." });
      setLocation("/dashboard");
    },
    onError: (err: Error) => {
      toast({ title: "Verification failed", description: err.message, variant: "destructive" });
    }
  });
}

export function useLogin() {
  const { toast } = useToast();
  const [_, setLocation] = useLocation();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: z.infer<typeof api.auth.login.input>) => {
      const res = await apiRequest("POST", api.auth.login.path, data);
      return await res.json();
    },
    onSuccess: (data) => {
      localStorage.setItem("jwt_token", data.token);
      queryClient.setQueryData([api.auth.me.path], data.user);
      
      toast({ title: "Welcome back", description: "Successfully logged in." });
      
      if (data.user.role === "admin") {
        setLocation("/admin");
      } else {
        setLocation("/dashboard");
      }
    },
    onError: (err: Error) => {
      let msg = "Invalid credentials";
      try {
        const parsed = JSON.parse(err.message);
        if (parsed.message) msg = parsed.message;
      } catch(e) {}
      toast({ title: "Login failed", description: msg, variant: "destructive" });
    }
  });
}

export function useRegister() {
  const { toast } = useToast();
  const [_, setLocation] = useLocation();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: z.infer<typeof api.auth.register.input>) => {
      const res = await apiRequest("POST", api.auth.register.path, data);
      return await res.json();
    },
    onSuccess: (data) => {
      localStorage.setItem("jwt_token", data.token);
      queryClient.setQueryData([api.auth.me.path], data.user);
      
      toast({ title: "Account created", description: "Welcome to the platform!" });
      setLocation("/dashboard");
    },
    onError: (err: Error) => {
      let msg = "Registration failed";
      try {
        const parsed = JSON.parse(err.message);
        if (parsed.message) msg = parsed.message;
      } catch(e) {}
      toast({ title: "Registration failed", description: msg, variant: "destructive" });
    }
  });
}
