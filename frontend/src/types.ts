export interface MCQQuestion {
  question: string;
  options: string[];
  correct_answer: number;
}

export interface MCQResponse {
  questions: MCQQuestion[];
  session_key?: string;
  timer_duration?: number;
}

export interface StudyMaterial {
  youtube_channels: string[];
  free_courses: string[];
  reference_books: string[];
  websites: string[];
}

export interface CandidateProfile {
  strongest_skills: string[];
  experience_level: string;
  skill_gaps: string[];
  overall_assessment: string;
}

export interface AssessmentResult {
  score: number;
  total: number;
  percentage: number;
  level: string;
  message: string;
  study_materials: StudyMaterial;
  candidate_profile?: CandidateProfile;
  skippedQuestions?: number;
}

export interface User {
  uid: string;
  email: string;
  username: string;
  role: 'user' | 'admin';
  createdAt: Date;
}

export interface SignUpData {
  username: string;
  email: string;
  password: string;
}

export interface LoginData {
  username: string;
  password: string;
  role: 'user' | 'admin';
}