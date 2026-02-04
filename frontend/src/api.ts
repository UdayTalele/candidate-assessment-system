import axios from 'axios';
import { MCQResponse, AssessmentResult } from './types';

const API_BASE_URL = 'http://localhost:8000/api';

export const generateMCQ = async (topic: string): Promise<MCQResponse> => {
  const response = await axios.post(`${API_BASE_URL}/generate-mcq`, { topic });
  return response.data;
};

export const submitAnswers = async (topic: string, answers: number[], sessionKey?: string): Promise<AssessmentResult> => {
  const response = await axios.post(`${API_BASE_URL}/submit-answers`, { 
    topic, 
    answers, 
    session_key: sessionKey 
  });
  return response.data;
};

export const getTimerSettings = async () => {
  const response = await axios.get(`${API_BASE_URL}/timer-settings`);
  return response.data;
};

export const updateTimerSettings = async (durationMinutes: number) => {
  const response = await axios.post(`${API_BASE_URL}/timer-settings`, { 
    duration_minutes: durationMinutes 
  });
  return response.data;
};