# CareerCompass AI - Full-Stack AI Career Planner & Skill Evaluator

CareerCompass AI is a full-stack web application prototype that parses student resumes, maps their skills against target career profiles, calculates an **Employability Index**, identifies skill gaps, and structures a step-by-step milestone learning roadmap.

---

## 🏗️ Architecture Definition

```mermaid
graph TD
    Client[Next.js App Router] -->|JSON API Requests| Auth[FastAPI Auth Endpoints]
    Client -->|File Upload / JSON| API[FastAPI Core Endpoints]
    Auth -->|Credentials Check| DB[(SQLite Database)]
    API -->|Read / Write| DB
    API -->|AI Evaluation Engine| Engine[CareerCompass AI Engine]
    Engine -->|Gap Analysis & Roadmaps| API
```

### 1. Backend Services (`backend/`)
- **FastAPI**: Python-based high-performance asynchronous REST API.
- **SQLAlchemy ORM**: Handles relational mapping to the local database.
- **SQLite Database**: Local file storage (`career_compass.db`) holding state for fast development cycles.
- **AI Career Compass Engine**:
  - **Mock Parser**: Simulates scanning transcripts/resumes to extract profile details and current skill arrays.
  - **Fit & Gap Analysis**: Calculates matching thresholds, computes employability quotients, and flags skills as `critical_gaps` (missing) or `moderate_gaps` (improvement needed).
  - **Roadmap Generator**: Sequenced milestones featuring estimate study timeframes and learning resources.

### 2. Frontend User Interface (`frontend/`)
- **Next.js (App Router)**: Gated multi-route portal using Client-side state transitions.
- **Tailwind CSS v4**: Ultra-modern, responsive slate-indigo custom theme styling.
- **Lucide Icons**: Premium iconography.
- **High-Fidelity Components**: Radial progress circle gauges and responsive growth chart widgets built directly with pure CSS/SVG.

---

## 📁 Repository Directory Structure

```text
Career_Compass_AI_final/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── database.py   # SQLAlchemy configuration
│   │   ├── models.py     # User, Profile, Role, & Roadmap SQLite models
│   │   ├── schemas.py    # Pydantic validation & serialization rules
│   │   ├── crud.py       # DB query helper layer
│   │   ├── seed.py       # Seeds mock DevOps, Data Science, Fullstack & PM roles
│   │   ├── engine.py     # AI mock parsing & gap-evaluator engine
│   │   └── main.py       # FastAPI application & REST endpoint routers
│   ├── .venv/            # Python virtual environment
│   ├── career_compass.db # SQLite database file
│   └── requirements.txt  # Python package list
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── layout.tsx # Root metadata layout
│   │       ├── globals.css# Tailwind CSS declarations
│   │       ├── page.tsx   # Premium features landing page (root '/')
│   │       ├── login/
│   │       │   └── page.tsx # Login panel with form authentication
│   │       ├── register/
│   │       │   └── page.tsx # Registration page syncing User & Profile
│   │       └── dashboard/
│   │           └── page.tsx # Protected student dashboard portal
│   ├── package.json      # Frontend package details
│   └── tsconfig.json     # TypeScript settings
└── README.md             # Project documentation (This file)
```

---

## 🛢️ SQLite Database Relational Schemas

1. **`User`**
   - `id` (Integer, Primary Key)
   - `name` (String, Non-Nullable)
   - `email` (String, Unique, Index, Non-Nullable)
   - `password` (String, Non-Nullable)
2. **`StudentProfile`**
   - `id` (Integer, Primary Key)
   - `user_id` (ForeignKey referencing `users.id`, Unique)
   - `current_skills` (JSON array of strings)
   - `academic_summary` (Text, Nullable)
   - `overall_employability_score` (Integer, range: 0–100)
3. **`TargetRole`**
   - `id` (Integer, Primary Key)
   - `role_name` (String, Unique, Index)
   - `required_skills` (JSON array of strings)
   - `description` (Text, Nullable)
4. **`LearningRoadmap`**
   - `id` (Integer, Primary Key)
   - `student_profile_id` (ForeignKey referencing `student_profiles.id`)
   - `target_role_id` (ForeignKey referencing `target_roles.id`)
   - `steps` (JSON array of milestones)

---

## 📡 REST API Specifications

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user, automatically configure StudentProfile, return User/Profile payload. |
| `POST` | `/api/auth/login` | Validate user email and password credentials, return active session payload. |
| `POST` | `/api/profile/upload` | Upload resume file, run parsing engine, update User & Profile, return profile data. |
| `GET` | `/api/analysis/roadmap/{profile_id}/{role_id}` | Compare profile against target role, compute scores, return critical/moderate gaps and steps. |
| `GET` | `/roles` | Get list of all pre-seeded career target roles. |
| `GET` | `/health` | Check FastAPI service health status & SQLite DB connection integrity. |

---

## 🚀 Installation & Local Execution

### Prerequisites
- Python 3.10+
- Node.js v18+ & NPM

### Step 1: Start the Backend Service
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   - **Windows (CMD/PowerShell)**:
     ```powershell
     python -m venv .venv
     .venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```
3. Install required packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```
   *The SQLite database will auto-initialize and pre-seed target roles on first startup.*

### Step 2: Start the Frontend Application
1. Navigate to the frontend folder (in a new terminal tab):
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js dev server:
   ```bash
   npm run dev
   ```
4. Open your browser and head to:
   **[http://localhost:3000](http://localhost:3000)**
