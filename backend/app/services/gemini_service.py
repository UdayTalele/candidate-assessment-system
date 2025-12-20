import google.generativeai as genai
import json
import os
from typing import List, Dict
from dotenv import load_dotenv

load_dotenv()

class GeminiService:
    def __init__(self):
        genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
        self.model = genai.GenerativeModel('gemini-2.5-flash')
    
    async def generate_mcq(self, topic: str) -> List[Dict]:
        prompt = f"""Act as an HR interviewer creating a comprehensive technical assessment for {topic}. 
        Generate exactly 30 multiple-choice questions that test both core knowledge and related skills:
        
        - 8 Core {topic} fundamentals
        - 7 Related technologies/frameworks commonly used with {topic}
        - 5 Best practices and industry standards in {topic}
        - 5 Problem-solving scenarios using {topic}
        - 3 Integration with other systems/tools
        - 2 Performance optimization and troubleshooting
        
        Examples of comprehensive coverage:
        - If topic is "React": Include JavaScript, TypeScript, state management, testing, build tools, backend integration
        - If topic is "AI": Include machine learning, deep learning, data preprocessing, model deployment, ethics
        - If topic is "Python": Include frameworks, databases, testing, deployment, data structures, algorithms
        - If topic is "DevOps": Include CI/CD, containerization, cloud platforms, monitoring, security
        
        Format as JSON array:
        [
          {{
            "question": "Question text here?",
            "options": ["Option A", "Option B", "Option C", "Option D"],
            "correct_answer": 0
          }}
        ]
        
        Make questions practical and job-relevant. Return only valid JSON."""
        
        try:
            response = self.model.generate_content(prompt)
            questions_json = response.text.strip()
            if questions_json.startswith('```json'):
                questions_json = questions_json[7:-3]
            elif questions_json.startswith('```'):
                questions_json = questions_json[3:-3]
            
            return json.loads(questions_json)
        except Exception as e:
            print(f"Error generating MCQ: {e}")
            return []
    
    async def generate_study_materials(self, topic: str, score: int, total: int, level: str) -> Dict:
        prompt = f"""Based on {level} performance ({score}/{total}) in {topic} assessment, provide study recommendations.
        
        For {level} level:
        - EXCELLENT: Advanced resources and cutting-edge technologies
        - AVERAGE: Strengthen fundamentals and expand to related technologies
        - BEGINNER: Comprehensive learning path with prerequisites
        
        Provide real, current resources for {topic}. Include specific names, not generic placeholders.
        
        Return as JSON:
        {{
          "youtube_channels": ["Real Channel Name 1", "Real Channel Name 2", "Real Channel Name 3", "Real Channel Name 4"],
          "free_courses": ["Real Course Name 1", "Real Course Name 2", "Real Course Name 3"],
          "reference_books": ["Real Book Title 1", "Real Book Title 2", "Real Book Title 3"],
          "websites": ["Real Website 1", "Real Website 2", "Real Website 3", "Real Website 4"]
        }}
        
        Return ONLY valid JSON with real resource names."""
        
        try:
            response = self.model.generate_content(prompt)
            materials_json = response.text.strip()
            if materials_json.startswith('```json'):
                materials_json = materials_json[7:-3]
            elif materials_json.startswith('```'):
                materials_json = materials_json[3:-3]
            
            parsed_materials = json.loads(materials_json)
            
            # Ensure all required fields exist
            return {
                "youtube_channels": parsed_materials.get("youtube_channels", []),
                "free_courses": parsed_materials.get("free_courses", []),
                "reference_books": parsed_materials.get("reference_books", []),
                "websites": parsed_materials.get("websites", [])
            }
        except Exception as e:
            print(f"Error generating study materials: {e}")
            return {
                "youtube_channels": ["Traversy Media", "freeCodeCamp.org", "The Net Ninja", "Academind"],
                "free_courses": ["freeCodeCamp", "Coursera Free Courses", "edX Free Courses"],
                "reference_books": ["Official Documentation", "MDN Web Docs", "Stack Overflow"],
                "websites": ["GitHub", "Stack Overflow", "Reddit Programming", "Dev.to"]
            }
    
    async def analyze_candidate_profile(self, topic: str, questions: List[Dict], user_answers: List[int]) -> Dict:
        correct_answers = []
        incorrect_answers = []
        
        for i, question in enumerate(questions):
            if i < len(user_answers) and user_answers[i] == question['correct_answer']:
                correct_answers.append(question['question'])
            else:
                incorrect_answers.append(question['question'])
        
        prompt = f"""Analyze this candidate's performance in {topic} assessment:
        
        CORRECTLY ANSWERED ({len(correct_answers)}/30):
        {chr(10).join([f"- {q}" for q in correct_answers[:15]])}
        
        INCORRECTLY ANSWERED ({len(incorrect_answers)}/30):
        {chr(10).join([f"- {q}" for q in incorrect_answers[:15]])}
        
        Based on answer patterns, determine:
        1. Candidate's strongest skill areas (3-5 skills)
        2. Current experience level estimation
        3. Areas needing improvement (3-5 areas)
        
        Return as JSON:
        {{
          "strongest_skills": ["Skill 1", "Skill 2", "Skill 3"],
          "experience_level": "Junior/Mid-level/Senior",
          "skill_gaps": ["Gap 1", "Gap 2", "Gap 3"],
          "overall_assessment": "Brief summary of candidate capabilities and knowledge level"
        }}
        
        Be specific and honest. Return only valid JSON."""
        
        try:
            response = self.model.generate_content(prompt)
            analysis_json = response.text.strip()
            if analysis_json.startswith('```json'):
                analysis_json = analysis_json[7:-3]
            elif analysis_json.startswith('```'):
                analysis_json = analysis_json[3:-3]
            
            return json.loads(analysis_json)
        except Exception as e:
            print(f"Error analyzing candidate profile: {e}")
            return {
                "strongest_skills": [],
                "experience_level": "Unknown",
                "skill_gaps": [],
                "overall_assessment": "Analysis failed"
            }