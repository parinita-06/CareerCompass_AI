"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Compass, 
  User, 
  Award, 
  TrendingUp, 
  Plus, 
  X, 
  CheckCircle2, 
  Brain, 
  Map, 
  ExternalLink, 
  Activity,
  ArrowRight,
  Info,
  CheckCircle,
  HelpCircle,
  UploadCloud,
  FileText,
  Briefcase,
  ChevronRight,
  LineChart,
  DollarSign,
  LogOut,
  Loader,
  Sparkles
} from "lucide-react";

// Mock Fallbacks for roles (8 specialized career paths)
const FALLBACK_ROLES = [
  {
    id: 1,
    role_name: "Frontend Engineer",
    required_skills: ["React", "TypeScript", "Tailwind CSS", "HTML/CSS", "Git", "UI Design"],
    description: "Frontend Engineers design and build modern user interfaces. They ensure responsive layout architectures, modular components design, and seamless interactions across devices."
  },
  {
    id: 2,
    role_name: "Backend Engineer",
    required_skills: ["Python", "FastAPI", "PostgreSQL", "REST APIs", "Docker", "System Design"],
    description: "Backend Engineers architect server-side logics, robust databases integrations, APIs development, and scalable system components architectures."
  },
  {
    id: 3,
    role_name: "DevOps Engineer",
    required_skills: ["Docker", "Kubernetes", "AWS", "CI/CD Pipelines", "Linux", "Git", "Bash"],
    description: "DevOps Engineers manage automation, container orchestration, cloud configurations, deployment cycles, and infrastructure operations reliability."
  },
  {
    id: 4,
    role_name: "Data Scientist",
    required_skills: ["Python", "SQL", "Machine Learning", "Pandas/NumPy", "Statistics", "Data Visualization"],
    description: "Data Scientists analyze complex datasets, build machine learning models, run statistics calculations, and generate predictive data reports."
  },
  {
    id: 5,
    role_name: "Product Manager",
    required_skills: ["Product Strategy", "Agile/Scrum", "Wireframing", "Market Research", "Data Analytics", "Communication"],
    description: "Product Managers guide product life cycles, coordinate features roadmaps, conduct user feedback research, and bridge development to design."
  },
  {
    id: 6,
    role_name: "Data Analyst",
    required_skills: ["SQL", "Excel", "Tableau/PowerBI", "Python", "Data Cleaning", "Business Intelligence"],
    description: "Data Analysts clean information, configure operational metrics dashboards, write reports, and identify structural insights to guide business options."
  },
  {
    id: 7,
    role_name: "Cloud Architect",
    required_skills: ["AWS/GCP", "Terraform", "Networking", "Cloud Security", "System Architecture"],
    description: "Cloud Architects design enterprise cloud networks, configure resource nodes provisioning, manage identity policies, and establish backup recoveries."
  },
  {
    id: 8,
    role_name: "UI/UX Designer",
    required_skills: ["Figma", "Wireframing", "User Research", "Prototyping", "Visual Design", "Interaction Design"],
    description: "UI/UX Designers build application mockups, formulate design systems, construct flow prototypes, and research user layouts behavior."
  }
];

const BACKEND_URL = "http://localhost:8000";

const SAMPLE_JDS: { [key: string]: string } = {
  "Frontend Engineer": "We are looking for a Frontend Engineer proficient in React, TypeScript, and Tailwind CSS to build responsive user interfaces and manage git version control workflows...",
  "Backend Engineer": "Seeking a Backend Engineer experienced in Python, FastAPI, PostgreSQL, REST APIs development, Docker containerization, and robust system design architecture...",
  "DevOps Engineer": "Seeking a DevOps Cloud Engineer experienced in AWS, Docker containers, Kubernetes orchestration, and setting up secure CI/CD deployment pipelines...",
  "Data Scientist": "We are looking for a Data Scientist proficient in Python, SQL, Machine Learning models, Pandas/NumPy analysis, Statistics calculations, and Data Visualization tools...",
  "Product Manager": "We are hiring a Product Manager to drive Product Strategy, lead Agile/Scrum sprints, create wireframes, conduct market research, and leverage data analytics...",
  "Data Analyst": "Seeking a Data Analyst to write advanced SQL queries, build Tableau/PowerBI business intelligence dashboards, perform Excel data cleaning, and write business reports...",
  "Cloud Architect": "We are looking for a Cloud Architect to design secure cloud systems using AWS/GCP, provision resources with Terraform, manage cloud networking, and implement cloud security policies...",
  "UI/UX Designer": "We are seeking a UI/UX Designer skilled in Figma, wireframing, prototyping, user research, visual layout design, and interaction flow designs..."
};

interface Role {
  id: number;
  role_name: string;
  required_skills: string[];
  description: string;
}

interface Milestone {
  step_number: number;
  title: string;
  description: string;
  time_estimate: string;
  resource_urls: string[];
}

interface AnalysisData {
  employability_index: number;
  career_fit_score: number;
  critical_gaps: string[];
  moderate_gaps: string[];
  roadmap_steps: Milestone[];
}

const minMaxScale = (val: number, maxVal: number) => {
  return Math.max(0, Math.min(1, val / maxVal));
};

