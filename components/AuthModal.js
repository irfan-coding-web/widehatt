"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";

export function AuthModal({ isOpen, onClose }) {
  const supabase = createClient();
  const [isLoading, setIsLoading] = useState(null);

  const handleLogin = async (provider) => {
    setIsLoading(provider);
    const { origin } = window.location;
    
    const { error } = await supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: `${origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Auth error:", error.message);
      setIsLoading(null);
    }
  };

  return (
    // FIX: Ensure onOpenChange correctly triggers the onClose function
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white border-none shadow-2xl p-8 outline-none">
        <DialogHeader className="flex flex-col items-center text-center">
          
          
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Sign In to WideHatt
          </DialogTitle>
          <DialogDescription className="text-gray-500 mt-2 text-base">
            Analyze contracts in seconds not hours. Choose a sign-in method below to get started.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-6">
          <Button
            variant="ghost"
            disabled={isLoading !== null}
            className="w-full py-6 border border-gray-300 bg-white hover:!bg-gray-300 hover:text-black transition-all duration-200 flex items-center justify-center gap-3 relative"
            onClick={() => handleLogin('google')}
          >
            {isLoading === 'google' ? (
              <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
            ) : (
              <svg viewBox="0 0 48 48" className="h-5 w-5">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.72 1.22 9.22 3.62l6.9-6.9C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l8.01 6.22C12.41 13.09 17.76 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.5 24c0-1.64-.15-3.22-.43-4.76H24v9.02h12.7c-.55 2.96-2.2 5.47-4.67 7.18l7.17 5.56C43.53 36.84 46.5 30.98 46.5 24z" />
                <path fill="#FBBC05" d="M10.57 28.94A14.5 14.5 0 0 1 9.5 24c0-1.72.3-3.38 1.07-4.94l-8.01-6.22A23.97 23.97 0 0 0 0 24c0 3.88.93 7.56 2.56 10.78l8.01-6.22z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.9-2.14 15.86-5.82l-7.17-5.56c-2 1.34-4.56 2.13-8.69 2.13-6.24 0-11.59-3.59-13.43-8.94l-8.01 6.22C6.51 42.62 14.62 48 24 48z" />
              </svg>
            )}
            <span className="font-semibold text-gray-700">Continue with Google</span>
          </Button>

          <Button
            variant="ghost"
            disabled={isLoading !== null}
            className="w-full py-6 border border-gray-300 bg-white hover:!bg-gray-300 hover:text-black transition-all duration-200 flex items-center justify-center gap-3 relative"
            onClick={() => handleLogin('github')}
          >
            {isLoading === 'github' ? (
              <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
            ) : (
              <svg viewBox="0 0 24 24"  className="h-5 w-5">
                <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.47-2.38 1.236-3.22-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.874.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.624-5.48 5.92.43.37.823 1.096.823 2.21 0 1.596-.014 2.88-.014 3.27 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12z" />
              </svg>
            )}
            <span className="font-semibold text-gray-700">Continue with GitHub</span>
          </Button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
            Securely encrypted by Supabase
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}