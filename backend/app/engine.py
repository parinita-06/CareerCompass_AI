import re
from sqlalchemy.orm import Session
# pyrefly: ignore [missing-import]
from fastapi import HTTPException, status
from typing import List, Dict, Any
from . import models

def mock_parse_resume(filename: str, content: bytes) -> Dict[str, Any]:
    """
    Simulates parsing a student's resume or academic record.
    Returns extracted profile data.
    """
    # Baseline fallback values
    name = "Alex Mercer"
    academic_summary = "B.S. in Computer Science, GPA: 3.7. Practical experience in software development and database design."
    skills = ["Python", "SQL", "Git", "JavaScript", "HTML/CSS"]

    filename_lower = filename.lower()
    
    # Custom mocks based on typical keywords in filename
    if "devops" in filename_lower:
        name = "Devon Miller"
        academic_summary = "M.S. in Cloud Computing. Hands-on projects with virtualization, networking, and Shell scripting."
        skills = ["Linux", "Git", "Python", "AWS/GCP/Azure", "Docker"]
    elif "data" in filename_lower or "science" in filename_lower:
        name = "Dana Vance"
        academic_summary = "B.S. in Statistics. Completed coursework in Probability, Machine Learning, and Data Structures."
        skills = ["Python", "SQL", "Pandas/NumPy", "Statistics & Probability"]
    elif "manager" in filename_lower or "pm" in filename_lower or "product" in filename_lower:
        name = "Morgan Pierce"
        academic_summary = "B.A. in Business Administration & Technology. Certified Scrum Master with experience leading team projects."
        skills = ["Agile/Scrum Methodology", "Roadmap Planning", "User Research & Personas"]
    elif "full" in filename_lower or "stack" in filename_lower:
        name = "Jane Doe"
        academic_summary = "B.S. in Software Engineering, GPA: 3.8. Coursework in Full Stack Development and Databases."
        skills = ["React/Next.js", "JavaScript/TypeScript", "Git & GitHub"]

    return {
        "name": name,
        "academic_summary": academic_summary,
        "current_skills": skills
    }

