"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--hintro-bg-primary)]">
      <div className="w-full max-w-[400px] px-[var(--spacing-xl)]">

        <h1 className="mb-8 text-center text-2xl font-bold text-[var(--color-base-black)]">
          Login
        </h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="login-email"
              className="text-sm font-medium text-[var(--color-base-black)]"
            >
              Email
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                <Mail className="h-4 w-4 text-[var(--hintro-fg-quinary)]" />
              </div>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Example@email.com"
                className="h-11 w-full rounded-[var(--radius-md)] bg-[var(--hintro-bg-primary-hover)] pl-10 pr-4 text-sm text-[var(--hintro-text-secondary)] placeholder:text-[var(--hintro-fg-quinary)] outline-none focus:ring-1 focus:ring-[var(--hintro-border-primary)]"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="login-password"
              className="text-sm font-medium text-[var(--color-base-black)]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-[var(--radius-md)] bg-[var(--hintro-bg-primary-hover)] pl-4 pr-10 text-sm text-[var(--hintro-text-secondary)] placeholder:text-[var(--hintro-fg-quinary)] outline-none focus:ring-1 focus:ring-[var(--hintro-border-primary)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-[var(--hintro-fg-quinary)]" />
                ) : (
                  <Eye className="h-4 w-4 text-[var(--hintro-fg-quinary)]" />
                )}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="mt-2 h-11 w-full rounded-[var(--radius-md)] bg-[var(--color-base-black)] text-sm font-semibold text-[var(--color-base-white)] transition-opacity hover:opacity-90 cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
