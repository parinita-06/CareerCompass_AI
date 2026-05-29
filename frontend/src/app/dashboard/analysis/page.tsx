"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader } from "lucide-react";

export default function AnalysisRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard?tab=analysis");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#070b13] flex flex-col items-center justify-center font-sans antialiased text-slate-100">
      <div className="flex flex-col items-center gap-3">
        <Loader className="h-8 w-8 text-indigo-500 animate-spin" />
        <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">Loading Skill Analysis...</span>
      </div>
    </div>
  );
}