def analyze_career_fit_and_gaps(db: Session, student_profile_id: int, target_role_id: int) -> Dict[str, Any]:
    """
    Analyzes gap overlap between student's skills and the requirements of the target role.
    Computes Employability Index and Career Fit Score.
    Generates step-by-step roadmap to bridge the gap.
    """
    # Fetch profile and target role
    profile = db.query(models.StudentProfile).filter(models.StudentProfile.id == student_profile_id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Student profile with ID {student_profile_id} not found."
        )

    role = db.query(models.TargetRole).filter(models.TargetRole.id == target_role_id).first()
    if not role:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Target role with ID {target_role_id} not found."
        )

    # Core arrays
    student_skills = profile.current_skills
    target_role_skills = role.required_skills
    print(f"[DEBUG LOG] Incoming User Skills: {student_skills}")
    print(f"[DEBUG LOG] Target Role Required Skills: {target_role_skills}")

    current_skills = [s.lower().strip() for s in student_skills]
    required_skills = target_role_skills

    critical_gaps = []
    matching_skills = []

    # Calculate exact matches (case-insensitive substring)
    for req in required_skills:
        req_clean = req.lower().strip()
        matched = False
        for curr in current_skills:
            if curr in req_clean or req_clean in curr:
                matched = True
                break
        if matched:
            matching_skills.append(req)
        else:
            critical_gaps.append(req)

    matched_skills = matching_skills
    print(f"[DEBUG LOG] Matched Overlap Skills: {matched_skills}")

    # Simulate moderate gaps: skills that are matching but need higher proficiency.
    moderate_gaps = []
    if len(matching_skills) > 0:
        moderate_gaps.append(matching_skills[0])
    if len(matching_skills) > 2:
        moderate_gaps.append(matching_skills[2])

    # ==================== STEP 2: Strict Mathematical Scoring ====================
    
    # 1. Skill Match Component (70% weight)
    total_req_count = len(required_skills)
    if total_req_count == 0:
        skill_score = 0.0
    else:
        skill_score = (len(matching_skills) / total_req_count) * 70.0

    # 2. Academic Component (30% weight)
    academic_score = 0.0
    summary = (profile.academic_summary or "").strip()
    
    if len(summary) > 10:
        # Base points for writing a valid profile summary
        base_points = 5.0
        
        # GPA Parsing via Regex
        # Matches e.g. "GPA: 3.8", "GPA 4.0", "9.5 CGPA", "GPA: 3.8/4.0", "9.2/10"
        gpa_match = re.search(r'\b(?:gpa|cgpa)[:\s]*([0-9.]+)(?:\s*/\s*([0-9.]+))?', summary, re.IGNORECASE)
        gpa_score = 0.0
        if gpa_match:
            try:
                gpa_val = float(gpa_match.group(1))
                gpa_scale = 4.0
                if gpa_match.group(2):
                    gpa_scale = float(gpa_match.group(2))
                else:
                    # Infer scale: if gpa value > 4.5, scale is likely 10.0, else 4.0
                    if gpa_val > 4.5:
                        gpa_scale = 10.0
                
                # Scale GPA score to a max of 15.0 points
                if gpa_scale > 0:
                    gpa_score = min(15.0, (gpa_val / gpa_scale) * 15.0)
            except (ValueError, ZeroDivisionError):
                gpa_score = 0.0
        else:
            # Check for generic honors phrases if no GPA specified
            honors_keywords = ["honor", "cum laude", "dean's list", "distinction", "first class", "scholarship"]
            summary_lower = summary.lower()
            if any(h in summary_lower for h in honors_keywords):
                gpa_score = 10.0
            else:
                gpa_score = 5.0
                
        # Stream / Degree Field Parsing via Regex
        # Add 10 points if they have degree & subject field keywords
        degree_match = re.search(r'\b(?:b\.?s\.?c?|m\.?s\.?c?|b\.?tech|m\.?tech|ph\.?d|b\.?com|m\.?com|b\.?a|m\.?a|degree|diploma)\b', summary, re.IGNORECASE)
        field_match = re.search(r'\b(?:computer\s+science|engineering|statistics|mathematics|technology|software|design|business|economics|finance|physics|data|science)\b', summary, re.IGNORECASE)
        
        stream_score = 0.0
        if degree_match or field_match:
            stream_score = 10.0
            
        academic_score = min(30.0, base_points + gpa_score + stream_score)
    else:
        # Minimal default score for thin summaries
        academic_score = 5.0

    # Final Precision Score (Skill score + Academic score)
    final_score = min(100, max(0, int(round(skill_score + academic_score))))
    print(f"[DEBUG LOG] Recalculated Employability Index Score: {final_score}")
    
    # Blended Career Fit Score calculation
    # 1. Technical Skill Match Score (Weight: 50%)
    if total_req_count == 0:
        skill_match_score = 0.0
    else:
        skill_match_score = (len(matching_skills) / total_req_count) * 100.0

    # 2. RIASEC Score (Weight: 30%)
    ROLE_RIASEC_MAP = {
        "Frontend Engineer": ("Artistic", "Conventional"),
        "Backend Engineer": ("Investigative", "Conventional"),
        "DevOps Engineer": ("Realistic", "Conventional"),
        "Data Scientist": ("Investigative", "Artistic"),
        "Product Manager": ("Enterprising", "Social"),
        "Data Analyst": ("Investigative", "Conventional"),
        "Cloud Architect": ("Investigative", "Realistic"),
        "UI/UX Designer": ("Artistic", "Social")
    }
    
    # Try to find user's psychometric assessment
    assessment = db.query(models.PsychometricAssessment).filter(
        models.PsychometricAssessment.user_id == profile.user_id
    ).first()
    
    riasec_score = 50.0  # default baseline if no assessment completed
    if assessment:
        primary_trait, secondary_trait = ROLE_RIASEC_MAP.get(
            role.role_name, ("Investigative", "Conventional")
        )
        scores = assessment.riasec_scores or {}
        # Fetch scores for the target traits, fallback to 50.0 if not found
        p_val = scores.get(primary_trait, 50.0)
        s_val = scores.get(secondary_trait, 50.0)
        riasec_score = (p_val + s_val) / 2.0

    # 3. Academic Summary Keyword Match Score (Weight: 20%)
    ROLE_KEYWORDS_MAP = {
        "Frontend Engineer": ["web", "frontend", "ui", "ux", "design", "interface", "react", "html", "css", "javascript"],
        "Backend Engineer": ["backend", "api", "server", "database", "sql", "postgresql", "python", "algorithm", "system"],
        "DevOps Engineer": ["cloud", "devops", "docker", "kubernetes", "aws", "pipeline", "automation", "linux", "script"],
        "Data Scientist": ["data", "science", "statistics", "learning", "analysis", "math", "python", "database"],
        "Product Manager": ["product", "manager", "agile", "scrum", "backlog", "roadmap", "business", "strategy", "market"],
        "Data Analyst": ["analyst", "data", "sql", "excel", "dashboard", "reports", "analysis", "business"],
        "Cloud Architect": ["cloud", "architect", "network", "security", "aws", "gcp", "terraform", "system"],
        "UI/UX Designer": ["figma", "design", "ui", "ux", "wireframe", "prototype", "user", "research"]
    }
    
    keywords = ROLE_KEYWORDS_MAP.get(role.role_name, ["computer", "science", "software", "technology", "engineering"])
    summary_lower = (profile.academic_summary or "").lower()
    matches = sum(1 for kw in keywords if kw in summary_lower)
    
    if matches >= 2:
        academic_keyword_score = 100.0
    elif matches == 1:
        academic_keyword_score = 50.0
    else:
        academic_keyword_score = 0.0

    # Calculate blended Career Fit Score (50% skills, 30% RIASEC, 20% academic keywords)
    career_fit_score = int(round(
        0.50 * skill_match_score +
        0.30 * riasec_score +
        0.20 * academic_keyword_score
    ))
    
    print(f"[DEBUG LOG] Blended Career Fit Score calculation: Skill Score: {skill_match_score}, RIASEC Score: {riasec_score}, Academic Keyword Score: {academic_keyword_score} -> Fit Score: {career_fit_score}")


    # Generate custom roadmap milestones
    roadmap_steps = []
    step_num = 1

    # Step 1: Foundational gaps
    if len(critical_gaps) > 0:
        half = (len(critical_gaps) + 1) // 2
        phase_1_skills = critical_gaps[:half]
        roadmap_steps.append({
            "step_number": step_num,
            "title": "Phase 1: Core Fundamentals & Gaps",
            "description": f"Focus on acquiring initial critical skills needed for {role.role_name}: {', '.join(phase_1_skills)}. Start with documentation and beginner courses.",
            "time_estimate": "3-4 weeks",
            "resource_urls": [
                "https://www.coursera.org/search?query=" + phase_1_skills[0].replace(" ", "%20") if phase_1_skills else "https://www.coursera.org",
                "https://www.udemy.com"
            ]
        })
        step_num += 1

        # Step 2: Advanced gaps
        phase_2_skills = critical_gaps[half:]
        if len(phase_2_skills) > 0:
            roadmap_steps.append({
                "step_number": step_num,
                "title": "Phase 2: Advanced Capabilities Integration",
                "description": f"Master the remaining critical skills: {', '.join(phase_2_skills)}. Build portfolio projects putting them to use.",
                "time_estimate": "4 weeks",
                "resource_urls": [
                    "https://docs.microsoft.com" if "cloud" in role.role_name.lower() or "devops" in role.role_name.lower() else "https://github.com/trending",
                    "https://www.freecodecamp.org"
                ]
            })
            step_num += 1

    # Step 3: Moderate gaps / Skills deepening
    if len(moderate_gaps) > 0:
        roadmap_steps.append({
            "step_number": step_num,
            "title": "Phase 3: Proficiency Deepening",
            "description": f"Raise your capability level in: {', '.join(moderate_gaps)}. Work on open-source contributions or advanced system designs using these tools.",
            "time_estimate": "2 weeks",
            "resource_urls": [
                "https://medium.com/tag/" + moderate_gaps[0].lower().replace(" ", "-") if moderate_gaps else "https://medium.com",
                "https://dev.to"
            ]
        })
        step_num += 1

    # Final Step: Career Readiness & Applications
    roadmap_steps.append({
        "step_number": step_num,
        "title": "Phase 4: Interview Preparation & Portfolio Showcase",
        "description": f"Create standard mock projects matching the exact skill footprint of {role.role_name}. Practice role-specific whiteboard or system design questions.",
        "time_estimate": "1-2 weeks",
        "resource_urls": [
            "https://interviewing.io",
            "https://github.com/explore"
        ]
    })

    return {
        "employability_index": final_score,
        "career_fit_score": career_fit_score,
        "critical_gaps": critical_gaps,
        "moderate_gaps": moderate_gaps,
        "roadmap_steps": roadmap_steps
    }

