from fastapi import APIRouter, HTTPException
from typing import List
from app.models.schemas import TopicRequest, MCQResponse, MCQQuestion, AnswerRequest, AssessmentResult, TimerSettings
from app.services.gemini_service import GeminiService
from app.services.assessment_service import AssessmentService

router = APIRouter()
gemini_service = GeminiService()
assessment_service = AssessmentService()

# Store questions with user session (topic + timestamp)
questions_store = {}
full_questions_store = {}

# Global timer settings
timer_settings = TimerSettings()

@router.post("/generate-mcq", response_model=MCQResponse)
async def generate_mcq(request: TopicRequest):
    try:
        print(f"Generating MCQ for topic: {request.topic}")
        questions_data = await gemini_service.generate_mcq(request.topic)
        print(f"Generated {len(questions_data)} questions")
        
        if not questions_data:
            print("No questions generated")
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
        
        # Create session key with timestamp to avoid conflicts
        import time
        session_key = f"{request.topic}_{int(time.time())}"
        
        # Store correct answers and full questions for later evaluation
        questions_store[session_key] = correct_answers
        full_questions_store[session_key] = questions_data
        print(f"Stored questions with session key: {session_key}")
        
        # Return session key with questions for frontend to use in submission
        response = MCQResponse(
            questions=questions,
            session_key=session_key,
            timer_duration=timer_settings.duration_minutes
        )
        return response
    
    except Exception as e:
        print(f"Error in generate_mcq: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error generating MCQ: {str(e)}")

@router.post("/submit-answers", response_model=AssessmentResult)
async def submit_answers(request: AnswerRequest):
    try:
        print(f"Submitting answers for topic: {request.topic}")
        print(f"Session key: {getattr(request, 'session_key', 'Not provided')}")
        print(f"Available sessions: {list(questions_store.keys())}")
        print(f"Number of answers received: {len(request.answers)}")
        
        # Try to find the session key
        session_key = getattr(request, 'session_key', None)
        if not session_key:
            # Fallback: find most recent session for this topic
            topic_sessions = [k for k in questions_store.keys() if k.startswith(request.topic)]
            if topic_sessions:
                session_key = max(topic_sessions)  # Get most recent
                print(f"Using fallback session key: {session_key}")
        
        if not session_key or session_key not in questions_store:
            print(f"Session {session_key} not found in questions_store")
            raise HTTPException(status_code=404, detail=f"Quiz session not found. Please restart the quiz.")
        
        correct_answers = questions_store[session_key]
        full_questions = full_questions_store.get(session_key, [])
        
        print(f"Expected answers: {len(correct_answers)}, Received: {len(request.answers)}")
        
        if len(request.answers) != len(correct_answers):
            raise HTTPException(status_code=400, detail=f"Number of answers ({len(request.answers)}) doesn't match number of questions ({len(correct_answers)})")
        
        result = await assessment_service.generate_assessment_result(
            request.topic, request.answers, correct_answers, full_questions
        )
        
        # Clean up stored questions
        del questions_store[session_key]
        if session_key in full_questions_store:
            del full_questions_store[session_key]
        
        return result
    
    except Exception as e:
        print(f"Error in submit_answers: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing answers: {str(e)}")

@router.get("/timer-settings")
async def get_timer_settings():
    return timer_settings

@router.post("/timer-settings")
async def update_timer_settings(settings: TimerSettings):
    global timer_settings
    timer_settings = settings
    return {"message": "Timer settings updated successfully", "duration_minutes": settings.duration_minutes}