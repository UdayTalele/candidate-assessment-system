from typing import List, Dict
from app.models.schemas import StudyMaterial, AssessmentResult
from app.services.gemini_service import GeminiService

class AssessmentService:
    def __init__(self):
        self.gemini_service = GeminiService()
    
    def calculate_score(self, user_answers: List[int], correct_answers: List[int]) -> Dict:
        score = sum(1 for user, correct in zip(user_answers, correct_answers) if user == correct)
        total = len(correct_answers)
        percentage = (score / total) * 100
        
        if percentage >= 87.5:
            level = "EXCELLENT"
            message = "🎉 Outstanding performance! You have excellent knowledge of this topic."
        elif percentage >= 50:
            level = "AVERAGE"
            message = "👍 Good effort! You have a decent understanding with room for improvement."
        else:
            level = "BEGINNER"
            message = "📚 No worries! Everyone starts somewhere. Let's build your knowledge step by step."
        
        return {
            "score": score,
            "total": total,
            "percentage": percentage,
            "level": level,
            "message": message
        }
    
    async def generate_assessment_result(self, topic: str, user_answers: List[int], correct_answers: List[int], questions: List[Dict] = None) -> AssessmentResult:
        assessment = self.calculate_score(user_answers, correct_answers)
        
        study_materials_data = await self.gemini_service.generate_study_materials(
            topic, assessment["score"], assessment["total"], assessment["level"]
        )
        
        # Generate candidate profile analysis if questions are provided
        candidate_profile = None
        if questions:
            candidate_profile = await self.gemini_service.analyze_candidate_profile(
                topic, questions, user_answers
            )
        
        study_materials = StudyMaterial(**study_materials_data)
        
        result_data = {
            "score": assessment["score"],
            "total": assessment["total"],
            "percentage": assessment["percentage"],
            "level": assessment["level"],
            "message": assessment["message"],
            "study_materials": study_materials
        }
        
        if candidate_profile:
            result_data["candidate_profile"] = candidate_profile
        
        return AssessmentResult(**result_data)