"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Compass, 
  Brain, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Activity, 
  Loader, 
  Wrench, 
  Search, 
  Palette, 
  Users, 
  Briefcase, 
  FolderLock
} from "lucide-react";

const BACKEND_URL = "http://localhost:8000";

interface Option {
  text: string;
  type: "R" | "I" | "A" | "S" | "E" | "C";
  category: string;
}

interface Question {
  id: number;
  text: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "In your free time, which activity appeals to you the most?",
    options: [
      { text: "Assembling a DIY electronics kit or repairing a gadget", type: "R", category: "Realistic (Doer)" },
      { text: "Reading articles about scientific discoveries or coding algorithms", type: "I", category: "Investigative (Thinker)" },
      { text: "Sketching illustrations, writing stories, or editing digital graphics", type: "A", category: "Artistic (Creator)" },
      { text: "Volunteering for a community service project or helping friends study", type: "S", category: "Social (Helper)" },
      { text: "Brainstorming a startup concept or reading about investment strategies", type: "E", category: "Enterprising (Persuader)" },
      { text: "Organizing your personal files, budget spreadsheets, or calendar", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 2,
    text: "You are given a complex puzzle to solve. How do you approach it?",
    options: [
      { text: "Physically rearrange the parts to see how they fit together", type: "R", category: "Realistic (Doer)" },
      { text: "Formulate a theory and analyze the underlying patterns step-by-step", type: "I", category: "Investigative (Thinker)" },
      { text: "Use a creative, non-traditional approach and follow your intuition", type: "A", category: "Artistic (Creator)" },
      { text: "Ask others for their opinions and work on it collaboratively", type: "S", category: "Social (Helper)" },
      { text: "Delegate different sections of the puzzle to friends and oversee the goal", type: "E", category: "Enterprising (Persuader)" },
      { text: "Read the instruction manual carefully and categorize the pieces first", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 3,
    text: "Which type of environment makes you feel most energized?",
    options: [
      { text: "A maker space, workshop, or lab with hands-on tools", type: "R", category: "Realistic (Doer)" },
      { text: "A quiet study room, research lab, or data observatory", type: "I", category: "Investigative (Thinker)" },
      { text: "An art studio, design agency, or performance stage", type: "A", category: "Artistic (Creator)" },
      { text: "A classroom, counseling center, or collaborative workshop", type: "S", category: "Social (Helper)" },
      { text: "A board room, startup incubator, or networking event", type: "E", category: "Enterprising (Persuader)" },
      { text: "A structured office, library, or database archive", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 4,
    text: "If you could take any course for fun, which would you choose?",
    options: [
      { text: "Introduction to 3D Printing and Mechanical Systems", type: "R", category: "Realistic (Doer)" },
      { text: "Advanced Analysis of Machine Learning Algorithms", type: "I", category: "Investigative (Thinker)" },
      { text: "Creative Writing and Digital Media Design", type: "A", category: "Artistic (Creator)" },
      { text: "Psychology of Human Relationships and Mentorship", type: "S", category: "Social (Helper)" },
      { text: "Entrepreneurship: Pitching and Scaling Businesses", type: "E", category: "Enterprising (Persuader)" },
      { text: "Information Management and Database Systems", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 5,
    text: "What kind of work challenge do you find most satisfying?",
    options: [
      { text: "Fixing a broken system or building a physical/digital tool", type: "R", category: "Realistic (Doer)" },
      { text: "Debugging a complex logical error or investigating a data trend", type: "I", category: "Investigative (Thinker)" },
      { text: "Creating a unique brand identity or writing a beautiful UI script", type: "A", category: "Artistic (Creator)" },
      { text: "Helping a classmate understand a difficult programming concept", type: "S", category: "Social (Helper)" },
      { text: "Persuading a client or group to adopt your proposed plan", type: "E", category: "Enterprising (Persuader)" },
      { text: "Structuring a chaotic database or setting up a clean folder hierarchy", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 6,
    text: "When working in a team, others value you for your ability to:",
    options: [
      { text: "Do the hands-on building and keep the project running", type: "R", category: "Realistic (Doer)" },
      { text: "Solve tricky analytical problems and research technical challenges", type: "I", category: "Investigative (Thinker)" },
      { text: "Provide out-of-the-box ideas and aesthetic design concepts", type: "A", category: "Artistic (Creator)" },
      { text: "Resolve conflicts and support team members' well-being", type: "S", category: "Social (Helper)" },
      { text: "Motivate the team and keep everyone focused on winning", type: "E", category: "Enterprising (Persuader)" },
      { text: "Keep track of deadlines, documents, and quality standards", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 7,
    text: "Which of these career tasks sounds most exciting to you?",
    options: [
      { text: "Configuring server hardware or building robotic tools", type: "R", category: "Realistic (Doer)" },
      { text: "Developing mathematical models to predict future trends", type: "I", category: "Investigative (Thinker)" },
      { text: "Designing UI animations and layout color palettes", type: "A", category: "Artistic (Creator)" },
      { text: "Training new employees and hosting workshops", type: "S", category: "Social (Helper)" },
      { text: "Negotiating contracts and speaking at public events", type: "E", category: "Enterprising (Persuader)" },
      { text: "Auditing security logs and standardizing system workflows", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 8,
    text: "How do you prefer to receive feedback?",
    options: [
      { text: "Direct demonstration showing how to adjust my technique", type: "R", category: "Realistic (Doer)" },
      { text: "Detailed data reports highlighting performance statistics", type: "I", category: "Investigative (Thinker)" },
      { text: "Constructive critique focusing on my creative style and execution", type: "A", category: "Artistic (Creator)" },
      { text: "A friendly 1-on-1 discussion exploring personal growth", type: "S", category: "Social (Helper)" },
      { text: "Feedback framed around how it impacts project goals and metrics", type: "E", category: "Enterprising (Persuader)" },
      { text: "A checklist of specific improvements against the guidelines", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 9,
    text: "If you were to write a blog post, it would be about:",
    options: [
      { text: "A step-by-step guide to building a smart home device", type: "R", category: "Realistic (Doer)" },
      { text: "An in-depth explanation of how quantum computing works", type: "I", category: "Investigative (Thinker)" },
      { text: "Expressing emotions and storytelling through photography", type: "A", category: "Artistic (Creator)" },
      { text: "The importance of active listening in mental health support", type: "S", category: "Social (Helper)" },
      { text: "How to negotiate a higher salary and close business deals", type: "E", category: "Enterprising (Persuader)" },
      { text: "A guide to optimizing your workspace and productivity tracker", type: "C", category: "Conventional (Organizer)" }
    ]
  },
  {
    id: 10,
    text: "What motivates you the most to finish a difficult task?",
    options: [
      { text: "Seeing a working, tangible product at the very end", type: "R", category: "Realistic (Doer)" },
      { text: "The satisfaction of solving a hard problem and learning why it works", type: "I", category: "Investigative (Thinker)" },
      { text: "Creating something beautiful and self-expressive", type: "A", category: "Artistic (Creator)" },
      { text: "Knowing that my work helped someone or improved their life", type: "S", category: "Social (Helper)" },
      { text: "Receiving recognition, status, or achieving a high-stakes goal", type: "E", category: "Enterprising (Persuader)" },
      { text: "Completing it cleanly and crossing it off my checklist", type: "C", category: "Conventional (Organizer)" }
    ]
  }
];

const CATEGORY_ICONS = {
  R: <Wrench className="h-4 w-4 text-amber-400" />,
  I: <Search className="h-4 w-4 text-cyan-400" />,
  A: <Palette className="h-4 w-4 text-purple-400" />,
  S: <Users className="h-4 w-4 text-emerald-400" />,
  E: <Briefcase className="h-4 w-4 text-indigo-400" />,
  C: <FolderLock className="h-4 w-4 text-rose-400" />
};

export default function AssessmentPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<number | null>(null);
  const [userName, setUserName] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(10).fill(""));
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("career_compass_user");
    if (!userStr) {
      router.push("/login");
      return;
    }
    const user = JSON.parse(userStr);
    setUserId(user.id);
    setUserName(user.name);
  }, [router]);

  const handleSelectOption = (type: "R" | "I" | "A" | "S" | "E" | "C") => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = type;
    setAnswers(newAnswers);

    // Auto advance with tiny premium delay
    if (currentStep < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 250);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1 && answers[currentStep]) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleSubmit = async () => {
    if (answers.some(ans => !ans) || !userId) return;

    setSubmitting(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/assessment/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          answers: answers
        })
      });

      if (!res.ok) {
        throw new Error("Failed to submit assessment answers.");
      }

      const data = await res.json();
      setResults(data);
      setCompleted(true);

      // Synchronize in user's browser local session
      localStorage.setItem("career_compass_assessment", JSON.stringify(data));
      
      // Short delay for the user to celebrate the completion state before redirecting
      setTimeout(() => {
        router.push("/dashboard");
      }, 3500);

    } catch (err) {
      console.error(err);
      alert("Submission error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const activeQuestion = QUESTIONS[currentStep];
  const progressPercent = Math.round(((currentStep + 1) / QUESTIONS.length) * 100);

  if (completed && results) {
    return (
      <div className="min-h-screen bg-[#070b13] text-slate-100 flex items-center justify-center p-4 font-sans selection:bg-indigo-500 selection:text-white antialiased">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

        <div className="w-full max-w-lg bg-slate-900/30 backdrop-blur-md rounded-3xl border border-slate-900 p-8 shadow-2xl relative z-10 flex flex-col items-center text-center gap-6">
          <div className="p-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full shadow-lg shadow-emerald-500/20 animate-bounce">
            <CheckCircle2 className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Assessment Completed!
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              Your career personality archetype has been calculated:
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-extrabold text-lg">
              <Sparkles className="h-5 w-5 animate-pulse" />
              {results.primary_archetype}
            </div>
          </div>

          <div className="w-full border-t border-slate-900 pt-4 flex flex-col gap-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Top Traits Discovered
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              {results.top_personality_traits.map((trait: string) => (
                <span 
                  key={trait} 
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/40 border border-slate-800 text-slate-300"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 mt-2">
            <Loader className="h-5 w-5 text-indigo-500 animate-spin" />
            <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">
              Recalculating Career Recommendation Fits & Redirecting...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl -mr-64 -mt-64 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl -ml-64 -mb-64 pointer-events-none"></div>

      {/* Header */}
      <header className="border-b border-slate-900 bg-[#070b13]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl">
              <Compass className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-base tracking-tight text-white">CareerCompass AI</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Brain className="h-4 w-4 text-indigo-400" />
            Behavioral Profile Onboarding
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-12 flex flex-col justify-center relative z-10">
        
        {/* Progress Card */}
        <div className="mb-8">
          <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
            <span>Question {currentStep + 1} of {QUESTIONS.length}</span>
            <span className="text-indigo-400">{progressPercent}% Completed</span>
          </div>
          <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900/60">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 transition-all duration-300 ease-out" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Question Panel */}
        <div className="bg-slate-900/20 backdrop-blur-md rounded-2xl border border-slate-900 p-6 sm:p-8 flex flex-col gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500"></div>

          <div>
            <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-wider bg-indigo-500/10 px-2.5 py-1 rounded-md">
              Step {currentStep + 1}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-4 leading-snug">
              {activeQuestion.text}
            </h2>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-3.5 mt-2">
            {activeQuestion.options.map((option, index) => {
              const isSelected = answers[currentStep] === option.type;
              return (
                <button
                  key={index}
                  onClick={() => handleSelectOption(option.type)}
                  className={`w-full text-left p-4.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? "bg-indigo-600/15 border-indigo-500/80 shadow-md shadow-indigo-500/5 text-white"
                      : "bg-slate-950/40 border-slate-900 hover:border-slate-800 text-slate-300 hover:text-white hover:bg-slate-950/70"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-6 w-6 rounded-md flex items-center justify-center shrink-0 border text-xs font-semibold ${
                      isSelected
                        ? "bg-indigo-500/20 border-indigo-400 text-indigo-300"
                        : "bg-slate-900 border-slate-800 text-slate-500 group-hover:text-slate-300"
                    }`}>
                      {index + 1}
                    </div>
                    <span className="text-xs sm:text-sm leading-normal">{option.text}</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 pl-3 shrink-0">
                    {CATEGORY_ICONS[option.type]}
                    <span className="text-[9px] font-bold text-slate-500 tracking-wider hidden sm:inline uppercase">
                      {option.category.split(" ")[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Footer */}
          <div className="flex justify-between items-center border-t border-slate-900 pt-6 mt-4">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white border border-slate-900 hover:border-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer bg-slate-950/20"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </button>

            {currentStep === QUESTIONS.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={answers.some(ans => !ans) || submitting}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-emerald-500/10 transition-all cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Profile
                    <CheckCircle2 className="h-4 w-4" />
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!answers[currentStep]}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2 mt-6">
          {QUESTIONS.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentStep
                  ? "w-6 bg-indigo-500"
                  : answers[idx]
                  ? "w-2 bg-indigo-950 border border-indigo-900"
                  : "w-2 bg-slate-900"
              }`}
            ></div>
          ))}
        </div>

      </main>
    </div>
  );
}
