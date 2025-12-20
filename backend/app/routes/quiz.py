from fastapi import APIRouter, HTTPException
from typing import List
from app.models.schemas import TopicRequest, MCQResponse, MCQQuestion, AnswerRequest, AssessmentResult
from app.services.gemini_service import GeminiService
from app.services.assessment_service import AssessmentService

router = APIRouter()
gemini_service = GeminiService()
assessment_service = AssessmentService()

# Store questions temporarily (in production, use proper database)
questions_store = {}
full_questions_store = {}

@router.post("/generate-mcq", response_model=MCQResponse)
async def generate_mcq(request: TopicRequest):
    try:
        questions_data = await gemini_service.generate_mcq(request.topic)
        
        if not questions_data:
            raise HTTPException(status_code=500, detail="Failed to generate questions")
        
        questions = []
        correct_answers = []
        
        for q_data in questions_data:
            question = MCQQuestion(
                question=q_data["question"],
                options=q_data["options"],
                correct_answer=q_data["correct_answer"]
            )
            questions.append(question)
            correct_answers.append(q_data["correct_answer"])
        
        # Store correct answers and full questions for later evaluation
        questions_store[request.topic] = correct_answers
        full_questions_store[request.topic] = questions_data
        
        return MCQResponse(questions=questions)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating MCQ: {str(e)}")

@router.post("/submit-answers", response_model=AssessmentResult)
async def submit_answers(request: AnswerRequest):
    try:
        if request.topic not in questions_store:
            raise HTTPException(status_code=404, detail="Questions not found for this topic")
        
        correct_answers = questions_store[request.topic]
        full_questions = full_questions_store.get(request.topic, [])
        
        if len(request.answers) != len(correct_answers):
            raise HTTPException(status_code=400, detail="Number of answers doesn't match number of questions")
        
        result = await assessment_service.generate_assessment_result(
            request.topic, request.answers, correct_answers, full_questions
        )
        
        # Clean up stored questions
        del questions_store[request.topic]
        if request.topic in full_questions_store:
            del full_questions_store[request.topic]
        
        return result
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing answers: {str(e)}")