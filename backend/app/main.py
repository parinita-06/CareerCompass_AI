
from fastapi import FastAPI, Depends, HTTPException, status, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from contextlib import asynccontextmanager
from typing import List, Optional
import time

from .database import engine, Base, SessionLocal, get_db
from . import models, schemas, crud
from .seed import seed_target_roles
from .engine import mock_parse_resume, analyze_career_fit_and_gaps, extract_keywords_from_text

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create all database tables
    Base.metadata.create_all(bind=engine)
    # Seed the database
    db = SessionLocal()
    try:
        seed_target_roles(db)
    finally:
        db.close()
    yield

app = FastAPI(
    title="CareerCompass AI API",
    description="Backend API services for CareerCompass AI career guidance and planning platform.",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== Health Check & Status Routes ====================
@app.get("/", tags=["General"])
def read_root():
    return {
        "app": "CareerCompass AI Backend Service",
        "status": "online",
        "documentation": "/docs"
    }

@app.get("/health", tags=["General"])
def health_check(db: Session = Depends(get_db)):
    try:
        # Verify database connection
        db.execute(models.Base.registry.metadata.tables.get("users").select().limit(1))
        db_status = "healthy"
    except Exception as e:
        db_status = f"unhealthy: {str(e)}"

    return {
        "status": "healthy" if db_status == "healthy" else "degraded",
        "database": db_status,
        "api_version": "1.0.0"
    }


# ==================== Authentication Endpoints ====================
@app.post("/api/auth/register", status_code=status.HTTP_201_CREATED, tags=["Auth"])
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    new_user = crud.create_user(db=db, user=user)
    
    # Create student profile
    profile_in = schemas.StudentProfileCreate(
        user_id=new_user.id,
        current_skills=["Python", "SQL", "Git"],  # default starting skills
        academic_summary="Double click to edit academic summary... Or upload a resume to extract skills.",
        overall_employability_score=0
    )
    db_profile = crud.create_student_profile(db=db, profile=profile_in)
    
    return {
        "user": {
            "id": new_user.id,
            "name": new_user.name,
            "email": new_user.email
        },
        "profile": {
            "id": db_profile.id,
            "user_id": db_profile.user_id,
            "current_skills": db_profile.current_skills,
            "academic_summary": db_profile.academic_summary,
            "overall_employability_score": db_profile.overall_employability_score
        }
    }

@app.post("/api/auth/login", tags=["Auth"])
def login_user(login_in: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=login_in.email)
    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid email or password")
        
    if db_user.password != login_in.password:
        raise HTTPException(status_code=400, detail="Invalid email or password")
        
    db_profile = crud.get_student_profile_by_user(db, user_id=db_user.id)
    if not db_profile:
        profile_in = schemas.StudentProfileCreate(
            user_id=db_user.id,
            current_skills=["Python", "SQL", "Git"],
            academic_summary="",
            overall_employability_score=0
        )
        db_profile = crud.create_student_profile(db=db, profile=profile_in)
        
    return {
        "user": {
            "id": db_user.id,
            "name": db_user.name,
            "email": db_user.email
        },
        "profile": {
            "id": db_profile.id,
            "user_id": db_profile.user_id,
            "current_skills": db_profile.current_skills,
            "academic_summary": db_profile.academic_summary,
            "overall_employability_score": db_profile.overall_employability_score
        }
    }


# ==================== User Endpoints ====================
@app.post("/users", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED, tags=["Users"])
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    return crud.create_user(db=db, user=user)

@app.get("/users/{user_id}", response_model=schemas.UserResponse, tags=["Users"])
def read_user(user_id: int, db: Session = Depends(get_db)):
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


# ==================== Student Profile Endpoints ====================
@app.post("/profiles", response_model=schemas.StudentProfileResponse, status_code=status.HTTP_201_CREATED, tags=["Profiles"])
def create_profile(profile: schemas.StudentProfileCreate, db: Session = Depends(get_db)):
    # Check if user exists
    db_user = crud.get_user(db, user_id=profile.user_id)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Check if profile already exists for user
    db_profile = crud.get_student_profile_by_user(db, user_id=profile.user_id)
    if db_profile:
        raise HTTPException(status_code=400, detail="Profile already exists for this user")
        
    return crud.create_student_profile(db=db, profile=profile)

@app.get("/profiles/{profile_id}", response_model=schemas.StudentProfileResponse, tags=["Profiles"])
def read_profile(profile_id: int, db: Session = Depends(get_db)):
    db_profile = crud.get_student_profile(db, profile_id=profile_id)
    if db_profile is None:
        raise HTTPException(status_code=404, detail="Profile not found")
    return db_profile


# ==================== Target Role Endpoints ====================
@app.get("/roles", response_model=List[schemas.TargetRoleResponse], tags=["Roles"])
def read_roles(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    roles = crud.get_target_roles(db, skip=skip, limit=limit)
    return roles

@app.get("/roles/{role_id}", response_model=schemas.TargetRoleResponse, tags=["Roles"])
def read_role(role_id: int, db: Session = Depends(get_db)):
    role = crud.get_target_role(db, role_id=role_id)
    if role is None:
        raise HTTPException(status_code=404, detail="Role not found")
    return role


# ==================== Learning Roadmap Endpoints ====================
@app.post("/roadmaps", response_model=schemas.LearningRoadmapResponse, status_code=status.HTTP_201_CREATED, tags=["Roadmaps"])
def create_roadmap(roadmap: schemas.LearningRoadmapCreate, db: Session = Depends(get_db)):
    # Verify profile exists
    db_profile = crud.get_student_profile(db, profile_id=roadmap.student_profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Student profile not found")
        
    # Verify role exists
    db_role = crud.get_target_role(db, role_id=roadmap.target_role_id)
    if not db_role:
        raise HTTPException(status_code=404, detail="Target role not found")
        
    return crud.create_learning_roadmap(db=db, roadmap=roadmap)

@app.get("/profiles/{profile_id}/roadmaps", response_model=List[schemas.LearningRoadmapResponse], tags=["Roadmaps"])
def read_roadmaps_for_profile(profile_id: int, db: Session = Depends(get_db)):
    db_profile = crud.get_student_profile(db, profile_id=profile_id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Student profile not found")
    return crud.get_roadmaps_by_profile(db=db, profile_id=profile_id)


# ==================== Core AI Engine API Endpoints ====================
@app.post("/api/profile/upload", response_model=schemas.UploadResponse, tags=["AI Engine"])
async def upload_resume(
    file: UploadFile = File(...),
    profile_id: Optional[int] = Form(None),
    db: Session = Depends(get_db)
):
    try:
        contents = await file.read()
        # Parse content using mock parser
        parsed = mock_parse_resume(file.filename, contents)
        
        if profile_id is not None:
            # Sync directly with existing student profile
            db_profile = crud.get_student_profile(db, profile_id=profile_id)
            if not db_profile:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Student profile with ID {profile_id} not found."
                )
            # Save straight to student's profile state in the database
            db_profile.current_skills = parsed["current_skills"]
            db_profile.academic_summary = parsed["academic_summary"]
            db.commit()
            db.refresh(db_profile)
            
            db_user = crud.get_user(db, user_id=db_profile.user_id)
        else:
            # Save mock user to DB
            unique_email = f"{parsed['name'].lower().replace(' ', '.')}@example.com"
            existing_user = crud.get_user_by_email(db, email=unique_email)
            if existing_user:
                unique_email = f"{parsed['name'].lower().replace(' ', '.')}.{int(time.time())}@example.com"
                
            user_in = schemas.UserCreate(name=parsed["name"], email=unique_email, password="password")
            db_user = crud.create_user(db, user=user_in)
            
            # Save student profile
            profile_in = schemas.StudentProfileCreate(
                user_id=db_user.id,
                current_skills=parsed["current_skills"],
                academic_summary=parsed["academic_summary"],
                overall_employability_score=0  # Evaluated on gap analysis
            )
            db_profile = crud.create_student_profile(db, profile=profile_in)
        
        return schemas.UploadResponse(
            profile_id=db_profile.id,
            user_id=db_user.id,
            name=db_user.name,
            email=db_user.email,
            current_skills=db_profile.current_skills,
            academic_summary=db_profile.academic_summary
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing resume upload: {str(e)}"
        )

@app.get("/api/analysis/roadmap/{profile_id}/{role_id}", response_model=schemas.AnalysisResponse, tags=["AI Engine"])
def get_career_analysis(profile_id: int, role_id: int, db: Session = Depends(get_db)):
    # Runs engine gap analysis
    analysis_result = analyze_career_fit_and_gaps(db, student_profile_id=profile_id, target_role_id=role_id)
    
    # Optional update: Update profile's overall employability score in the database
    db_profile = crud.get_student_profile(db, profile_id=profile_id)
    if db_profile:
        db_profile.overall_employability_score = analysis_result["employability_index"]
        db.commit()
        
    return analysis_result

@app.post("/api/analysis/extract-keywords", response_model=schemas.KeywordExtractionResponse, tags=["AI Engine"])
def extract_keywords(payload: schemas.KeywordExtractionRequest, db: Session = Depends(get_db)):
    # Fetch student profile
    profile = db.query(models.StudentProfile).filter(models.StudentProfile.id == payload.student_profile_id).first()
    if not profile:
        raise HTTPException(
            status_code=404,
            detail=f"Student profile with ID {payload.student_profile_id} not found."
        )
    
    # Run keyword extractor
    result = extract_keywords_from_text(payload.job_description, profile.current_skills)
    return result

