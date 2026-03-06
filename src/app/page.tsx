"use client";

import Link from "next/link";
import { useState } from "react";

const features = [
  {
    title: "Track inventory",
    description: "Add and manage CPUs, GPUs, RAM, storage, and more in one place.",
    icon: BoxIcon,
    color: "from-indigo-500/20 to-violet-500/20",
    border: "hover:border-indigo-400/50",
  },
  {
    title: "Categories & search",
    description: "Filter by category and find products instantly with search.",
    icon: SearchIcon,
    color: "from-emerald-500/20 to-teal-500/20",
    border: "hover:border-emerald-400/50",
  },
  {
    title: "Low stock alerts",
    description: "See at a glance which items need restocking.",
    icon: AlertIcon,
    color: "from-amber-500/20 to-orange-500/20",
    border: "hover:border-amber-400/50",
  },
];

export default function LandingPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(99,102,241,0.25),transparent)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <header className="relative z-10 flex items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20">
            <BoxIcon className="h-5 w-5 text-indigo-400" />
          </div>
          <span className="font-semibold tracking-tight text-white">StockFlow</span>
        </Link>
        <Link
          href="/dashboard"
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          Dashboard
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6 pb-24 pt-16 md:pt-24">
        <section className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Hardware inventory,
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              simplified
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">
            Manage CPUs, GPUs, RAM, and all your computer hardware in one dashboard. Add, edit, and track stock with ease.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-400 hover:shadow-indigo-500/40"
            >
              Open Dashboard
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3.5 text-base font-medium text-slate-300 transition-colors hover:border-slate-500 hover:bg-white/5 hover:text-white"
            >
              See features
            </a>
          </div>
        </section>

        <section id="features" className="mt-24 md:mt-32">
          <h2 className="text-center text-2xl font-semibold text-white md:text-3xl">
            Everything you need to manage stock
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-slate-400">
            A focused tool for tracking computer hardware inventory—no clutter, no complexity.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6 backdrop-blur transition-all duration-300 ${feature.border} ${
                  hoveredCard === i ? "scale-[1.02] shadow-xl shadow-indigo-500/5" : ""
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300 ${feature.color} ${hoveredCard === i ? "opacity-100" : ""}`}
                  aria-hidden
                />
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
                    <feature.icon className="h-6 w-6 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 text-center">
          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/30 px-6 py-12 md:py-16">
            <h2 className="text-xl font-semibold text-white md:text-2xl">
              Ready to get started?
            </h2>
            <p className="mt-2 text-slate-400">
              Open the dashboard and add your first product in seconds.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-400"
            >
              Open Dashboard
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/50 px-6 py-6 text-center text-sm text-slate-500">
        StockFlow — Hardware inventory for your team
      </footer>
    </div>
  );
}

function BoxIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}