def extract_keywords_from_text(job_description: str, student_skills: List[str]) -> Dict[str, List[str]]:
    """
    Parses a job description to extract technical tools, programming languages, and industry keywords.
    Compares the extracted keywords with the student's skills to determine matched and missing lists.
    """
    vocab = [
        "python", "javascript", "typescript", "java", "c++", "c#", "go", "rust", "ruby", "php", "swift", "kotlin", "scala", "r", "sql", "html", "css", "bash", "shell",
        "react", "next.js", "angular", "vue", "svelte", "fastapi", "django", "flask", "express", "spring", "ruby on rails", "laravel", "tailwind css", "tailwind", "bootstrap", "pandas", "numpy", "tensorflow", "pytorch", "scikit-learn", "keras",
        "postgresql", "mysql", "mongodb", "redis", "elasticsearch", "sqlite", "dynamodb", "mariadb", "oracle", "cassandra",
        "aws", "gcp", "azure", "docker", "kubernetes", "ci/cd", "jenkins", "github actions", "terraform", "ansible", "linux", "unix", "nginx", "apache", "serverless",
        "git", "github", "gitlab", "jira", "figma", "tableau", "powerbi", "excel", "postman", "webpack", "vite",
        "rest apis", "rest api", "rest", "graphql", "system design", "agile", "scrum", "microservices", "machine learning", "deep learning", "data science", "data analytics", "data visualization", "data cleaning", "business intelligence", "cloud security", "system architecture", "user research", "wireframing", "prototyping", "ui design", "ux design", "product strategy", "market research"
    ]
    
    # Dynamically expand vocabulary using student's own skills
    student_skills_clean = []
    for s in student_skills:
        s_clean = s.strip()
        if s_clean:
            student_skills_clean.append(s_clean)
            s_lower = s_clean.lower()
            if s_lower not in vocab:
                vocab.append(s_lower)
                
    desc_lower = job_description.lower()
    found_keywords = []
    
    # Casing map for output display consistency
    display_vocab = {
        "python": "Python", "javascript": "JavaScript", "typescript": "TypeScript", "java": "Java", "c++": "C++", "c#": "C#", "go": "Go", "rust": "Rust", "ruby": "Ruby", "php": "PHP", "swift": "Swift", "kotlin": "Kotlin", "scala": "Scala", "r": "R", "sql": "SQL", "html": "HTML", "css": "CSS", "bash": "Bash", "shell": "Shell Scripting",
        "react": "React", "next.js": "Next.js", "angular": "Angular", "vue": "Vue.js", "svelte": "Svelte", "fastapi": "FastAPI", "django": "Django", "flask": "Flask", "express": "Express.js", "spring": "Spring Boot", "ruby on rails": "Ruby on Rails", "laravel": "Laravel", "tailwind css": "Tailwind CSS", "tailwind": "Tailwind CSS", "bootstrap": "Bootstrap", "pandas": "Pandas", "numpy": "NumPy", "tensorflow": "TensorFlow", "pytorch": "PyTorch", "scikit-learn": "Scikit-Learn", "keras": "Keras",
        "postgresql": "PostgreSQL", "mysql": "MySQL", "mongodb": "MongoDB", "redis": "Redis", "elasticsearch": "Elasticsearch", "sqlite": "SQLite", "dynamodb": "DynamoDB", "mariadb": "MariaDB", "oracle": "Oracle DB", "cassandra": "Cassandra",
        "aws": "AWS", "gcp": "GCP", "azure": "Azure", "docker": "Docker", "kubernetes": "Kubernetes", "ci/cd": "CI/CD", "jenkins": "Jenkins", "github actions": "GitHub Actions", "terraform": "Terraform", "ansible": "Ansible", "linux": "Linux", "unix": "Unix", "nginx": "Nginx", "apache": "Apache", "serverless": "Serverless",
        "git": "Git", "github": "GitHub", "gitlab": "GitLab", "jira": "Jira", "figma": "Figma", "tableau": "Tableau", "powerbi": "PowerBI", "excel": "Excel", "postman": "Postman", "webpack": "Webpack", "vite": "Vite",
        "rest apis": "REST APIs", "rest api": "REST API", "rest": "REST", "graphql": "GraphQL", "system design": "System Design", "agile": "Agile", "scrum": "Scrum", "microservices": "Microservices", "machine learning": "Machine Learning", "deep learning": "Deep Learning", "data science": "Data Science", "data analytics": "Data Analytics", "data visualization": "Data Visualization", "data cleaning": "Data Cleaning", "business intelligence": "Business Intelligence", "cloud security": "Cloud Security", "system architecture": "System Architecture", "user research": "User Research", "wireframing": "Wireframing", "prototyping": "Prototyping", "ui design": "UI Design", "ux design": "UX Design", "product strategy": "Product Strategy", "market research": "Market Research"
    }
    
    display_map = {}
    for v in vocab:
        if v in display_vocab:
            display_map[v] = display_vocab[v]
        else:
            # Match student_skills case
            matched_orig = None
            for orig in student_skills_clean:
                if orig.lower().strip() == v:
                    matched_orig = orig
                    break
            display_map[v] = matched_orig if matched_orig else v.title()

    for term in vocab:
        escaped_term = re.escape(term)
        pattern = escaped_term
        # Word boundary only if it starts or ends with a word character
        if term[0].isalnum() or term[0] == '_':
            pattern = r'(?<![a-zA-Z0-9_])' + pattern
        if term[-1].isalnum() or term[-1] == '_':
            pattern = pattern + r'(?![a-zA-Z0-9_])'
            
        if re.search(pattern, desc_lower):
            display_name = display_map[term]
            if display_name not in found_keywords:
                found_keywords.append(display_name)
                
    matched_keywords = []
    missing_keywords = []
    
    for kw in found_keywords:
        kw_lower = kw.lower().strip()
        is_matched = False
        for s in student_skills_clean:
            s_clean = s.lower().strip()
            # If exact match or substantial sub-string match
            if kw_lower == s_clean or s_clean in kw_lower or kw_lower in s_clean:
                is_matched = True
                break
        if is_matched:
            if kw not in matched_keywords:
                matched_keywords.append(kw)
        else:
            if kw not in missing_keywords:
                missing_keywords.append(kw)
                
    return {
        "matched_keywords": matched_keywords,
        "missing_keywords": missing_keywords
    }

