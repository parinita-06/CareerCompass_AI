from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False, default="password")

    profile = relationship("StudentProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    assessment = relationship("PsychometricAssessment", back_populates="user", uselist=False, cascade="all, delete-orphan")

class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    current_skills = Column(JSON, nullable=False)  # Stored as JSON array
    academic_summary = Column(Text, nullable=True)
    overall_employability_score = Column(Integer, nullable=False, default=0)

    user = relationship("User", back_populates="profile")
    roadmaps = relationship("LearningRoadmap", back_populates="student_profile", cascade="all, delete-orphan")

class TargetRole(Base):
    __tablename__ = "target_roles"

    id = Column(Integer, primary_key=True, index=True)
    role_name = Column(String, unique=True, nullable=False, index=True)
    required_skills = Column(JSON, nullable=False)  # Stored as JSON array
    description = Column(Text, nullable=True)

    roadmaps = relationship("LearningRoadmap", back_populates="target_role", cascade="all, delete-orphan")

class LearningRoadmap(Base):
    __tablename__ = "learning_roadmaps"

    id = Column(Integer, primary_key=True, index=True)
    student_profile_id = Column(Integer, ForeignKey("student_profiles.id", ondelete="CASCADE"), nullable=False)
    target_role_id = Column(Integer, ForeignKey("target_roles.id", ondelete="CASCADE"), nullable=False)
    steps = Column(JSON, nullable=False)  # Stored as JSON array of milestones

    student_profile = relationship("StudentProfile", back_populates="roadmaps")
    target_role = relationship("TargetRole", back_populates="roadmaps")

class PsychometricAssessment(Base):
    __tablename__ = "psychometric_assessments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    riasec_scores = Column(JSON, nullable=False)  # JSON dictionary for RIASEC scores
    top_personality_traits = Column(JSON, nullable=False)  # JSON array of traits
    completed_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="assessment")
