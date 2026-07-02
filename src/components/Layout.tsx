import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function Layout({ children, title, subtitle }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {title && (
          <header className="mb-12 animate-fade-in-up">
            <div className="space-y-3">
              <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                {title}
              </h1>
              {subtitle && (
                <p className="text-lg text-slate-600 max-w-2xl font-medium">{subtitle}</p>
              )}
            </div>
          </header>
        )}
        <main className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
