from pydantic import BaseModel
from typing import List, Optional

class TopicRequest(BaseModel):
    topic: str

class MCQOption(BaseModel):
    option: str
    is_correct: bool

class MCQQuestion(BaseModel):
    question: str
    options: List[str]
    correct_answer: int

class MCQResponse(BaseModel):
    questions: List[MCQQuestion]
    session_key: Optional[str] = None
    timer_duration: Optional[int] = None

class AnswerRequest(BaseModel):
    topic: str
    answers: List[int]
    session_key: Optional[str] = None

class StudyMaterial(BaseModel):
    youtube_channels: List[str]
    free_courses: List[str]
    reference_books: List[str]
    websites: List[str]

class CandidateProfile(BaseModel):
    strongest_skills: List[str]
    experience_level: str
    skill_gaps: List[str]
    overall_assessment: str

class TimerSettings(BaseModel):
    duration_minutes: int = 30

class AssessmentResult(BaseModel):
    score: int
    total: int
    percentage: float
    level: str
    message: str
    study_materials: StudyMaterial
    candidate_profile: Optional[CandidateProfile] = None