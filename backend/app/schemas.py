from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Any

# ==================== User Schemas ====================
class UserBase(BaseModel):
    name: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int

    class Config:
        from_attributes = True


# ==================== Student Profile Schemas ====================
class StudentProfileBase(BaseModel):
    current_skills: List[str] = Field(default_factory=list)
    academic_summary: Optional[str] = None
    overall_employability_score: int = Field(default=0, ge=0, le=100)

class StudentProfileCreate(StudentProfileBase):
    user_id: int

class StudentProfileResponse(StudentProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True


# ==================== Target Role Schemas ====================
class TargetRoleBase(BaseModel):
    role_name: str
    required_skills: List[str] = Field(default_factory=list)
    description: Optional[str] = None

class TargetRoleCreate(TargetRoleBase):
    pass

class TargetRoleResponse(TargetRoleBase):
    id: int

    class Config:
        from_attributes = True


# ==================== Learning Roadmap Schemas ====================
class Milestone(BaseModel):
    title: str
    description: Optional[str] = None
    status: str = "Not Started"  # e.g., Not Started, In Progress, Completed

class LearningRoadmapBase(BaseModel):
    steps: List[Milestone] = Field(default_factory=list)

class LearningRoadmapCreate(LearningRoadmapBase):
    student_profile_id: int
    target_role_id: int

class LearningRoadmapResponse(LearningRoadmapBase):
    id: int
    student_profile_id: int
    target_role_id: int

    class Config:
        from_attributes = True


# ==================== Analysis & Engine Schemas ====================
class RoadmapStepResponse(BaseModel):
    step_number: int
    title: str
    description: str
    time_estimate: str
    resource_urls: List[str]

class AnalysisResponse(BaseModel):
    employability_index: int
    career_fit_score: int
    critical_gaps: List[str]
    moderate_gaps: List[str]
    roadmap_steps: List[RoadmapStepResponse]

class UploadResponse(BaseModel):
    profile_id: int
    user_id: int
    name: str
    email: EmailStr
    current_skills: List[str]
    academic_summary: Optional[str]


# ==================== Psychometric Assessment Schemas ====================
class RiasecScores(BaseModel):
    Realistic: float
    Investigative: float
    Artistic: float
    Social: float
    Enterprising: float
    Conventional: float

class PsychometricAssessmentBase(BaseModel):
    riasec_scores: RiasecScores
    top_personality_traits: List[str]

class PsychometricAssessmentCreate(PsychometricAssessmentBase):
    user_id: int

class PsychometricAssessmentResponse(PsychometricAssessmentBase):
    id: int
    user_id: int
    completed_at: Optional[Any] = None

    class Config:
        from_attributes = True

class AssessmentSubmitRequest(BaseModel):
    user_id: int
    answers: List[str]  # 10 answers, e.g. ["R", "I", "A", "S", "E", "C", ...]

class AssessmentSubmitResponse(BaseModel):
    riasec_scores: RiasecScores
    top_personality_traits: List[str]
    primary_archetype: str


# ==================== Keyword Extraction Schemas ====================
class KeywordExtractionRequest(BaseModel):
    student_profile_id: int
    job_description: str

class KeywordExtractionResponse(BaseModel):
    matched_keywords: List[str]
    missing_keywords: List[str]



