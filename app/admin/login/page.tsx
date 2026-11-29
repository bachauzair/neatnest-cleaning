"use client";

import { useState } from "react";
import { authenticate } from "../../actions/admin";
import Link from "next/link";
import Logo from "../../components/Logo";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const response = await authenticate(formData);
    
    if (response?.error) {
      setError(response.error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4">
      <div className="mb-8">
        <Logo />
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-warm-200 p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Admin Demo Login</h1>
          <p className="text-ink-600 text-sm">
            Sign in to view and manage demo enquiries.
          </p>
          <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-xs rounded border border-blue-100 text-left">
            <strong>Demo Credentials:</strong><br/>
            Username: admin<br/>
            Password: demo-password-123
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded text-sm mb-6 border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="form-label">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="form-input"
              autoComplete="username"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="form-input"
              autoComplete="current-password"
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-teal-700 hover:underline">
            ← Return to main site
          </Link>
        </div>
      </div>
    </div>
  );
}
