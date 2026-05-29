from sqlalchemy.orm import Session
from . import models, schemas

# ==================== User CRUD ====================
def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate):
    db_user = models.User(name=user.name, email=user.email, password=user.password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


# ==================== Student Profile CRUD ====================
def get_student_profile(db: Session, profile_id: int):
    return db.query(models.StudentProfile).filter(models.StudentProfile.id == profile_id).first()

def get_student_profile_by_user(db: Session, user_id: int):
    return db.query(models.StudentProfile).filter(models.StudentProfile.user_id == user_id).first()

def create_student_profile(db: Session, profile: schemas.StudentProfileCreate):
    db_profile = models.StudentProfile(
        user_id=profile.user_id,
        current_skills=profile.current_skills,
        academic_summary=profile.academic_summary,
        overall_employability_score=profile.overall_employability_score
    )
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile


# ==================== Target Role CRUD ====================
def get_target_role(db: Session, role_id: int):
    return db.query(models.TargetRole).filter(models.TargetRole.id == role_id).first()

def get_target_role_by_name(db: Session, name: str):
    return db.query(models.TargetRole).filter(models.TargetRole.role_name == name).first()

def get_target_roles(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TargetRole).offset(skip).limit(limit).all()

def create_target_role(db: Session, role: schemas.TargetRoleCreate):
    db_role = models.TargetRole(
        role_name=role.role_name,
        required_skills=role.required_skills,
        description=role.description
    )
    db.add(db_role)
    db.commit()
    db.refresh(db_role)
    return db_role


# ==================== Learning Roadmap CRUD ====================
def get_learning_roadmap(db: Session, roadmap_id: int):
    return db.query(models.LearningRoadmap).filter(models.LearningRoadmap.id == roadmap_id).first()

def get_roadmaps_by_profile(db: Session, profile_id: int):
    return db.query(models.LearningRoadmap).filter(models.LearningRoadmap.student_profile_id == profile_id).all()

def create_learning_roadmap(db: Session, roadmap: schemas.LearningRoadmapCreate):
    # Convert milestone models to dictionaries before storing (SQLAlchemy handles JSON serialization)
    steps_dict = [step.model_dump() for step in roadmap.steps]
    db_roadmap = models.LearningRoadmap(
        student_profile_id=roadmap.student_profile_id,
        target_role_id=roadmap.target_role_id,
        steps=steps_dict
    )
    db.add(db_roadmap)
    db.commit()
    db.refresh(db_roadmap)
    return db_roadmap


# ==================== Psychometric Assessment CRUD ====================
import datetime

def get_psychometric_assessment_by_user(db: Session, user_id: int):
    return db.query(models.PsychometricAssessment).filter(models.PsychometricAssessment.user_id == user_id).first()

def create_or_update_psychometric_assessment(db: Session, user_id: int, riasec_scores: dict, top_personality_traits: list):
    db_assessment = db.query(models.PsychometricAssessment).filter(models.PsychometricAssessment.user_id == user_id).first()
    
    if db_assessment:
        db_assessment.riasec_scores = riasec_scores
        db_assessment.top_personality_traits = top_personality_traits
        db_assessment.completed_at = datetime.datetime.now(datetime.timezone.utc)
    else:
        db_assessment = models.PsychometricAssessment(
            user_id=user_id,
            riasec_scores=riasec_scores,
            top_personality_traits=top_personality_traits
        )
        db.add(db_assessment)
        
    db.commit()
    db.refresh(db_assessment)
    return db_assessment