export default function DashboardPage() {
  const router = useRouter();
  
  // Auth state gate
  const [loadingUser, setLoadingUser] = useState(true);

  // Navigation State
  const [activeTab, setActiveTab] = useState<"dashboard" | "analysis" | "roadmap" | "trends">("dashboard");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab === "analysis" || tab === "roadmap" || tab === "trends" || tab === "dashboard") {
        setActiveTab(tab);
      }
    }
  }, []);
  
  // App Core States
  const [roles, setRoles] = useState<Role[]>(FALLBACK_ROLES);
  const [selectedRoleId, setSelectedRoleId] = useState<number>(1); // Default: Frontend
  const [profileId, setProfileId] = useState<number | null>(null);
  
  // Student Profile Data
  const [studentName, setStudentName] = useState("Alex Mercer");
  const [studentEmail, setStudentEmail] = useState("alex.mercer@example.com");
  const [currentSkills, setCurrentSkills] = useState<string[]>(["React", "TypeScript", "Git"]);
  const [academicSummary, setAcademicSummary] = useState("B.S. in Computer Science, GPA: 3.8. Coursework in Software Engineering, Web Development, and Databases.");
  
  // Dynamic Analysis Data
  const [analysis, setAnalysis] = useState<AnalysisData>({
    employability_index: 68,
    career_fit_score: 50,
    critical_gaps: ["Tailwind CSS", "HTML/CSS", "UI Design"],
    moderate_gaps: ["TypeScript"],
    roadmap_steps: [
      {
        step_number: 1,
        title: "Phase 1: Basic Web layouts",
        description: "Focus on UI/UX fundamentals: HTML/CSS, Tailwind CSS, and wireframing designs.",
        time_estimate: "3 weeks",
        resource_urls: ["https://tailwindcss.com", "https://figma.com"]
      }
    ]
  });

  // UI Utilities
  const [newSkill, setNewSkill] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [backendStatus, setBackendStatus] = useState<"checking" | "online" | "offline">("checking");
  const [isUploading, setIsUploading] = useState(false);
  
  // Keyword Extractor States
  const [jobDescription, setJobDescription] = useState(
    "We are looking for a Frontend Engineer proficient in React, TypeScript, and Tailwind CSS to build responsive user interfaces and manage git version control workflows..."
  );
  const [matchedKeywords, setMatchedKeywords] = useState<string[]>([]);
  const [missingKeywords, setMissingKeywords] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  
  // Assessment States
  const [assessment, setAssessment] = useState<{
    riasec_scores: {
      Realistic: number;
      Investigative: number;
      Artistic: number;
      Social: number;
      Enterprising: number;
      Conventional: number;
    };
    top_personality_traits: string[];
    completed_at: string;
  } | null>(null);

  const getArchetypeFromScores = (scores: any) => {
    if (!scores) return null;
    const mappings: { [key: string]: string } = {
      Realistic: "The Doer",
      Investigative: "The Thinker",
      Artistic: "The Creator",
      Social: "The Helper",
      Enterprising: "The Persuader",
      Conventional: "The Organizer"
    };
    let maxKey = "Realistic";
    let maxVal = -1;
    Object.keys(scores).forEach(key => {
      if (scores[key] > maxVal) {
        maxVal = scores[key];
        maxKey = key;
      }
    });
    return mappings[maxKey] || "The Thinker";
  };

  // Gated Route Verification
  useEffect(() => {
    const userStr = localStorage.getItem("career_compass_user");
    const profileStr = localStorage.getItem("career_compass_profile");

    if (!userStr || !profileStr) {
      router.push("/login");
      return;
    }

    try {
      const u = JSON.parse(userStr);
      const p = JSON.parse(profileStr);
      
      setTimeout(() => {
        setStudentName(u.name);
        setStudentEmail(u.email);
        setProfileId(p.id);
        
        if (p.current_skills && p.current_skills.length > 0) {
          setCurrentSkills(p.current_skills);
        }
        if (p.academic_summary) {
          setAcademicSummary(p.academic_summary);
        }
        setLoadingUser(false);
      }, 0);
    } catch {
      router.push("/login");
    }
  }, [router]);

  // Load assessment data
  useEffect(() => {
    if (loadingUser) return;
    
    const userStr = localStorage.getItem("career_compass_user");
    if (!userStr) return;
    const u = JSON.parse(userStr);
    
    async function loadAssessment() {
      try {
        const res = await fetch(`${BACKEND_URL}/api/assessment/user/${u.id}`);
        if (res.ok) {
          const data = await res.json();
          setAssessment(data);
        }
      } catch (err) {
        console.error("Failed to load assessment", err);
      }
    }
    
    loadAssessment();
  }, [loadingUser]);

  // Fetch Roles and check API Health
  useEffect(() => {
    async function initFetch() {
      try {
        const healthRes = await fetch(`${BACKEND_URL}/health`);
        if (healthRes.ok) {
          setBackendStatus("online");
          const rolesRes = await fetch(`${BACKEND_URL}/roles`);
          if (rolesRes.ok) {
            const data = await rolesRes.json();
            if (data && data.length > 0) {
              setRoles(data);
            }
          }
        } else {
          setBackendStatus("offline");
        }
      } catch {
        setBackendStatus("offline");
      }
    }
    initFetch();
  }, []);

  // Recalculate analysis when skills, target role, or profile changes
  useEffect(() => {
    if (loadingUser) return;

    async function fetchAnalysis() {
      const role = roles.find(r => r.id === selectedRoleId) || roles[0];
      if (backendStatus !== "online" || profileId === null) {
        // Run Client-side Local Simulation fallback
        const reqs = role.required_skills;
        
        const critical: string[] = [];
        const matching: string[] = [];
        
        reqs.forEach(req => {
          const has = currentSkills.some(curr => 
            curr.toLowerCase().includes(req.toLowerCase()) || 
            req.toLowerCase().includes(curr.toLowerCase())
          );
          if (has) matching.push(req);
          else critical.push(req);
        });

        const moderate: string[] = [];
        if (matching.length > 0) moderate.push(matching[0]);
        if (matching.length > 2) moderate.push(matching[2]);

        // Precision Math Simulation (70% matching skills + 30% academic gpa regex evaluation)
        const total = reqs.length || 1;
        const skillMatchScore = (matching.length / total) * 100.0;
        
        // 2. RIASEC simulation component
        let riasecScore = 50.0;
        if (assessment) {
          const ROLE_RIASEC_MAP: { [key: string]: [string, string] } = {
            "Frontend Engineer": ["Artistic", "Conventional"],
            "Backend Engineer": ["Investigative", "Conventional"],
            "DevOps Engineer": ["Realistic", "Conventional"],
            "Data Scientist": ["Investigative", "Artistic"],
            "Product Manager": ["Enterprising", "Social"],
            "Data Analyst": ["Investigative", "Conventional"],
            "Cloud Architect": ["Investigative", "Realistic"],
            "UI/UX Designer": ["Artistic", "Social"]
          };
          const traits = ROLE_RIASEC_MAP[role.role_name] || ["Investigative", "Conventional"];
          const pVal = (assessment.riasec_scores as any)[traits[0]] ?? 50.0;
          const sVal = (assessment.riasec_scores as any)[traits[1]] ?? 50.0;
          riasecScore = (pVal + sVal) / 2.0;
        }
        
        // 3. Academic Summary Keyword Match Score component
        const ROLE_KEYWORDS_MAP: { [key: string]: string[] } = {
          "Frontend Engineer": ["web", "frontend", "ui", "ux", "design", "interface", "react", "html", "css", "javascript"],
          "Backend Engineer": ["backend", "api", "server", "database", "sql", "postgresql", "python", "algorithm", "system"],
          "DevOps Engineer": ["cloud", "devops", "docker", "kubernetes", "aws", "pipeline", "automation", "linux", "script"],
          "Data Scientist": ["data", "science", "statistics", "learning", "analysis", "math", "python", "database"],
          "Product Manager": ["product", "manager", "agile", "scrum", "backlog", "roadmap", "business", "strategy", "market"],
          "Data Analyst": ["analyst", "data", "sql", "excel", "dashboard", "reports", "analysis", "business"],
          "Cloud Architect": ["cloud", "architect", "network", "security", "aws", "gcp", "terraform", "system"],
          "UI/UX Designer": ["figma", "design", "ui", "ux", "wireframe", "prototype", "user", "research"]
        };
        const keywords = ROLE_KEYWORDS_MAP[role.role_name] || ["computer", "science", "software", "technology", "engineering"];
        const summaryLower = academicSummary.toLowerCase();
        let matches = 0;
        keywords.forEach(kw => {
          if (summaryLower.includes(kw)) matches++;
        });
        const academicKeywordScore = matches >= 2 ? 100.0 : (matches === 1 ? 50.0 : 0.0);
        
        // Blended Career Fit Score calculation (50% skills, 30% RIASEC, 20% academic keywords)
        const computedCareerFitScore = Math.round(
          0.50 * skillMatchScore +
          0.30 * riasecScore +
          0.20 * academicKeywordScore
        );
        
        // Calculate Employability Index (original formula)
        const gpaMatch = academicSummary.match(/gpa[:\s]*([0-9.]+)/i);
        let gpaScore = 15.0; // default medium gpa points
        if (gpaMatch) {
          const val = parseFloat(gpaMatch[1]);
          if (val > 0) gpaScore = minMaxScale(val, 4.0) * 15.0;
        }
        const degreeScore = (academicSummary.match(/b\.?s|b\.?tech|m\.?s|m\.?tech|degree/i)) ? 10.0 : 5.0;
        const academicScore = Math.min(30.0, 5.0 + gpaScore + degreeScore);
        const finalScore = Math.min(100, Math.round((matching.length / total) * 70.0 + academicScore));
        
        setAnalysis({
          employability_index: finalScore,
          career_fit_score: computedCareerFitScore,
          critical_gaps: critical,
          moderate_gaps: moderate,
          roadmap_steps: [
            {
              step_number: 1,
              title: "Phase 1: Core Fundamentals & Gaps",
              description: `Focus on acquiring initial critical skills needed for ${role.role_name}: ${critical.slice(0, 3).join(", ")}.`,
              time_estimate: "3 weeks",
              resource_urls: ["https://www.coursera.org", "https://www.udemy.com"]
            },
            {
              step_number: 2,
              title: "Phase 2: System Development & Portfolio Integration",
              description: `Master the remaining skills: ${critical.slice(3).join(", ")}. Combine them in a full portfolio project.`,
              time_estimate: "4 weeks",
              resource_urls: ["https://github.com", "https://docs.microsoft.com"]
            }
          ]
        });
        return;
      }

      // Fetch dynamic analysis from FastAPI AI Engine
      try {
        const res = await fetch(`${BACKEND_URL}/api/analysis/roadmap/${profileId}/${selectedRoleId}`);
        if (res.ok) {
          const data = await res.json();
          setAnalysis(data);
          console.log(`Updated career gaps mapping for Profile #${profileId} against ${role.role_name}.`);
        }
      } catch (err) {
        console.error("Failed to fetch analysis", err);
      }
    }
    
    fetchAnalysis();
  }, [profileId, selectedRoleId, currentSkills, backendStatus, roles, loadingUser, academicSummary, assessment]);



  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("career_compass_user");
    localStorage.removeItem("career_compass_profile");
    router.push("/login");
  };

  // Handle Drag & Drop / File Select
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  // Upload file to backend
  const handleUploadResume = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    
    const formData = new FormData();
    formData.append("file", file);
    if (profileId) {
      formData.append("profile_id", String(profileId));
    }

    try {
      const res = await fetch(`${BACKEND_URL}/api/profile/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Resume upload/parsing failed.");

      const data = await res.json();
      
      // Update local profile states with response
      setProfileId(data.profile_id);
      setStudentName(data.name);
      setStudentEmail(data.email);
      setCurrentSkills(data.current_skills);
      setAcademicSummary(data.academic_summary || "");
      
      console.log(`Resume parsed successfully! Extracted student: ${data.name}. Loaded ${data.current_skills.length} skills.`);
      
      // Sync localStorage profile
      const storedProfile = localStorage.getItem("career_compass_profile");
      if (storedProfile) {
        const p = JSON.parse(storedProfile);
        p.id = data.profile_id;
        p.current_skills = data.current_skills;
        p.academic_summary = data.academic_summary;
        localStorage.setItem("career_compass_profile", JSON.stringify(p));
      }

      // Redirect to Skill Analysis to check progress
      setActiveTab("analysis");
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.log(`API Error: ${message}. Running local parser simulation instead.`);
      // Mock local upload parser simulation
      setTimeout(() => {
        const filename = file.name.toLowerCase();
        let name = "Alex Mercer";
        let skills = ["React", "TypeScript", "Git"];
        let summary = "B.S. in Computer Science, GPA: 3.8. Coursework in Software Engineering, Web Development, and Databases.";

        if (filename.includes("devops")) {
          name = "Devon Miller";
          skills = ["Linux", "Git", "Python", "AWS", "Docker"];
          summary = "M.S. in Cloud Computing. Hands-on projects with virtualization, networking, and Shell scripting.";
        } else if (filename.includes("data") || filename.includes("science")) {
          name = "Dana Vance";
          skills = ["Python", "SQL", "Machine Learning", "Pandas/NumPy"];
          summary = "B.S. in Statistics. Completed coursework in Probability, Machine Learning, and Data Structures.";
        } else if (filename.includes("manager") || filename.includes("pm") || filename.includes("product")) {
          name = "Morgan Pierce";
          skills = ["Product Strategy", "Agile/Scrum", "Wireframing"];
          summary = "B.A. in Business Administration & Technology. Certified Scrum Master with experience leading team projects.";
        }

        setStudentName(name);
        setCurrentSkills(skills);
        setAcademicSummary(summary);

        // Sync simulated data back to localStorage profile
        const storedProfile = localStorage.getItem("career_compass_profile");
        if (storedProfile) {
          const p = JSON.parse(storedProfile);
          p.current_skills = skills;
          p.academic_summary = summary;
          localStorage.setItem("career_compass_profile", JSON.stringify(p));
        }

        setIsUploading(false);
        setActiveTab("analysis");
      }, 1000);
    } finally {
      setIsUploading(false);
    }
  };

  // Skill Add & Delete
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && !currentSkills.includes(newSkill.trim())) {
      setCurrentSkills([...currentSkills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setCurrentSkills(currentSkills.filter(s => s !== skillToRemove));
  };

  const handleScanKeywords = async () => {
    if (!jobDescription.trim()) return;
    setIsScanning(true);
    setScanError(null);
    setScanSuccess(false);
    
    if (backendStatus !== "online" || profileId === null) {
      // Fallback local client-side logic if backend is offline
      setTimeout(() => {
        const vocab = [
          "python", "javascript", "typescript", "java", "c++", "c#", "go", "rust", "ruby", "php", "swift", "kotlin", "scala", "r", "sql", "html", "css", "bash", "shell",
          "react", "next.js", "angular", "vue", "svelte", "fastapi", "django", "flask", "express", "spring", "ruby on rails", "laravel", "tailwind css", "tailwind", "bootstrap", "pandas", "numpy", "tensorflow", "pytorch", "scikit-learn", "keras",
          "postgresql", "mysql", "mongodb", "redis", "elasticsearch", "sqlite", "dynamodb", "mariadb", "oracle", "cassandra",
          "aws", "gcp", "azure", "docker", "kubernetes", "ci/cd", "jenkins", "github actions", "terraform", "ansible", "linux", "unix", "nginx", "apache", "serverless",
          "git", "github", "gitlab", "jira", "figma", "tableau", "powerbi", "excel", "postman", "webpack", "vite"
        ];
        
        const descLower = jobDescription.toLowerCase();
        const found: string[] = [];
        vocab.forEach(v => {
          if (descLower.includes(v)) {
            const displayMap: { [key: string]: string } = {
              "python": "Python", "javascript": "JavaScript", "typescript": "TypeScript", "java": "Java", "c++": "C++", "c#": "C#", "go": "Go", "rust": "Rust", "ruby": "Ruby", "php": "PHP", "swift": "Swift", "kotlin": "Kotlin", "scala": "Scala", "r": "R", "sql": "SQL", "html": "HTML", "css": "CSS", "bash": "Bash", "shell": "Shell Scripting",
              "react": "React", "next.js": "Next.js", "angular": "Angular", "vue": "Vue.js", "svelte": "Svelte", "fastapi": "FastAPI", "django": "Django", "flask": "Flask", "express": "Express.js", "spring": "Spring Boot", "ruby on rails": "Ruby on Rails", "laravel": "Laravel", "tailwind css": "Tailwind CSS", "tailwind": "Tailwind CSS", "bootstrap": "Bootstrap", "pandas": "Pandas", "numpy": "NumPy", "tensorflow": "TensorFlow", "pytorch": "PyTorch", "scikit-learn": "Scikit-Learn", "keras": "Keras",
              "postgresql": "PostgreSQL", "mysql": "MySQL", "mongodb": "MongoDB", "redis": "Redis", "elasticsearch": "Elasticsearch", "sqlite": "SQLite", "dynamodb": "DynamoDB", "mariadb": "MariaDB", "oracle": "Oracle DB", "cassandra": "Cassandra",
              "aws": "AWS", "gcp": "GCP", "azure": "Azure", "docker": "Docker", "kubernetes": "Kubernetes", "ci/cd": "CI/CD", "jenkins": "Jenkins", "github actions": "GitHub Actions", "terraform": "Terraform", "ansible": "Ansible", "linux": "Linux", "unix": "Unix", "nginx": "Nginx", "apache": "Apache", "serverless": "Serverless",
              "git": "Git", "github": "GitHub", "gitlab": "GitLab", "jira": "Jira", "figma": "Figma", "tableau": "Tableau", "powerbi": "PowerBI", "excel": "Excel", "postman": "Postman", "webpack": "Webpack", "vite": "Vite"
            };
            found.push(displayMap[v]);
          }
        });
        
        const matched: string[] = [];
        const missing: string[] = [];
        found.forEach(kw => {
          const kwLower = kw.toLowerCase();
          const has = currentSkills.some(curr => 
            curr.toLowerCase().includes(kwLower) || kwLower.includes(curr.toLowerCase())
          );
          if (has) matched.push(kw);
          else missing.push(kw);
        });
        
        setMatchedKeywords(matched);
        setMissingKeywords(missing);
        setIsScanning(false);
        setScanSuccess(true);
      }, 800);
      return;
    }
    
    try {
      const res = await fetch(`${BACKEND_URL}/api/analysis/extract-keywords`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_profile_id: profileId,
          job_description: jobDescription,
        }),
      });
      
      if (!res.ok) {
        throw new Error("Failed to scan keywords.");
      }
      
      const data = await res.json();
      setMatchedKeywords(data.matched_keywords);
      setMissingKeywords(data.missing_keywords);
      setScanSuccess(true);
    } catch (err) {
      setScanError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setIsScanning(false);
    }
  };


  // Find active role
  const activeRole = roles.find(r => r.id === selectedRoleId) || roles[0];



  if (loadingUser) {
    return (
      <div className="min-h-screen bg-[#070b13] text-slate-100 flex items-center justify-center font-sans antialiased">
        <div className="flex flex-col items-center gap-3">
          <Loader className="h-8 w-8 text-indigo-500 animate-spin" />
          <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">Verifying Session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-900 bg-[#070b13]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20">
              <Compass className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
                CareerCompass AI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
              backendStatus === "online" 
                ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/50" 
                : "bg-rose-950/40 text-rose-400 border-rose-900/50"
            }`}>
              <Activity className="h-3.5 w-3.5" />
              API: {backendStatus.toUpperCase()}
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900/60 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full md:w-64 shrink-0 flex flex-col gap-6">
          <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-4 flex flex-col gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2">
              Menu Navigation
            </span>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-indigo-600/10 text-indigo-400 border-l-4 border-indigo-500 font-bold"
                  : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
              }`}
            >
              <User className="h-4.5 w-4.5" />
              Dashboard
            </button>
            
            <button
              onClick={() => setActiveTab("analysis")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "analysis"
                  ? "bg-indigo-600/10 text-indigo-400 border-l-4 border-indigo-500 font-bold"
                  : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
              }`}
            >
              <Award className="h-4.5 w-4.5" />
              Skill Analysis
            </button>

            <button
              onClick={() => setActiveTab("roadmap")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "roadmap"
                  ? "bg-indigo-600/10 text-indigo-400 border-l-4 border-indigo-500 font-bold"
                  : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
              }`}
            >
              <Map className="h-4.5 w-4.5" />
              Learning Roadmap
            </button>

            <button
              onClick={() => setActiveTab("trends")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "trends"
                  ? "bg-indigo-600/10 text-indigo-400 border-l-4 border-indigo-500 font-bold"
                  : "text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
              }`}
            >
              <TrendingUp className="h-4.5 w-4.5" />
              Market Trends
            </button>
          </div>

          <div className="bg-slate-900/20 rounded-2xl border border-slate-900/60 p-4 flex flex-col gap-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Active Student
            </span>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm text-white">
                {studentName.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="overflow-hidden">
                <h4 className="font-semibold text-xs text-white truncate">{studentName}</h4>
                <p className="text-[10px] text-slate-500 truncate">{studentEmail}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN BODY PANELS */}
        <section className="flex-1 flex flex-col gap-6">
          
          {/* TAB 1: DASHBOARD VIEW */}
          {activeTab === "dashboard" && (
            <div className="flex flex-col gap-8">
              
              {/* Assessment Panel */}
              {!assessment ? (
                <div className="bg-gradient-to-r from-indigo-950/40 via-purple-950/40 to-slate-900/30 backdrop-blur-md rounded-2xl border border-indigo-500/20 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg shadow-indigo-500/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shrink-0 shadow-lg shadow-indigo-500/25">
                      <Brain className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-white">Unlock Holistic Career Matching</h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        Your recommendations are currently using baseline metrics. Take the 10-question behavioral questionnaire to map your RIASEC profile and unlock precise Career Fit scores!
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => router.push("/dashboard/assessment")}
                    className="w-full sm:w-auto shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/10 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Start Assessment
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 flex flex-col gap-6 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-900 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20">
                        <Brain className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-white">Holistic Personality Profile</h3>
                        <p className="text-[10px] text-slate-500 mt-0.5">RIASEC Profile Completed</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-extrabold text-sm shadow-sm shadow-indigo-500/5">
                        <Sparkles className="h-4 w-4 animate-pulse text-indigo-400" />
                        {getArchetypeFromScores(assessment.riasec_scores)}
                      </div>
                      <button
                        onClick={() => router.push("/dashboard/assessment")}
                        className="text-xs font-bold text-slate-500 hover:text-slate-200 transition-colors border border-slate-800 hover:border-slate-700 bg-slate-950/40 hover:bg-slate-950 px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        Retake
                      </button>
                    </div>
                  </div>

                  {/* RIASEC Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                    {Object.entries(assessment.riasec_scores).map(([trait, score]) => (
                      <div key={trait} className="bg-slate-950/40 border border-slate-900 rounded-xl p-3 flex flex-col gap-2 items-center text-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{trait}</span>
                        <span className="text-sm font-extrabold text-white">{Math.round(score)}%</span>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full" 
                            style={{ width: `${score}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      Identified Career Traits
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {assessment.top_personality_traits.map((trait: string) => (
                        <span 
                          key={trait} 
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-950/20 border border-indigo-900/40 text-indigo-300"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {/* Profile Config Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* User Profile Info Card */}
                <div className="lg:col-span-7 bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 flex flex-col gap-6 shadow-lg">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-900">
                    <User className="h-5 w-5 text-indigo-400" />
                    <h2 className="text-lg font-semibold text-white">Student Profile Settings</h2>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-400">Name</label>
                        <input
                          type="text"
                          value={studentName}
                          disabled
                          className="bg-slate-950/60 border border-slate-900 rounded-xl px-4 py-2 text-sm text-slate-400 focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-400">Email</label>
                        <input
                          type="email"
                          value={studentEmail}
                          disabled
                          className="bg-slate-950/60 border border-slate-900 rounded-xl px-4 py-2 text-sm text-slate-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-slate-400">Academic Summary</label>
                      <textarea
                        value={academicSummary}
                        onChange={(e) => setAcademicSummary(e.target.value)}
                        rows={3}
                        className="bg-slate-950 border border-slate-900 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-indigo-500 resize-none"
                        placeholder="e.g. B.S. in Computer Science, GPA: 3.8. Coursework in Software Engineering..."
                      />
                    </div>
                  </div>

                  {/* Skills Inventory Section */}
                  <div className="flex flex-col gap-3 pt-2">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Active Skills Inventory
                    </label>
                    <form onSubmit={handleAddSkill} className="flex gap-2">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add custom skill (e.g. React, Docker)"
                        className="flex-1 bg-slate-950 border border-slate-900 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                      <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </form>

                    <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-1">
                      {currentSkills.map(skill => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-950/40 text-indigo-300 border border-indigo-900/40"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(skill)}
                            className="hover:text-rose-400 transition-colors focus:outline-none cursor-pointer"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Target Role Dropdown & Progress Circle Widget */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  
                  <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 flex flex-col items-center justify-center text-center shadow-lg gap-6">
                    <div className="w-full">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2 text-left">
                        Target Career Path
                      </label>
                      <select
                        value={selectedRoleId}
                        onChange={(e) => {
                          const nextRoleId = Number(e.target.value);
                          setSelectedRoleId(nextRoleId);
                          
                          // Populate job description text area instantly from sample dictionary
                          const targetRole = roles.find(r => r.id === nextRoleId);
                          if (targetRole && SAMPLE_JDS[targetRole.role_name]) {
                            setJobDescription(SAMPLE_JDS[targetRole.role_name]);
                          }
                        }}
                        className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                      >
                        {roles.map(r => (
                          <option key={r.id} value={r.id}>{r.role_name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="w-full border-t border-slate-900/60 pt-4 flex flex-col items-center">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
                        Employability Index
                      </span>
                      
                      {/* Glow Progress Circle */}
                      <div className="relative flex items-center justify-center h-32 w-32">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="64"
                            cy="64"
                            r="50"
                            strokeWidth="8"
                            stroke="currentColor"
                            className="text-slate-950"
                            fill="transparent"
                          />
                          <circle
                            cx="64"
                            cy="64"
                            r="50"
                            strokeWidth="8"
                            stroke="currentColor"
                            className="text-indigo-500 drop-shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-500 ease-out"
                            strokeDasharray={2 * Math.PI * 50}
                            strokeDashoffset={2 * Math.PI * 50 * (1 - analysis.employability_index / 100)}
                            strokeLinecap="round"
                            fill="transparent"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center">
                          <span className="text-3xl font-extrabold text-white">{analysis.employability_index}%</span>
                          <span className="text-[8px] text-slate-550 font-bold uppercase tracking-wider">INDEX</span>
                        </div>
                      </div>
                      
                      <div className="mt-4 text-xs text-slate-400">
                        {analysis.employability_index >= 70 ? (
                          <span className="text-emerald-400 font-semibold">Ready for Market Roles</span>
                        ) : analysis.employability_index >= 40 ? (
                          <span className="text-indigo-400 font-semibold">Moderate Gap - Bridge Skills</span>
                        ) : (
                          <span className="text-amber-400 font-semibold">Critical Gaps Detected</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Resume Upload Section (Full Width) */}
              <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-900">
                    <UploadCloud className="h-5 w-5 text-purple-400" />
                    <h2 className="text-lg font-semibold text-white">Upload Resume for AI Parsing</h2>
                  </div>

                  <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                    Upload your transcript or resume PDF/TXT. Our parser simulations will extract your student profile fields, synchronize database tables, and evaluate your matching index scores automatically.
                  </p>
                </div>

                <form onSubmit={handleUploadResume} className="mt-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="flex-1 w-full relative border border-dashed border-slate-800 rounded-xl p-5 bg-slate-950/40 hover:bg-slate-950/80 transition-colors flex flex-col items-center text-center gap-2 cursor-pointer">
                    <input
                      type="file"
                      accept=".txt,.pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <FileText className="h-7 w-7 text-slate-600" />
                    {file ? (
                      <div>
                        <span className="text-xs font-semibold text-indigo-400 block">{file.name}</span>
                        <span className="text-[10px] text-slate-500">{(file.size / 1024).toFixed(1)} KB - Ready</span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-xs font-semibold text-slate-300 block">Drag & Drop Resume</span>
                        <span className="text-[10px] text-slate-550">TXT, PDF, Word documents</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!file || isUploading}
                    className="w-full md:w-auto px-6 py-4.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 transition-all cursor-pointer disabled:opacity-50 text-sm"
                  >
                    {isUploading ? "Extracting..." : "Parse Gaps"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* TAB 2: SKILL ANALYSIS VIEW */}
          {activeTab === "analysis" && (
            <div className="flex flex-col gap-6">
              
              <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 shadow-lg flex flex-col gap-3">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                  Target Competency Benchmark
                </span>
                <h2 className="text-2xl font-bold text-white">
                  {activeRole.role_name} Profile Analysis
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {activeRole.description}
                </p>
              </div>

              {/* Gaps Map Card */}
              <div className="grid grid-cols-1 gap-8">
                
                {/* Acquired Skills */}
                <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 flex flex-col gap-4 shadow-lg">
                  <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-900">
                    <CheckCircle className="h-4.5 w-4.5 text-emerald-400" />
                    Acquired Core Competencies
                  </h3>
                  
                  <div className="flex flex-wrap gap-2">
                    {activeRole.required_skills.filter(s => {
                      return currentSkills.some(curr => 
                        curr.toLowerCase().includes(s.toLowerCase()) || 
                        s.toLowerCase().includes(curr.toLowerCase())
                      );
                    }).map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-950/40 text-emerald-400 border border-emerald-900/40"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        {skill}
                      </span>
                    ))}
                    {activeRole.required_skills.filter(s => {
                      return currentSkills.some(curr => 
                        curr.toLowerCase().includes(s.toLowerCase()) || 
                        s.toLowerCase().includes(curr.toLowerCase())
                      );
                    }).length === 0 && (
                      <span className="text-xs text-slate-500 italic">No matching skills found yet.</span>
                    )}
                  </div>
                </div>

                {/* Missing Skills / Gaps Map */}
                <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 flex flex-col gap-6 shadow-lg">
                  
                  {/* Critical Gaps */}
                  <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-900">
                      <X className="h-4.5 w-4.5 text-rose-400" />
                      Critical Skill Gaps (Missing)
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.critical_gaps.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-950/40 text-rose-400 border border-rose-900/60"
                        >
                          <Info className="h-3.5 w-3.5 text-rose-400" />
                          {skill}
                        </span>
                      ))}
                      {analysis.critical_gaps.length === 0 && (
                        <span className="text-xs text-emerald-400 font-semibold">No critical gaps! You possess all essential skills.</span>
                      )}
                    </div>
                  </div>

                  {/* Moderate Gaps */}
                  <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-900">
                      <HelpCircle className="h-4.5 w-4.5 text-amber-400" />
                      Moderate Skill Gaps (Improvement Needed)
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.moderate_gaps.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-950/40 text-amber-400 border border-amber-900/60"
                        >
                          <TrendingUp className="h-3.5 w-3.5 text-amber-400" />
                          {skill}
                        </span>
                      ))}
                      {analysis.moderate_gaps.length === 0 && (
                        <span className="text-xs text-slate-500 italic">No moderate gaps flagged.</span>
                      )}
                    </div>
                  </div>

                </div>

              </div>

              {/* Resume Keyword optimization Feed */}
              <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 flex flex-col gap-6 shadow-lg">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-900">
                  <Sparkles className="h-5 w-5 text-indigo-400" />
                  <div>
                    <h2 className="text-lg font-semibold text-white">Resume Keyword optimization Feed</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Identify missing terms and tools from a job description to optimize your resume score.</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-400">Target Job Description</label>
                    <textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      rows={6}
                      className="bg-slate-950 border border-slate-900 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-indigo-500 resize-y"
                      placeholder="Paste the job description text from LinkedIn, Naukri, or any portal here..."
                    />
                  </div>

                  <div className="flex justify-between items-center gap-4">
                    {scanError && (
                      <span className="text-xs text-rose-400 font-semibold">{scanError}</span>
                    )}
                    <span className="hidden md:inline text-xs text-slate-500">
                      Our system scans for programming languages, systems, libraries, and frameworks.
                    </span>
                    <button
                      onClick={handleScanKeywords}
                      disabled={isScanning || !jobDescription.trim()}
                      className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:opacity-50 text-white font-semibold rounded-xl text-sm transition-colors cursor-pointer shadow-md shadow-indigo-600/10 flex items-center justify-center gap-2"
                    >
                      {isScanning ? (
                        <>
                          <Loader className="h-4 w-4 animate-spin text-white" />
                          Scanning...
                        </>
                      ) : (
                        "Scan for Missing Keywords"
                      )}
                    </button>
                  </div>
                </div>

                {scanSuccess && (
                  <div className="mt-4 pt-6 border-t border-slate-900/60 flex flex-col gap-6">
                    
                    {/* Missing Keywords (Highlight eye-catching) */}
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
                        <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2">
                          <X className="h-4.5 w-4.5 text-rose-400" />
                          Missing Keywords ({missingKeywords.length})
                        </h3>
                        {missingKeywords.length > 0 && (
                          <span className="text-[11px] text-amber-400/90 font-medium bg-amber-950/20 border border-amber-900/40 px-2.5 py-1 rounded-lg">
                            💡 Incorporate these missing keywords into your resume to pass automated applicant tracking filters!
                          </span>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-2 min-h-10 p-3 bg-slate-950/20 rounded-xl border border-slate-900/40">
                        {missingKeywords.map((kw) => (
                          <span
                            key={kw}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-950/40 text-rose-400 border border-rose-900/60 shadow-sm"
                          >
                            <Info className="h-3.5 w-3.5 text-rose-400" />
                            {kw}
                          </span>
                        ))}
                        {missingKeywords.length === 0 && (
                          <span className="text-xs text-emerald-400 font-semibold italic">No missing keywords found! Your resume covers all identified terms.</span>
                        )}
                      </div>
                    </div>

                    {/* Matched Keywords */}
                    <div className="flex flex-col gap-3">
                      <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2 pb-1">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-400" />
                        Matched Keywords ({matchedKeywords.length})
                      </h3>
                      <div className="flex flex-wrap gap-2 min-h-10 p-3 bg-slate-950/20 rounded-xl border border-slate-900/40">
                        {matchedKeywords.map((kw) => (
                          <span
                            key={kw}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 shadow-sm"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                            {kw}
                          </span>
                        ))}
                        {matchedKeywords.length === 0 && (
                          <span className="text-xs text-slate-550 italic">No matched keywords identified. Try adding skills to your inventory or double check the description.</span>
                        )}
                      </div>
                    </div>

                  </div>
                )}
              </div>

              <div className="flex justify-end mt-4">
                <button
                  onClick={() => setActiveTab("roadmap")}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-indigo-600/10"
                >
                  View Learning Roadmap Timeline
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>


            </div>
          )}

          {/* TAB 3: LEARNING ROADMAP VIEW */}
          {activeTab === "roadmap" && (
            <div className="flex flex-col gap-6">
              
              <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 shadow-lg">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Brain className="h-5 w-5 text-indigo-400" />
                  Personalized Learning Milestones
                </h2>
                <p className="text-sm text-slate-400 mt-2">
                  Engineered steps to bridge the skill gaps for a <span className="text-indigo-400 font-semibold">{activeRole.role_name}</span> role.
                </p>
              </div>

              {/* Vertical Timeline */}
              <div className="relative pl-6 md:pl-10 before:absolute before:left-3.5 md:before:left-5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-900 flex flex-col gap-8">
                {analysis.roadmap_steps.map((step) => (
                  <div key={step.step_number} className="relative flex flex-col gap-3">
                    
                    <div className="absolute -left-6.5 md:-left-10 h-7 w-7 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center font-bold text-xs text-indigo-400 shadow-md">
                      {step.step_number}
                    </div>

                    <div className="bg-slate-900/30 backdrop-blur-md border border-slate-900 rounded-2xl p-5 md:p-6 shadow-lg flex flex-col gap-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-slate-900/60">
                        <div>
                          <h3 className="font-bold text-base text-white">{step.title}</h3>
                          <span className="text-xs text-indigo-400 font-semibold mt-0.5 block">Estimated Timeline: {step.time_estimate}</span>
                        </div>
                        
                        <div className="flex gap-2">
                          {step.resource_urls.map((url, i) => (
                            <a
                              key={i}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors"
                            >
                              Resource {i + 1}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      </div>

                      <p className="text-sm text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 4: MARKET TRENDS VIEW */}
          {activeTab === "trends" && (
            <div className="flex flex-col gap-8">
              
              <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 shadow-lg flex flex-col gap-2">
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                  Industrial Intelligence
                </span>
                <h2 className="text-xl font-bold text-white">
                  Market Trend Metrics: {activeRole.role_name}
                </h2>
                <p className="text-sm text-slate-400">
                  Real-time insights compiled from tech companies hiring stats, growth forecasts, and salary bounds.
                </p>
              </div>

              {/* Chart Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Growth Forecast Metric Chart */}
                <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 shadow-lg flex flex-col gap-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <LineChart className="h-4.5 w-4.5 text-indigo-400" />
                    Market Demand Forecast (Year-over-Year)
                  </h3>
                  
                  <div className="flex flex-col gap-4 mt-2">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>2024 (Actual)</span>
                        <span className="text-slate-400">+12% Growth</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-3">
                        <div className="bg-indigo-600 h-3 rounded-full" style={{ width: "40%" }}></div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>2025 (Estimate)</span>
                        <span className="text-indigo-400">+18% Growth</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-3">
                        <div className="bg-indigo-500 h-3 rounded-full" style={{ width: "60%" }}></div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>2026 (Projected)</span>
                        <span className="text-purple-400">+25% Growth</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-3">
                        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full" style={{ width: "85%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Average Salary Bounds Chart */}
                <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 shadow-lg flex flex-col gap-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <DollarSign className="h-4.5 w-4.5 text-purple-400" />
                    Estimated Compensation Range (USD / Year)
                  </h3>
                  
                  <div className="flex flex-col gap-4 mt-2">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-slate-400">Entry Level</span>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-slate-950 rounded-full h-3">
                          <div className="bg-slate-800 h-3 rounded-full" style={{ width: "35%" }}></div>
                        </div>
                        <span className="text-xs font-bold text-white">$75K - $95K</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-slate-400">Mid-Career Professional</span>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-slate-950 rounded-full h-3">
                          <div className="bg-indigo-500/80 h-3 rounded-full" style={{ width: "65%" }}></div>
                        </div>
                        <span className="text-xs font-bold text-white">$110K - $140K</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-slate-400">Senior Engineer / Lead</span>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-slate-950 rounded-full h-3">
                          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full" style={{ width: "95%" }}></div>
                        </div>
                        <span className="text-xs font-bold text-white">$160K - $210K+</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Hiring Industry Shares */}
              <div className="bg-slate-900/30 backdrop-blur-md rounded-2xl border border-slate-900 p-6 shadow-lg flex flex-col gap-4">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="h-4.5 w-4.5 text-indigo-400" />
                  Top Hiring Sectors share
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-center">
                    <span className="text-2xl font-extrabold text-white block">45%</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Tech & SaaS</span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-center">
                    <span className="text-2xl font-extrabold text-white block">22%</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Financial Services</span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-center">
                    <span className="text-2xl font-extrabold text-white block">18%</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Healthcare & Pharma</span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-center">
                    <span className="text-2xl font-extrabold text-white block">15%</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">E-Commerce & Retail</span>
                  </div>
                </div>
              </div>

            </div>
          )}

        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-[#070b13] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 CareerCompass AI. Designed with Next.js, FastAPI & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
