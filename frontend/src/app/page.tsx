"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  Brain,
  Map,
  Activity,
  Sparkles
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased overflow-hidden">

      {/* Background glowing decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl -mr-64 -mt-64 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl -ml-64 -mb-64 pointer-events-none"></div>

      {/* Header */}
      <header className="border-b border-slate-900/60 bg-[#070b13]/60 backdrop-blur-xl relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20">
              <Compass className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
              CareerCompass AI
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-indigo-600/15 cursor-pointer"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center gap-12">

        {/* Sparkle callout */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/40 text-indigo-400 border border-indigo-900/50 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5" />
          AI-Driven Learning Paths
        </div>

        {/* Hero Headlines */}
        <div className="flex flex-col gap-6 max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Chart Your Tech Career Path with{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              AI Precision
            </span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Upload your resume, assess your skills against live target role profiles, check your Employability Index, and generate step-by-step study milestones instantly.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/login"
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-indigo-600/20 text-base group"
          >
            Get Started
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Features Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-16 text-left">

          <div className="bg-slate-900/20 border border-slate-900/80 p-8 rounded-3xl flex flex-col gap-4 hover:border-slate-800 transition-colors shadow-xl">
            <div className="h-12 w-12 rounded-2xl bg-indigo-950/60 border border-indigo-900/40 flex items-center justify-center text-indigo-400">
              <Brain className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">AI Skill Assessment</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Parse transcripts or resumes to map out your core technical footprint. Visualize your missing competencies with real-time updates.
            </p>
          </div>

          <div className="bg-slate-900/20 border border-slate-900/80 p-8 rounded-3xl flex flex-col gap-4 hover:border-slate-800 transition-colors shadow-xl">
            <div className="h-12 w-12 rounded-2xl bg-purple-950/60 border border-purple-900/40 flex items-center justify-center text-purple-400">
              <Map className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Milestone Roadmap</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Receive a sequenced timeline custom-tailored to bridge your gap. Each phase contains resource actions directing you where to study.
            </p>
          </div>

          <div className="bg-slate-900/20 border border-slate-900/80 p-8 rounded-3xl flex flex-col gap-4 hover:border-slate-800 transition-colors shadow-xl">
            <div className="h-12 w-12 rounded-2xl bg-pink-950/60 border border-pink-900/40 flex items-center justify-center text-pink-400">
              <Activity className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Market Intelligence</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Analyze salary metrics, demand projections, and sectors hiring DevOps, Data Scientists, Full Stack Developers, and Product Managers.
            </p>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-[#070b13] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© 2026 CareerCompass AI. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Powered by FastAPI & Next.js</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
